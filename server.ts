import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import Database from 'better-sqlite3';
import express from 'express';
import type { Request, Response, NextFunction } from 'express';
import nodemailer from 'nodemailer';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT || 3000);
const IS_PRODUCTION = process.env.NODE_ENV === 'production';

// Ensure data directory exists for SQLite persistence
const dataDir = path.resolve(__dirname, 'data');
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

const dbPath = path.join(dataDir, 'agency.db');
const db = new Database(dbPath);
db.pragma('journal_mode = WAL');

db.exec(`
  CREATE TABLE IF NOT EXISTS inquiries (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    reference_code TEXT NOT NULL UNIQUE,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    whatsapp_number TEXT NOT NULL,
    project_type TEXT NOT NULL,
    business_name TEXT NOT NULL,
    project_description TEXT NOT NULL,
    budget TEXT NOT NULL,
    deadline TEXT NOT NULL,
    selected_service TEXT DEFAULT '',
    selected_package TEXT DEFAULT '',
    status TEXT NOT NULL DEFAULT 'new',
    email_status TEXT NOT NULL DEFAULT 'pending',
    email_note TEXT DEFAULT '',
    owner_notes TEXT DEFAULT '',
    created_at TEXT NOT NULL
  );

  CREATE TABLE IF NOT EXISTS agency_settings (
    key TEXT PRIMARY KEY,
    value TEXT NOT NULL
  );
`);

function getSetting(key: string): string {
  const row = db
    .prepare('SELECT value FROM agency_settings WHERE key = ?')
    .get(key) as { value: string } | undefined;
  return row ? row.value : '';
}

function setSetting(key: string, value: string): void {
  db.prepare(
    'INSERT INTO agency_settings (key, value) VALUES (?, ?) ON CONFLICT(key) DO UPDATE SET value = excluded.value',
  ).run(key, value);
}

// Initialize default settings from environment if not already stored
function seedSettingsFromEnv(): void {
  const defaults: Array<[string, string]> = [
    ['agencyName', process.env.AGENCY_NAME || 'Arclight Digital'],
    ['businessEmail', process.env.BUSINESS_EMAIL || ''],
    ['whatsappNumber', process.env.WHATSAPP_NUMBER || ''],
    ['githubUrl', ''],
    ['linkedinUrl', ''],
    ['xUrl', ''],
    ['instagramUrl', ''],
  ];

  for (const [key, fallback] of defaults) {
    const existing = getSetting(key);
    if (!existing && fallback) {
      setSetting(key, fallback);
    } else if (existing === '' && key === 'agencyName') {
      setSetting(key, fallback);
    }
  }

  let tokenSecret = getSetting('tokenSecret');
  if (!tokenSecret) {
    tokenSecret = crypto.randomBytes(32).toString('hex');
    setSetting('tokenSecret', tokenSecret);
  }
}

seedSettingsFromEnv();

function hashPasscode(passcode: string): string {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(passcode, salt, 32).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPasscodeHash(passcode: string, stored: string): boolean {
  const parts = stored.split(':');
  if (parts.length !== 2) return false;
  const [salt, originalHex] = parts;
  const derived = crypto.scryptSync(passcode, salt, 32);
  const original = Buffer.from(originalHex, 'hex');
  if (derived.length !== original.length) return false;
  return crypto.timingSafeEqual(derived, original);
}

function isPasscodeConfigured(): boolean {
  if (process.env.ADMIN_PASSCODE && process.env.ADMIN_PASSCODE.trim().length >= 4) {
    return true;
  }
  return Boolean(getSetting('adminPasscodeHash'));
}

function verifyAdminPasscode(passcode: string): boolean {
  const envPass = process.env.ADMIN_PASSCODE?.trim();
  if (envPass && envPass.length >= 4) {
    const a = Buffer.from(passcode);
    const b = Buffer.from(envPass);
    return a.length === b.length && crypto.timingSafeEqual(a, b);
  }
  const storedHash = getSetting('adminPasscodeHash');
  if (!storedHash) return false;
  return verifyPasscodeHash(passcode, storedHash);
}

function signAdminToken(): string {
  const secret = getSetting('tokenSecret');
  const exp = Date.now() + 1000 * 60 * 60 * 12; // 12 hours
  const payload = Buffer.from(JSON.stringify({ role: 'owner', exp })).toString('base64url');
  const sig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  return `${payload}.${sig}`;
}

function verifyAdminToken(token: string): boolean {
  const parts = token.split('.');
  if (parts.length !== 2) return false;
  const [payload, sig] = parts;
  const secret = getSetting('tokenSecret');
  const expectedSig = crypto.createHmac('sha256', secret).update(payload).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8')) as {
      exp?: number;
    };
    return typeof parsed.exp === 'number' && parsed.exp > Date.now();
  } catch {
    return false;
  }
}

function requireAdmin(req: Request, res: Response, next: NextFunction): void {
  const authHeader = req.headers.authorization || '';
  const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
  if (!token || !verifyAdminToken(token)) {
    res.status(401).json({ error: 'Unauthorized. Please sign in to the Owner Console.' });
    return;
  }
  next();
}

function getPublicConfig() {
  return {
    agencyName: getSetting('agencyName') || 'Arclight Digital',
    businessEmail: getSetting('businessEmail') || '',
    whatsappNumber: getSetting('whatsappNumber') || '',
    githubUrl: getSetting('githubUrl') || '',
    linkedinUrl: getSetting('linkedinUrl') || '',
    xUrl: getSetting('xUrl') || '',
    instagramUrl: getSetting('instagramUrl') || '',
    smtpConfigured: Boolean(
      process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS,
    ),
    adminPasscodeConfigured: isPasscodeConfigured(),
  };
}

interface InquiryInput {
  fullName: string;
  email: string;
  whatsappNumber: string;
  projectType: 'Website' | 'Mobile App' | 'Both';
  businessName: string;
  projectDescription: string;
  budget: string;
  deadline: string;
  selectedService?: string;
  selectedPackage?: string;
}

function validateInquiryInput(body: unknown): {
  valid: boolean;
  errors: Record<string, string>;
  data?: InquiryInput;
} {
  const raw = (body && typeof body === 'object' ? body : {}) as Record<string, unknown>;
  const str = (key: string) => (typeof raw[key] === 'string' ? raw[key].trim() : '');

  const fullName = str('fullName');
  const email = str('email');
  const whatsappNumber = str('whatsappNumber');
  const projectType = str('projectType');
  const businessName = str('businessName');
  const projectDescription = str('projectDescription');
  const budget = str('budget');
  const deadline = str('deadline');
  const selectedService = str('selectedService');
  const selectedPackage = str('selectedPackage');

  const errors: Record<string, string> = {};

  if (fullName.length < 2 || fullName.length > 120) {
    errors.fullName = 'Please enter your full name (at least 2 characters).';
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailRegex.test(email) || email.length > 160) {
    errors.email = 'Please enter a valid email address.';
  }
  const digits = whatsappNumber.replace(/\D/g, '');
  if (digits.length < 7 || digits.length > 16) {
    errors.whatsappNumber = 'Please enter a valid WhatsApp number including country code.';
  }
  if (!['Website', 'Mobile App', 'Both'].includes(projectType)) {
    errors.projectType = 'Please choose Website, Mobile App, or Both.';
  }
  if (businessName.length < 1 || businessName.length > 140) {
    errors.businessName = 'Please enter your business or project name.';
  }
  if (projectDescription.length < 10 || projectDescription.length > 4000) {
    errors.projectDescription = 'Please describe your project (at least 10 characters).';
  }
  if (!budget || budget.length > 80) {
    errors.budget = 'Please select an approximate budget range.';
  }
  if (!deadline || deadline.length > 80) {
    errors.deadline = 'Please select an expected deadline.';
  }

  if (Object.keys(errors).length > 0) {
    return { valid: false, errors };
  }

  return {
    valid: true,
    errors: {},
    data: {
      fullName,
      email,
      whatsappNumber,
      projectType: projectType as 'Website' | 'Mobile App' | 'Both',
      businessName,
      projectDescription,
      budget,
      deadline,
      selectedService,
      selectedPackage,
    },
  };
}

function escapeHtml(text: string): string {
  return text
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

async function dispatchBusinessEmail(
  referenceCode: string,
  inquiry: InquiryInput,
  createdAt: string,
): Promise<{ status: 'sent' | 'saved_no_smtp' | 'failed'; note: string }> {
  const businessEmail = getSetting('businessEmail') || process.env.BUSINESS_EMAIL || '';
  const agencyName = getSetting('agencyName') || 'Arclight Digital';
  const smtpHost = process.env.SMTP_HOST;
  const smtpUser = process.env.SMTP_USER;
  const smtpPass = process.env.SMTP_PASS;
  const smtpPort = Number(process.env.SMTP_PORT || 587);
  const smtpFrom = process.env.SMTP_FROM || smtpUser || '';

  if (!smtpHost || !smtpUser || !smtpPass || !businessEmail) {
    return {
      status: 'saved_no_smtp',
      note: !businessEmail
        ? 'Inquiry saved in database. Set Business Email in Owner Console or .env to enable email delivery.'
        : 'Inquiry saved in database. Configure SMTP_* variables in .env for automatic inbox forwarding.',
    };
  }

  try {
    const transporter = nodemailer.createTransport({
      host: smtpHost,
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    });

    const subject = `[${agencyName}] New Project Inquiry (${referenceCode}) — ${inquiry.businessName}`;
    const textBody = [
      `New Project Inquiry: ${referenceCode}`,
      `Submitted: ${createdAt}`,
      ``,
      `Client Name: ${inquiry.fullName}`,
      `Email: ${inquiry.email}`,
      `WhatsApp: ${inquiry.whatsappNumber}`,
      `Business Name: ${inquiry.businessName}`,
      `Project Type: ${inquiry.projectType}`,
      inquiry.selectedService ? `Service Interest: ${inquiry.selectedService}` : '',
      inquiry.selectedPackage ? `Package Interest: ${inquiry.selectedPackage}` : '',
      `Approximate Budget: ${inquiry.budget}`,
      `Expected Deadline: ${inquiry.deadline}`,
      ``,
      `Project Description:`,
      inquiry.projectDescription,
    ]
      .filter(Boolean)
      .join('\n');

    const htmlBody = `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px; background: #0b0d14; color: #f1f5f9; border-radius: 12px;">
        <h2 style="margin: 0 0 8px; color: #ffffff;">New Project Inquiry (${escapeHtml(referenceCode)})</h2>
        <p style="margin: 0 0 20px; color: #94a3b8; font-size: 14px;">Submitted on ${escapeHtml(createdAt)}</p>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 8px 0; color: #94a3b8;">Client Name</td><td style="padding: 8px 0; color: #ffffff; font-weight: 600;">${escapeHtml(inquiry.fullName)}</td></tr>
          <tr><td style="padding: 8px 0; color: #94a3b8;">Email</td><td style="padding: 8px 0; color: #60a5fa;">${escapeHtml(inquiry.email)}</td></tr>
          <tr><td style="padding: 8px 0; color: #94a3b8;">WhatsApp</td><td style="padding: 8px 0; color: #ffffff;">${escapeHtml(inquiry.whatsappNumber)}</td></tr>
          <tr><td style="padding: 8px 0; color: #94a3b8;">Business</td><td style="padding: 8px 0; color: #ffffff;">${escapeHtml(inquiry.businessName)}</td></tr>
          <tr><td style="padding: 8px 0; color: #94a3b8;">What They Want</td><td style="padding: 8px 0; color: #ffffff;">${escapeHtml(inquiry.projectType)}</td></tr>
          <tr><td style="padding: 8px 0; color: #94a3b8;">Budget</td><td style="padding: 8px 0; color: #ffffff;">${escapeHtml(inquiry.budget)}</td></tr>
          <tr><td style="padding: 8px 0; color: #94a3b8;">Deadline</td><td style="padding: 8px 0; color: #ffffff;">${escapeHtml(inquiry.deadline)}</td></tr>
          ${inquiry.selectedService ? `<tr><td style="padding: 8px 0; color: #94a3b8;">Service</td><td style="padding: 8px 0; color: #ffffff;">${escapeHtml(inquiry.selectedService)}</td></tr>` : ''}
          ${inquiry.selectedPackage ? `<tr><td style="padding: 8px 0; color: #94a3b8;">Package</td><td style="padding: 8px 0; color: #ffffff;">${escapeHtml(inquiry.selectedPackage)}</td></tr>` : ''}
        </table>
        <div style="margin-top: 20px; padding: 16px; background: #131722; border-radius: 8px; border: 1px solid #1e293b;">
          <p style="margin: 0 0 8px; color: #94a3b8; font-size: 12px; text-transform: uppercase;">Project Description</p>
          <p style="margin: 0; color: #e2e8f0; white-space: pre-wrap; line-height: 1.6;">${escapeHtml(inquiry.projectDescription)}</p>
        </div>
      </div>
    `;

    await transporter.sendMail({
      from: smtpFrom,
      to: businessEmail,
      replyTo: inquiry.email,
      subject,
      text: textBody,
      html: htmlBody,
    });

    return {
      status: 'sent',
      note: `Email notification dispatched to ${businessEmail}.`,
    };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'SMTP delivery error';
    console.error('SMTP email dispatch error:', message);
    return {
      status: 'failed',
      note: `Saved to database, but email delivery failed: ${message}`,
    };
  }
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  // Public agency config
  app.get('/api/config', (_req, res) => {
    res.json(getPublicConfig());
  });

  // Public inquiry submission endpoint
  app.post('/api/inquiries', async (req, res) => {
    const validation = validateInquiryInput(req.body);
    if (!validation.valid || !validation.data) {
      res.status(400).json({
        error: 'Please check the highlighted fields and try again.',
        fieldErrors: validation.errors,
      });
      return;
    }

    const input = validation.data;
    const referenceCode = `ARC-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const createdAt = new Date().toISOString();

    const emailResult = await dispatchBusinessEmail(referenceCode, input, createdAt);

    const insertStmt = db.prepare(`
      INSERT INTO inquiries (
        reference_code, full_name, email, whatsapp_number, project_type,
        business_name, project_description, budget, deadline,
        selected_service, selected_package, status, email_status, email_note, created_at
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 'new', ?, ?, ?)
    `);

    const result = insertStmt.run(
      referenceCode,
      input.fullName,
      input.email,
      input.whatsappNumber,
      input.projectType,
      input.businessName,
      input.projectDescription,
      input.budget,
      input.deadline,
      input.selectedService || '',
      input.selectedPackage || '',
      emailResult.status,
      emailResult.note,
      createdAt,
    );

    res.status(201).json({
      success: true,
      inquiry: {
        id: Number(result.lastInsertRowid),
        referenceCode,
        fullName: input.fullName,
        email: input.email,
        whatsappNumber: input.whatsappNumber,
        projectType: input.projectType,
        businessName: input.businessName,
        projectDescription: input.projectDescription,
        budget: input.budget,
        deadline: input.deadline,
        selectedService: input.selectedService || '',
        selectedPackage: input.selectedPackage || '',
        status: 'new',
        emailStatus: emailResult.status,
        emailNote: emailResult.note,
        createdAt,
      },
    });
  });

  // Admin passcode setup (only if not already configured)
  app.post('/api/admin/setup', (req, res) => {
    if (isPasscodeConfigured()) {
      res.status(409).json({ error: 'Owner Console passcode is already configured.' });
      return;
    }
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (passcode.length < 4 || passcode.length > 64) {
      res.status(400).json({ error: 'Passcode must be between 4 and 64 characters.' });
      return;
    }
    setSetting('adminPasscodeHash', hashPasscode(passcode));
    const token = signAdminToken();
    res.json({ token, configured: true });
  });

  // Admin login
  app.post('/api/admin/login', (req, res) => {
    if (!isPasscodeConfigured()) {
      res.status(400).json({ error: 'Passcode not set up yet.' });
      return;
    }
    const passcode = typeof req.body?.passcode === 'string' ? req.body.passcode.trim() : '';
    if (!verifyAdminPasscode(passcode)) {
      res.status(401).json({ error: 'Invalid passcode.' });
      return;
    }
    const token = signAdminToken();
    res.json({ token });
  });

  // Admin: list inquiries
  app.get('/api/inquiries', requireAdmin, (_req, res) => {
    const rows = db
      .prepare('SELECT * FROM inquiries ORDER BY datetime(created_at) DESC, id DESC')
      .all() as Array<Record<string, unknown>>;

    const inquiries = rows.map((r) => ({
      id: r.id,
      referenceCode: r.reference_code,
      fullName: r.full_name,
      email: r.email,
      whatsappNumber: r.whatsapp_number,
      projectType: r.project_type,
      businessName: r.business_name,
      projectDescription: r.project_description,
      budget: r.budget,
      deadline: r.deadline,
      selectedService: r.selected_service,
      selectedPackage: r.selected_package,
      status: r.status,
      emailStatus: r.email_status,
      emailNote: r.email_note,
      ownerNotes: r.owner_notes,
      createdAt: r.created_at,
    }));

    res.json({ inquiries });
  });

  // Admin: update inquiry status or notes
  app.patch('/api/inquiries/:id', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid inquiry ID.' });
      return;
    }

    const allowedStatuses = ['new', 'contacted', 'quoted', 'archived'];
    const status = typeof req.body?.status === 'string' ? req.body.status : undefined;
    const ownerNotes = typeof req.body?.ownerNotes === 'string' ? req.body.ownerNotes : undefined;

    if (status && !allowedStatuses.includes(status)) {
      res.status(400).json({ error: 'Invalid status value.' });
      return;
    }

    const existing = db.prepare('SELECT id FROM inquiries WHERE id = ?').get(id);
    if (!existing) {
      res.status(404).json({ error: 'Inquiry not found.' });
      return;
    }

    if (status !== undefined && ownerNotes !== undefined) {
      db.prepare('UPDATE inquiries SET status = ?, owner_notes = ? WHERE id = ?').run(
        status,
        ownerNotes,
        id,
      );
    } else if (status !== undefined) {
      db.prepare('UPDATE inquiries SET status = ? WHERE id = ?').run(status, id);
    } else if (ownerNotes !== undefined) {
      db.prepare('UPDATE inquiries SET owner_notes = ? WHERE id = ?').run(ownerNotes, id);
    }

    res.json({ success: true });
  });

  // Admin: delete inquiry
  app.delete('/api/inquiries/:id', requireAdmin, (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ error: 'Invalid inquiry ID.' });
      return;
    }
    db.prepare('DELETE FROM inquiries WHERE id = ?').run(id);
    res.json({ success: true });
  });

  // Admin: update agency public configuration
  app.put('/api/config', requireAdmin, (req, res) => {
    const fields = [
      'agencyName',
      'businessEmail',
      'whatsappNumber',
      'githubUrl',
      'linkedinUrl',
      'xUrl',
      'instagramUrl',
    ] as const;

    const body = (req.body && typeof req.body === 'object' ? req.body : {}) as Record<
      string,
      unknown
    >;

    for (const field of fields) {
      if (typeof body[field] === 'string') {
        const val = body[field].trim();
        if (field === 'agencyName' && !val) continue;
        setSetting(field, val);
      }
    }

    res.json(getPublicConfig());
  });

  if (!IS_PRODUCTION) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Agency server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});

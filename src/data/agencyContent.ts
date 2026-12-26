import type {
  FaqItem,
  PortfolioItem,
  PricingTier,
  SampleTestimonial,
  ServiceItem,
  WhyUsItem,
} from '../types/agency';

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    id: 'business-website',
    title: 'Business Website Development',
    description:
      'Credible, fast-loading corporate sites engineered to convert inbound visitors into qualified client calls.',
    deliverables: ['Responsive Architecture', 'On-Page SEO Setup', 'Lead Capture Integration'],
    defaultProjectType: 'Website',
    iconName: 'Building2',
  },
  {
    number: '02',
    id: 'ecommerce-website',
    title: 'E-commerce Website Development',
    description:
      'High-conversion online storefronts with clean catalog filtering, cart flows, and secure payment gateways.',
    deliverables: ['Product & Inventory Admin', 'Checkout Optimization', 'Order Notifications'],
    defaultProjectType: 'Website',
    iconName: 'ShoppingBag',
  },
  {
    number: '03',
    id: 'portfolio-website',
    title: 'Portfolio Website Development',
    description:
      'Editorial showcase sites for founders, studios, and consultants designed to present case studies clearly.',
    deliverables: ['Custom Visual Grid', 'Interactive Media View', 'Direct Inquiry Funnel'],
    defaultProjectType: 'Website',
    iconName: 'Briefcase',
  },
  {
    number: '04',
    id: 'landing-page',
    title: 'Landing Page Development',
    description:
      'Focused single-page campaign destinations built for product launches, ad traffic, and rapid lead testing.',
    deliverables: ['Clear Conversion Hierarchy', 'Sub-Second Load Speed', 'Analytics Tracking'],
    defaultProjectType: 'Website',
    iconName: 'Rocket',
  },
  {
    number: '05',
    id: 'android-app',
    title: 'Android App Development',
    description:
      'Native and cross-platform Android applications with smooth offline handling, push alerts, and Play Store readiness.',
    deliverables: ['Kotlin / React Native', 'REST & Realtime APIs', 'Play Store Deployment'],
    defaultProjectType: 'Mobile App',
    iconName: 'Smartphone',
  },
  {
    number: '06',
    id: 'custom-web-apps',
    title: 'Custom Web Applications',
    description:
      'Full-stack SaaS products, client portals, and internal operational dashboards built around your workflows.',
    deliverables: ['Role-Based Auth', 'Relational Databases', 'Scalable Cloud APIs'],
    defaultProjectType: 'Website',
    iconName: 'Layers',
  },
  {
    number: '07',
    id: 'website-redesign',
    title: 'Website Redesign',
    description:
      'Modernizing outdated sites with stronger visual hierarchy, mobile responsiveness, and cleaner codebase performance.',
    deliverables: ['UX & Speed Audit', 'Mobile-First Rebuild', 'SEO URL Preservation'],
    defaultProjectType: 'Website',
    iconName: 'RefreshCw',
  },
  {
    number: '08',
    id: 'ai-powered-websites',
    title: 'AI-Powered Websites',
    description:
      'Practical AI workflows embedded into your site—intelligent quote estimators, document assistants, and smart search.',
    deliverables: ['Server-Side AI APIs', 'Structured Automations', 'Safe Rate Limiting'],
    defaultProjectType: 'Both',
    iconName: 'Cpu',
  },
];

export const WHY_CHOOSE_US: WhyUsItem[] = [
  {
    number: '01',
    title: 'Modern and Premium Designs',
    description:
      'Every interface is tailored to your brand positioning with sharp typography, deliberate spacing, and zero recycled templates.',
  },
  {
    number: '02',
    title: 'Mobile-Friendly Development',
    description:
      'Layouts, touch targets, and navigation are engineered mobile-first so your product performs reliably on phones, tablets, and desktops.',
  },
  {
    number: '03',
    title: 'Affordable Pricing',
    description:
      'Transparent milestone scoping aligned with your actual requirements—pay for features that move your business forward, not agency bloat.',
  },
  {
    number: '04',
    title: 'Fast Delivery',
    description:
      'Focused weekly sprint demos take your concept from kickoff wireframes to production launch without drawn-out agency bottlenecks.',
  },
  {
    number: '05',
    title: 'Client-Focused Approach',
    description:
      'You collaborate directly with the engineers and designers building your product, ensuring clear communication at every step.',
  },
  {
    number: '06',
    title: 'Reliable Support',
    description:
      'Post-launch monitoring, performance updates, and dedicated maintenance channels keep your website or app dependable as you grow.',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'sample-saas-analytics',
    title: 'PulseBoard Revenue & Operations Portal',
    category: 'Custom & AI',
    clientLabel: 'Sample Work · SaaS Web Application',
    summary:
      'A multi-tenant B2B analytics workspace featuring role-based dashboards, automated weekly reporting, and structured client onboarding.',
    image: '/src/assets/images/portfolio_saas_platform_1795194430980.jpg',
    imageAlt: 'Laptop displaying dark-mode SaaS analytics dashboard interface',
    stack: 'React · TypeScript · Node.js · PostgreSQL',
    highlights: [
      'Modular metric cards with tabular numerals and date-range comparison',
      'Role-based access control for team admins and external clients',
      'Automated CSV exports and real-time webhook status logs',
    ],
    projectType: 'Website',
  },
  {
    id: 'sample-ecommerce-storefront',
    title: 'Aurum & Co. Luxury Retail Storefront',
    category: 'Websites',
    clientLabel: 'Sample Work · E-commerce Platform',
    summary:
      'An editorial online storefront built for fine accessories with instant collection filtering, streamlined cart drawer, and fast mobile checkout.',
    image: '/src/assets/images/portfolio_ecommerce_store_1795194431637.jpg',
    imageAlt: 'Desktop monitor showcasing minimalist luxury e-commerce storefront',
    stack: 'Next.js · Tailwind CSS · Stripe Checkout · Headless CMS',
    highlights: [
      'Responsive catalog grid optimized for crisp product photography',
      'One-page checkout flow with automated order confirmation emails',
      'Structured Schema.org product metadata for organic search visibility',
    ],
    projectType: 'Website',
  },
  {
    id: 'sample-android-booking',
    title: 'SyncField Client & Task Android App',
    category: 'Mobile Apps',
    clientLabel: 'Sample Work · Android Mobile Application',
    summary:
      'A sleek dark-mode Android application enabling service teams to manage daily sprints, client approvals, and live schedule updates on the go.',
    image: '/src/assets/images/portfolio_android_app_1795194431786.jpg',
    imageAlt: 'Two flagship Android smartphones displaying dark-mode project management UI',
    stack: 'Kotlin · Jetpack Compose · REST API · Firebase Cloud Messaging',
    highlights: [
      'Offline-resilient local caching with background synchronization',
      'Thumb-friendly bottom navigation and accessible high-contrast cards',
      'Push notifications for task assignments and client status changes',
    ],
    projectType: 'Mobile App',
  },
  {
    id: 'sample-ai-workflow',
    title: 'Aura Workflow AI Studio Workspace',
    category: 'Custom & AI',
    clientLabel: 'Sample Work · AI-Powered Web App',
    summary:
      'A cross-device AI workspace allowing architecture and creative teams to organize structured prompts, compare variations, and export project briefs.',
    image: '/src/assets/images/portfolio_ai_workspace_1795194431826.jpg',
    imageAlt: 'Laptop and tablet displaying dark-mode AI workflow web application',
    stack: 'React · Express · Gemini API · SQLite',
    highlights: [
      'Server-side AI proxy keeping API keys secure and rate-limited',
      'Tablet and desktop responsive split-pane workspace',
      'Structured brief generation synced directly to project records',
    ],
    projectType: 'Both',
  },
];

export const PRICING_TIERS: PricingTier[] = [
  {
    id: 'basic-website',
    name: 'Basic Website Package',
    subtitle: 'Essential Presence',
    idealFor: 'Local businesses, personal portfolios, and focused landing pages',
    priceLabel: 'Get a Quote',
    defaultProjectType: 'Website',
    features: [
      'Up to 5 custom-designed responsive pages',
      'Mobile-first layout & fast page load setup',
      'Contact & lead inquiry form integration',
      'Foundational on-page SEO & meta tags',
      'WhatsApp & social channel integration',
    ],
  },
  {
    id: 'professional-website',
    name: 'Professional Website Package',
    subtitle: 'Growth Standard',
    idealFor: 'Growing companies needing CMS control, analytics, and multi-service funnels',
    priceLabel: 'Get a Quote',
    featured: true,
    defaultProjectType: 'Website',
    features: [
      'Up to 12 tailored pages & interactive portfolio',
      'Backend database for inquiry & lead capture',
      'Email notification workflow on submissions',
      'Technical SEO & Schema.org structured data',
      'Post-launch priority support window',
    ],
  },
  {
    id: 'premium-website',
    name: 'Premium Website Package',
    subtitle: 'E-Commerce & AI Ready',
    idealFor: 'Online stores, SaaS marketing engines, and AI-enhanced web experiences',
    priceLabel: 'Get a Quote',
    defaultProjectType: 'Website',
    features: [
      'Unlimited dynamic pages or full e-commerce catalog',
      'Custom admin dashboard & payment gateway setup',
      'AI-powered search, estimator, or smart workflows',
      'Performance optimization & security hardening',
      'Dedicated ongoing maintenance plan options',
    ],
  },
  {
    id: 'custom-app',
    name: 'Custom App Development',
    subtitle: 'Android & Web Systems',
    idealFor: 'Businesses launching native Android apps, booking platforms, or custom SaaS',
    priceLabel: 'Get a Quote',
    defaultProjectType: 'Mobile App',
    features: [
      'Full product architecture & interactive prototypes',
      'Android app + optional synchronized web admin panel',
      'Secure authentication & scalable backend APIs',
      'Google Play Store launch preparation & assets',
      'Long-term SLA support & feature iteration',
    ],
  },
];

export const SAMPLE_TESTIMONIALS: SampleTestimonial[] = [
  {
    id: 'sample-review-1',
    quote:
      'Sample Testimonial: "Replacing our dated brochure site with a structured lead funnel doubled our qualified WhatsApp inquiries within the first month after launch."',
    placeholderRole: 'Sample Client Slot · Service Business Founder',
    projectScope: 'Business Website Redesign & Inquiry Backend',
  },
  {
    id: 'sample-review-2',
    quote:
      'Sample Testimonial: "Weekly build previews kept every milestone transparent. Our Android booking app passed Play Store review on the first submission."',
    placeholderRole: 'Sample Client Slot · Operations Lead',
    projectScope: 'Custom Android App & Admin Dashboard',
  },
  {
    id: 'sample-review-3',
    quote:
      'Sample Testimonial: "Our online catalog now loads fast on mobile connections, and automated order alerts saved our team hours of manual follow-up."',
    placeholderRole: 'Sample Client Slot · Retail Store Owner',
    projectScope: 'E-commerce Storefront Development',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-timeline',
    question: 'How long does it take to build a website or mobile app?',
    answer:
      'Focused landing pages and basic business websites typically ship in 1 to 2 weeks. Multi-page professional websites and e-commerce builds take 3 to 5 weeks, while custom web applications and Android apps range from 4 to 10 weeks depending on integrations and scope.',
  },
  {
    id: 'faq-pricing',
    question: 'Why do packages show "Get a Quote" instead of fixed prices?',
    answer:
      'Every business has different requirements—from payment gateways and multilingual pages to custom Android APIs or AI workflows. Providing a tailored quote after reviewing your project description ensures you never overpay for features you do not need.',
  },
  {
    id: 'faq-process',
    question: 'What happens after I submit the Project Inquiry Form?',
    answer:
      'Your inquiry is saved immediately to our project database and forwarded to our team. We review your budget, deadline, and goals, then reach out via your preferred email or WhatsApp number within 24 hours with a clear scope outline and next steps.',
  },
  {
    id: 'faq-android',
    question: 'Do you handle Google Play Store publishing for Android apps?',
    answer:
      'Yes. For Android App Development projects, we handle production APK/AAB builds, store listing metadata, privacy compliance checklists, and submission support for your Google Play Console account.',
  },
  {
    id: 'faq-redesign',
    question: 'Can you redesign my existing website without losing search rankings?',
    answer:
      'Yes. During a Website Redesign, we audit your existing URLs, preserve high-performing page slugs or configure clean 301 redirects, optimize Core Web Vitals, and add Schema.org metadata so your SEO equity stays intact.',
  },
  {
    id: 'faq-support',
    question: 'Do you offer maintenance and updates after launch?',
    answer:
      'Every project includes a post-launch stabilization period for bug fixes and fine-tuning. We also offer flexible ongoing support for feature additions, server monitoring, and content updates.',
  },
];

export const BUDGET_OPTIONS = [
  'Under $1,000',
  '$1,000 – $3,000',
  '$3,000 – $7,500',
  '$7,500 – $15,000',
  '$15,000+',
  'Not sure yet — Recommend a scope',
];

export const DEADLINE_OPTIONS = [
  'Urgent (1 – 2 Weeks)',
  '2 – 4 Weeks',
  '1 – 2 Months',
  '2 – 3 Months',
  'Flexible Timeline',
];

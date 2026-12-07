export interface MetricCard {
  id: string;
  label: string;
  value: string;
  change: string;
  positive: boolean;
}

export interface FeatureItem {
  id: string;
  title: string;
  description: string;
  badge: string;
  icon: 'sparkles' | 'shield' | 'zap' | 'layers' | 'chart' | 'code';
}

export interface PricingPlan {
  id: string;
  name: string;
  description: string;
  monthlyPrice: number;
  yearlyPrice: number;
  popular?: boolean;
  ctaText: string;
  features: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const SITE_CONFIG = {
  brandName: 'FinPulse AI',
  tagline: 'AI-Powered Financial Intelligence & SaaS Starter',
  heroBadge: 'v2.0 • Built for Cursor, Lovable & v0',
  heroTitle: 'Turn raw financial data into',
  heroHighlight: 'automated revenue insights',
  heroSubtitle:
    'A modular React, TypeScript & Tailwind CSS starter kit engineered for modern FinTech teams and AI-assisted development workflows.',
  primaryCta: 'Launch Live Demo',
  secondaryCta: 'Explore Components',
};

export const DASHBOARD_METRICS: MetricCard[] = [
  {
    id: 'mrr',
    label: 'Monthly Recurring Revenue',
    value: '$128,450',
    change: '+18.4%',
    positive: true,
  },
  {
    id: 'runway',
    label: 'AI Forecasted Runway',
    value: '26.5 Months',
    change: '+4.2 mo',
    positive: true,
  },
  {
    id: 'churn',
    label: 'Net Revenue Churn',
    value: '1.12%',
    change: '-0.38%',
    positive: true,
  },
  {
    id: 'burn',
    label: 'Monthly Net Burn',
    value: '$14,200',
    change: '-11.5%',
    positive: true,
  },
];

export const REVENUE_CHART_DATA = [
  { month: 'Jan', revenue: 62, forecast: 65 },
  { month: 'Feb', revenue: 74, forecast: 75 },
  { month: 'Mar', revenue: 71, forecast: 78 },
  { month: 'Apr', revenue: 88, forecast: 86 },
  { month: 'May', revenue: 96, forecast: 95 },
  { month: 'Jun', revenue: 112, forecast: 108 },
  { month: 'Jul', revenue: 128, forecast: 124 },
];

export const FEATURES_LIST: FeatureItem[] = [
  {
    id: 'ai-forecasting',
    title: 'Predictive Cashflow Engine',
    description:
      'Real-time anomaly detection and 12-month revenue projections powered by autonomous financial models.',
    badge: 'AI Core',
    icon: 'sparkles',
  },
  {
    id: 'modular-blocks',
    title: 'Zero-Bloat UI Architecture',
    description:
      'Copy-paste sections built with TypeScript and Tailwind CSS. Clean props with zero external UI lock-in.',
    badge: 'Developer DX',
    icon: 'layers',
  },
  {
    id: 'instant-sync',
    title: 'Sub-Second Ledger Sync',
    description:
      'Connect Stripe, Mercury, and bank feeds with automated reconciliation and instant webhook alerts.',
    badge: 'Real-Time',
    icon: 'zap',
  },
  {
    id: 'bank-security',
    title: 'SOC2 Type II Encryption',
    description:
      'End-to-end AES-256 encryption, role-based access control, and full audit trails out of the box.',
    badge: 'Enterprise',
    icon: 'shield',
  },
  {
    id: 'cohort-analytics',
    title: 'Multi-Currency Cohorts',
    description:
      'Track LTV, CAC payback, and net dollar retention across 135+ currencies automatically.',
    badge: 'Analytics',
    icon: 'chart',
  },
  {
    id: 'ai-context',
    title: 'Cursor & Claude Ready',
    description:
      'Ships with .cursorrules and CLAUDE.md files so AI agents understand your design tokens immediately.',
    badge: 'AI-Ready',
    icon: 'code',
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter',
    name: 'Starter',
    description: 'For solo founders and early-stage MVPs launching fast.',
    monthlyPrice: 29,
    yearlyPrice: 24,
    ctaText: 'Start Free Trial',
    features: [
      'Up to $50k monthly tracked volume',
      'Core AI cashflow forecasting',
      '3 team seats included',
      'Standard CSV & Stripe sync',
    ],
  },
  {
    id: 'growth',
    name: 'Growth Pro',
    description: 'For scaling SaaS teams needing deep AI revenue intelligence.',
    monthlyPrice: 79,
    yearlyPrice: 64,
    popular: true,
    ctaText: 'Get Growth Pro',
    features: [
      'Unlimited monthly tracked volume',
      'Autonomous anomaly & churn alerts',
      'Unlimited team seats & RBAC',
      'Custom board report exports',
      'Priority Slack engineering support',
    ],
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    description: 'Custom models, dedicated infrastructure, and SLA guarantees.',
    monthlyPrice: 199,
    yearlyPrice: 159,
    ctaText: 'Contact Sales',
    features: [
      'Dedicated single-tenant AI cluster',
      'Multi-entity consolidation',
      'Custom ERP & Netsuite connectors',
      '99.99% uptime SLA & SOC2 report',
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Can I customize this starter kit with Cursor, Lovable, or v0?',
    answer:
      'Yes. Every component follows strict TypeScript interfaces and Tailwind CSS conventions, backed by included .cursorrules and CLAUDE.md files for accurate AI code generation.',
  },
  {
    question: 'Are the UI sections independent and easy to extract?',
    answer:
      'All sections inside src/components/sections/ are self-contained and read from a single configuration file, allowing effortless copy-paste into any React or Next.js project.',
  },
  {
    question: 'Does the template include interactive states out of the box?',
    answer:
      'Yes, including interactive dashboard timeframe filters, monthly/yearly pricing toggles, interactive FAQ accordions, and a working demo booking modal.',
  },
  {
    question: 'Is this template optimized for mobile and tablet viewports?',
    answer:
      'Every layout uses mobile-first responsive grids tested from 360px smartphones up to ultra-wide desktop monitors.',
  },
];

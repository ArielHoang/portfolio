export type Locale = "en" | "vi";

export type ExperienceCategory = "all" | "paid-strategy" | "content-affiliate";

export interface NavLabels {
  about: string;
  experience: string;
  toolkit: string;
  faqs: string;
  contact: string;
  cta: string;
}

export interface HeroMetric {
  value: string;
  label: string;
  detail: string;
}

export interface HeroContent {
  eyebrow: string;
  greeting: string;
  name: string;
  role: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  availability: string;
  portraitAlt: string;
  portraitCaption: string;
  portraitSubcaption: string;
  metrics: HeroMetric[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  category: Exclude<ExperienceCategory, "all">;
  badge?: string;
  summary: string;
  responsibilities: string[];
  achievements: string[];
  platforms?: string[];
}

export interface ExperienceContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  filters: Record<ExperienceCategory, string>;
  responsibilitiesLabel: string;
  achievementsLabel: string;
  items: ExperienceItem[];
}

export interface ToolGroup {
  id: string;
  title: string;
  highlight?: boolean;
  description: string;
  tools: string[];
}

export interface EducationItem {
  school: string;
  major: string;
  period: string;
  note?: string;
}

export interface ActivityItem {
  organization: string;
  period: string;
  highlights: string[];
}

export interface ToolkitContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  toolsLabel: string;
  educationLabel: string;
  activitiesLabel: string;
  toolGroups: ToolGroup[];
  education: EducationItem[];
  activities: ActivityItem[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface FaqsContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: FaqItem[];
}

export interface SocialLinkItem {
  id: string;
  platform: string;
  handle: string;
  url: string;
  icon: "facebook" | "instagram" | "tiktok" | "linkedin" | "mail" | "phone" | "message";
}

export interface ContactContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  emailLabel: string;
  phoneLabel: string;
  locationLabel: string;
  copyEmail: string;
  copiedEmail: string;
  socialTitle: string;
  footerNote: string;
  editHint: string;
}

export interface LocalePortfolioData {
  meta: {
    siteTitle: string;
    siteDescription: string;
    brandMark: string;
    brandSub: string;
  };
  nav: NavLabels;
  hero: HeroContent;
  experience: ExperienceContent;
  toolkit: ToolkitContent;
  faqs: FaqsContent;
  contact: ContactContent;
}

export interface SharedContactInfo {
  email: string;
  phone: string;
  phoneHref: string;
  location: {
    en: string;
    vi: string;
  };
  portraitPath: string;
  socials: SocialLinkItem[];
}

export interface PortfolioDatabase {
  updatedAt: string;
  shared: SharedContactInfo;
  locales: Record<Locale, LocalePortfolioData>;
}

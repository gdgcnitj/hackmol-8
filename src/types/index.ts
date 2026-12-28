export interface SiteLink {
  label: string;
  href: string;
}

export interface SocialLink extends SiteLink {
  icon: string;
}

export interface SiteConfig {
  name: string;
  edition: string;
  tagline: string;
  subtitle: string;
  url: string;
  registrationOpen: boolean;
  registrationStatusLabel: string;
  devfolioUrl: string;
  sponsorshipBrochureUrl: string;
  organiser: string;
  eventDatesLabel: string;
  venue: {
    shortName: string;
    name: string;
    address: string;
    city: string;
    state: string;
    postalCode: string;
    country: string;
    mapUrl: string;
    mapEmbedSrc: string;
  };
}

export interface StatItem {
  end: number;
  suffix: string;
  label: string;
  accent: "gold" | "elixir" | "gem" | "sky";
  iconKey: "users" | "projects" | "sponsors" | "hours";
}

export interface AboutContent {
  eyebrow: string;
  title: string;
  highlight: string;
  description: string;
  subtitle: string;
  subtitleHighlight: string;
  paragraphs: string[];
  highlights: { label: string; value: string }[];
}

export interface TimelineEvent {
  phase: string;
  title: string;
  description: string;
  date: string;
  status: "upcoming" | "next" | "event";
}

export type TrackTheme = "emerald" | "gold" | "elixir";

export interface TrackData {
  id: string;
  name: string;
  categoryLabel: string;
  badge: string;
  theme: TrackTheme;
  featured?: boolean;
  prize: string;
  teamSize: string;
  eligibility: string;
  description: string;
  characterKey: "builder" | "pekka" | "queen";
}

export interface InnovationArea {
  name: string;
  iconName: string;
}

export interface TopPrize {
  rank: "1st" | "2nd" | "3rd";
  league: string;
  title: string;
  amount: string;
  highlight?: boolean;
  accent: "gold" | "silver" | "bronze";
  description: string;
  perks: string;
}

export interface SpecialPrize {
  category: string;
  title: string;
  amount: string;
  accent: "emerald" | "elixir";
  description: string;
  perks: string;
}

export type SponsorCategory = "gold" | "silver" | "bronze" | "community";

export interface SponsorTier {
  key: SponsorCategory;
  title: string;
  tagline: string;
  columns: number;
}

export interface Sponsor {
  name: string;
  label: string;
  category: SponsorCategory;
  logo?: string;
  url?: string;
  isPlaceholder?: boolean;
}

export interface JudgePlaceholder {
  id: string;
  codename: string;
  role: string;
  domain: string;
  status: string;
  accent: "crimson" | "emerald" | "elixir" | "cobalt";
  characterKey: "king" | "queen" | "warden" | "pekka";
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  tier: "lead" | "core";
  initials: string;
  image?: string;
  linkedin?: string;
  twitter?: string;
  github?: string;
  isPlaceholder?: boolean;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export type FAQCategoryKey = "ABOUT" | "REGISTER" | "LOGISTICS";
export type FAQCategoryData = Record<FAQCategoryKey, FAQItem[]>;

export interface ContactPerson {
  name: string;
  role: string;
  initials: string;
  image?: string;
  linkedin: string;
}

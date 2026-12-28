import type { Sponsor, SponsorTier } from "@/types";

export const sponsorTiers: SponsorTier[] = [
  {
    key: "gold",
    title: "Gold Clan Allies",
    tagline: "Title & Lead Ecosystem Partners",
    columns: 2,
  },
  {
    key: "silver",
    title: "Silver Sponsors",
    tagline: "Platform & Innovation Partners",
    columns: 3,
  },
  {
    key: "bronze",
    title: "Bronze & Community Partners",
    tagline: "Student Communities & Supporters",
    columns: 3,
  },
];

export const sponsors: Sponsor[] = [
  {
    name: "Sponsor Slot Open",
    label: "Gold Partner • Announcing Soon",
    category: "gold",
    isPlaceholder: true,
  },
  {
    name: "Sponsor Slot Open",
    label: "Powered By • Announcing Soon",
    category: "gold",
    isPlaceholder: true,
  },
  {
    name: "Devfolio",
    label: "Platform Partner (Upcoming)",
    category: "silver",
    url: "https://devfolio.co",
    isPlaceholder: true,
  },
  {
    name: "Silver Partner",
    label: "Announcing Soon",
    category: "silver",
    isPlaceholder: true,
  },
  {
    name: "Silver Partner",
    label: "Announcing Soon",
    category: "silver",
    isPlaceholder: true,
  },
  {
    name: "GDGC NIT Jalandhar",
    label: "Host Community",
    category: "bronze",
    url: "https://gdg.community.dev/gdg-on-campus-dr-b-r-ambedkar-national-institute-of-technology-jalandhar-india/",
    isPlaceholder: false,
  },
  {
    name: "Community Partner",
    label: "Partnering Open",
    category: "bronze",
    isPlaceholder: true,
  },
  {
    name: "Community Partner",
    label: "Partnering Open",
    category: "bronze",
    isPlaceholder: true,
  },
];

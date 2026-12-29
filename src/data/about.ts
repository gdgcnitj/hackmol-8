import type { AboutContent, StatItem } from "@/types";
import { cocAssets } from "@/data/assets";

export interface JourneyMilestone {
  step: string;
  shortLabel: string;
  act: "THE LEGACY" | "THE ASCENT";
  title: string;
  summary: string;
  highlight: string;
  image: string;
  imageAlt: string;
  isArtwork?: boolean;
  /** Fraction (0..1) along the winding SVG path */
  pathProgress: number;
}

export const journeyMilestones: JourneyMilestone[] = [
  {
    step: "01",
    shortLabel: "GDGC NITJ",
    act: "THE LEGACY",
    title: "Born at GDGC NIT Jalandhar",
    summary:
      "Built by Google Developer Groups on Campus, NIT Jalandhar alongside Utkansh, uniting student builders across North India.",
    highlight: "GDGC NITJ • Campus Flagship",
    image: cocAssets.journeyTeam,
    imageAlt: "GDGC NIT Jalandhar organising community and builders outside campus",
    pathProgress: 0.08,
  },
  {
    step: "02",
    shortLabel: "7 EDITIONS",
    act: "THE LEGACY",
    title: "1 Hackathon, 7 Iconic Editions",
    summary:
      "Seven consecutive editions of relentless building have turned HackMol into one of the region's most awaited developer arenas.",
    highlight: "17,437+ Builders • 413+ Projects",
    image: cocAssets.journeyMemory2,
    imageAlt: "Packed NIT Jalandhar auditorium during HackMol keynote",
    pathProgress: 0.30,
  },
  {
    step: "03",
    shortLabel: "LIVE MENTORSHIP",
    act: "THE LEGACY",
    title: "Mentors, Squads & Late-Night Sprints",
    summary:
      "Hands-on architecture reviews, rapid prototyping, and peer energy where raw ideas evolve into deployed products overnight.",
    highlight: "Real-World Tech & Live Feedback",
    image: cocAssets.journeyMemory1,
    imageAlt: "HackMol squad reviewing their prototype with mentors",
    pathProgress: 0.54,
  },
  {
    step: "04",
    shortLabel: "30-HOUR RAID",
    act: "THE ASCENT",
    title: "30 Hours of Non-Stop Shipping",
    summary:
      "Three battleground tracks, live judging rounds, and star-night celebrations powering squads all the way to the finale stage.",
    highlight: "3 Tracks • ₹1,10,000+ Prize Vault",
    image: cocAssets.journeyMemory3,
    imageAlt: "Builders pitching their tech stack during HackMol judging",
    pathProgress: 0.72,
  },
  {
    step: "05",
    shortLabel: "HACKMOL 8.0",
    act: "THE ASCENT",
    title: "The Clan Capital Awaits",
    summary:
      "This March 2027, assemble your 2 to 4 member clan at NIT Jalandhar for our biggest, brightest, and boldest edition yet.",
    highlight: "March 2027 (TBD) • 8th Edition",
    image: cocAssets.townHall,
    imageAlt: "HackMol 8.0 Clash of Clans Town Hall summit",
    isArtwork: true,
    pathProgress: 0.95,
  },
];

export const stats: StatItem[] = [
  {
    end: 17437,
    suffix: "+",
    label: "Clan Builders",
    accent: "gold",
    iconKey: "users",
  },
  {
    end: 413,
    suffix: "+",
    label: "Projects Forged",
    accent: "elixir",
    iconKey: "projects",
  },
  {
    end: 100,
    suffix: "+",
    label: "Allied Sponsors",
    accent: "gem",
    iconKey: "sponsors",
  },
  {
    end: 30,
    suffix: "+",
    label: "Hours of Raiding",
    accent: "sky",
    iconKey: "hours",
  },
];

export const aboutContent: AboutContent = {
  eyebrow: "THE CLAN CAPITAL OF INNOVATION",
  title: "ABOUT",
  highlight: "HACKMOL 8.0",
  description:
    "Eight editions strong. Thirty hours of relentless creation at NIT Jalandhar, where developers, designers, and strategists assemble their clan.",
  subtitle: "Assemble Your Clan,",
  subtitleHighlight: "Conquer the Arena.",
  paragraphs: [
    "Organised by Google Developer Groups on Campus (GDGC) NIT Jalandhar, HackMol 8.0 returns as our flagship 30-hour offline hackathon. Builders from campuses across India converge to strategize, ship working prototypes, and battle for glory.",
    "Happening alongside Utkansh, NIT Jalandhar's iconic annual fest, HackMol blends intense engineering sprints with live mentorship, midnight energy, and star-night celebrations. Whether you are deploying your first repo or leading a veteran squad, your Town Hall starts here.",
  ],
  highlights: [
    { label: "Format", value: "30-Hour Offline" },
    { label: "Squad Size", value: "2 – 4 Members" },
    { label: "Prize Pool", value: "₹1,10,000+" },
    { label: "Venue", value: "NIT Jalandhar" },
  ],
};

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
    shortLabel: "2019 · HackMol 1.0",
    act: "THE LEGACY",
    title: "The First Spark by GDGC NITJ",
    summary:
      "In 2019, GDG on Campus NIT Jalandhar launched HackMol 1.0 to unite student builders around one bold goal: build and ship something real.",
    highlight: "2019 • Founded by GDGC NITJ",
    image: cocAssets.journeyTeam,
    imageAlt: "GDGC NIT Jalandhar organising community and builders outside campus",
    pathProgress: 0.08,
  },
  {
    step: "02",
    shortLabel: "Growing the Clan",
    act: "THE LEGACY",
    title: "From Campus Sprint to National Stage",
    summary:
      "Year after year alongside Utkansh, HackMol grew from a campus hackathon into a nationwide gathering filling NIT Jalandhar's halls.",
    highlight: "Nationwide Student Community",
    image: cocAssets.journeyMemory2,
    imageAlt: "Packed NIT Jalandhar auditorium during HackMol keynote",
    pathProgress: 0.30,
  },
  {
    step: "03",
    shortLabel: "7 Editions Strong",
    act: "THE LEGACY",
    title: "7 Editions, 17,437+ Builders",
    summary:
      "Seven unforgettable editions and 413+ shipped prototypes have forged a legacy that defines student engineering culture across North India.",
    highlight: "7 Editions • 413+ Projects Shipped",
    image: cocAssets.journeyMemory1,
    imageAlt: "HackMol squad reviewing their prototype with mentors",
    pathProgress: 0.52,
  },
  {
    step: "04",
    shortLabel: "The Evolution",
    act: "THE ASCENT",
    title: "Bigger Arenas, Deeper Builds",
    summary:
      "Every chapter raised the bar with hands-on mentorship, live judging, and production-ready prototypes built across 30 intense hours.",
    highlight: "30-Hour Offline • 100+ Sponsors",
    image: cocAssets.journeyMemory3,
    imageAlt: "Builders pitching their tech stack during HackMol judging",
    pathProgress: 0.72,
  },
  {
    step: "05",
    shortLabel: "2027 · HackMol 8.0",
    act: "THE ASCENT",
    title: "A New Chapter Begins",
    summary:
      "Now the next era arrives. Assemble your 2 to 4 member clan at NIT Jalandhar for HackMol 8.0: our biggest and brightest edition yet.",
    highlight: "March 2027 (TBD) • 8th Edition",
    image: cocAssets.townHall,
    imageAlt: "HackMol 8.0 Clash of Clans Town Hall summit",
    isArtwork: true,
    pathProgress: 0.94,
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

import type { AboutContent, StatItem } from "@/types";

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

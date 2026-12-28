import type { InnovationArea, TrackData } from "@/types";

export const tracksData: TrackData[] = [
  {
    id: "beginner",
    name: "Builder's Camp",
    categoryLabel: "Beginner / 1st-Year Track",
    badge: "FRESHERS TRACK",
    theme: "emerald",
    prize: "₹10,000",
    teamSize: "2 – 4",
    eligibility: "1st-Year Only",
    description:
      "Crafted exclusively for first-year students and first-time raiders stepping into their inaugural major hackathon. Experiment boldly, ship fast, and earn your first clan trophy.",
    characterKey: "builder",
  },
  {
    id: "main",
    name: "Town Hall Arena",
    categoryLabel: "Main Open Track",
    badge: "FLAGSHIP ARENA",
    theme: "gold",
    featured: true,
    prize: "₹90,000 Pool",
    teamSize: "2 – 4",
    eligibility: "Open to All",
    description:
      "The grand battleground for ambitious builders and seasoned squads across every domain. Teams are judged on innovation, technical depth, scalability, craft, and real-world impact.",
    characterKey: "pekka",
  },
  {
    id: "women",
    name: "Archer Queen's Vanguard",
    categoryLabel: "Women's Track",
    badge: "WOMEN IN TECH",
    theme: "elixir",
    prize: "₹10,000",
    teamSize: "2 – 4",
    eligibility: "Women-Led",
    description:
      "Dedicated to empowering and spotlighting women innovators in tech. Honours squads with strong women leadership crafting impactful, creative, and technically robust builds.",
    characterKey: "queen",
  },
];

export const innovationAreas: InnovationArea[] = [
  { name: "Green Technology", iconName: "FaLeaf" },
  { name: "Blockchain / Web3", iconName: "SiBlockchaindotcom" },
  { name: "Agriculture & Rural Tech", iconName: "FaTractor" },
  { name: "MedTech / Healthcare", iconName: "FaHeartbeat" },
  { name: "AI & Machine Learning", iconName: "FaBrain" },
  { name: "Smart Education", iconName: "FaGraduationCap" },
  { name: "Cybersecurity", iconName: "FaShieldAlt" },
  { name: "Internet of Things (IoT)", iconName: "FaNetworkWired" },
];

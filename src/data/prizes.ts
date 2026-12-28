import type { SpecialPrize, TopPrize } from "@/types";

export const totalPrizePool = "₹1,10,000+";

export const topPrizes: TopPrize[] = [
  {
    rank: "2nd",
    league: "TITAN LEAGUE",
    title: "1st Runner-Up",
    amount: "₹30,000",
    accent: "silver",
    description:
      "Awarded to the clan delivering an exceptional, battle-tested, and technically impressive build.",
    perks: "+ Swags, Certificates & Goodies",
  },
  {
    rank: "1st",
    league: "LEGEND LEAGUE",
    title: "Grand Champion",
    amount: "₹50,000",
    highlight: true,
    accent: "gold",
    description:
      "The supreme crown of HackMol 8.0, earned through unmatched innovation, execution, and impact.",
    perks: "+ Champion Trophy, Swags & Goodies",
  },
  {
    rank: "3rd",
    league: "CHAMPION LEAGUE",
    title: "3rd Place",
    amount: "₹10,000",
    accent: "bronze",
    description:
      "Recognizing a standout squad with sharp engineering, originality, and real-world promise.",
    perks: "+ Swags, Certificates & Goodies",
  },
];

export const specialPrizes: SpecialPrize[] = [
  {
    category: "Beginner / 1st-Year Track",
    title: "Rising Builder's Trophy",
    amount: "₹10,000",
    accent: "emerald",
    description:
      "Celebrating the most promising and cleanly executed prototype forged by first-year innovators.",
    perks: "+ Exclusive Goodies & Mentorship",
  },
  {
    category: "Women's Track",
    title: "Queen's Vanguard Emblem",
    amount: "₹10,000",
    accent: "elixir",
    description:
      "Awarded to the most outstanding women-led innovation conquering HackMol 8.0.",
    perks: "+ Exclusive Goodies & Spotlight",
  },
];

import type { SiteLink, SocialLink } from "@/types";

export const navLinks: SiteLink[] = [
  { label: "About", href: "#about" },
  { label: "Timeline", href: "#timeline" },
  { label: "Tracks", href: "#tracks" },
  { label: "Prizes", href: "#prizes" },
  { label: "Sponsors", href: "#sponsors" },
  { label: "Judges", href: "#judges" },
  { label: "Mentors", href: "#mentors" },
  { label: "Team", href: "#team" },
  { label: "FAQ", href: "#faq" },
  { label: "Resources", href: "/resources" },
];

export const resourceLinks: SiteLink[] = [
  { label: "Event Resources", href: "/resources" },
  { label: "Code of Conduct", href: "https://devfolio.co/code-of-conduct" },
  {
    label: "Sponsor HackMol 8.0",
    href: "mailto:gdgc@nitj.ac.in?subject=HackMol%208.0%20Sponsorship%20Inquiry",
  },
];

export const archiveLinks: SiteLink[] = [
  { label: "HackMol 7.0", href: "https://hackmol.com" },
  { label: "HackMol 6.0", href: "https://v6.hackmol.com" },
  { label: "HackMol 5.0", href: "https://v5.hackmol.com" },
  { label: "HackMol 4.0", href: "https://v4.hackmol.com" },
  { label: "HackMol 3.0", href: "https://v3.hackmol.com" },
  { label: "HackMol 2.0", href: "https://hackmol.devfolio.co" },
];

export const communityLinks: SocialLink[] = [
  { label: "GitHub", href: "https://github.com/gdgcnitj", icon: "FaGithub" },
  {
    label: "GDGC NITJ",
    href: "https://gdgc.hackmol.com",
    icon: "FaGlobe",
  },
];

export const socialLinks: SocialLink[] = [
  {
    label: "Instagram",
    href: "https://www.instagram.com/gdgcnitj",
    icon: "FaInstagram",
  },
  { label: "X / Twitter", href: "https://x.com/GDSCNitj", icon: "FaXTwitter" },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/company/dscnitj",
    icon: "FaLinkedinIn",
  },
];

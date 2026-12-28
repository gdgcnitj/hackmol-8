import type { SiteConfig } from "@/types";

/**
 * Single source of truth for HackMol 8.0.
 * When registrations open, flip `registrationOpen` to `true`,
 * update `devfolioUrl`, and replace `eventDatesLabel` with final March dates.
 */
export const siteConfig: SiteConfig = {
  name: "HackMol 8.0",
  edition: "8.0",
  tagline: "Build. Raid. Conquer.",
  subtitle:
    "NIT Jalandhar's flagship 30-hour offline hackathon. Unite your clan, forge bold solutions, and claim glory.",
  url: "https://hackmol.com",
  registrationOpen: false,
  registrationStatusLabel: "Registrations Opening Soon",
  devfolioUrl: "", // Add https://hackmol-8.devfolio.co once live
  sponsorshipBrochureUrl:
    "mailto:gdgc@nitj.ac.in?subject=HackMol%208.0%20Sponsorship%20Inquiry",
  organiser: "GDGC NIT Jalandhar",
  eventDatesLabel: "March 2027 • Dates TBD",

  venue: {
    shortName: "NIT Jalandhar, Punjab",
    name: "Dr. B R Ambedkar National Institute of Technology Jalandhar",
    address: "G.T Road, Byepass",
    city: "Jalandhar",
    state: "Punjab",
    postalCode: "144008",
    country: "IN",
    mapUrl:
      "https://www.google.com/maps/place/Dr+B+R+Ambedkar+National+Institute+of+Technology+Jalandhar/@31.3958746,75.5332690,17z",
    mapEmbedSrc:
      "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3405.662273018692!2d75.53326897662893!3d31.39587457427134!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f3.1!3m3!1m2!1s0x391a51d30c180edf%3A0x5b7633718d17ef33!2sDr%20B%20R%20Ambedkar%20National%20Institute%20of%20Technology%20Jalandhar!5e0!3m2!1sen!2sin!4v1771692624813!5m2!1sen!2sin",
  },
};

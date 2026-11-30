/**
 * Site-wide settings. Replace every [BRACKETED] value with the
 * Wildlife Division's real details before launch.
 */
export const site = {
  name: "Ghana Wildlife Division",
  parent: "Forestry Commission of Ghana",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  hotline: "[HOTLINE NUMBER]",
  phone: "[PHONE]",
  email: "[EMAIL]",
  address: "[ADDRESS], Accra",
  emergencyNumber: "112",
  fees: {
    citizen: "[GH₵ FEE]",
    resident: "[FEE]",
    international: "[FEE]",
  },
  hours: "[OPENING HOURS]",
} as const;

export const nav = [
  { href: "/parks", label: "Parks & reserves" },
  { href: "/visit", label: "Plan a visit" },
  { href: "/#wildlife", label: "Wildlife" },
  { href: "/#mandate", label: "Conservation" },
  { href: "/news", label: "News" },
] as const;

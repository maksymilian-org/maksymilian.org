export const site = {
  name: "Maksymilian Furtak",
  brand: "maksymilian.org",
  url: "https://maksymilian.org",
  email: "furtak@maksymilian.org",
  phone: "+48785120693",
  phoneDisplay: "+48 785 120 693",
  nip: "7133092677",
  vatId: "PL7133092677",
  whatsapp: "https://wa.me/48785120693",
  // City only, on purpose: no map links, coordinates or Google profile URL.
  location: {
    city: "Lublin",
    country: "Poland",
    countryPl: "Polska",
    region: "Lubelskie",
  },
  social: {
    github: "https://github.com/maksymilian-org",
    linkedin: "https://linkedin.com/in/maksymilian-furtak",
    messenger: "https://m.me/maksymilian.org",
  },
} as const;

// Polish readers know the bare NIP; for everyone else the EU VAT form
// (PL-prefixed) is the one that is actually usable on an invoice.
export function taxIdFor(locale: string): string {
  return locale === "pl" ? site.nip : site.vatId;
}

export const navItems = [
  { key: "home", href: "/" },
  { key: "services", href: "/services" },
  { key: "projects", href: "/projects" },
  { key: "blog", href: "/blog" },
  { key: "about", href: "/about" },
  { key: "contact", href: "/contact" },
] as const;

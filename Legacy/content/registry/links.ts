/**
 * Centralized registry for external links, emails, and phone numbers.
 * Use this registry to ensure consistency across the codebase.
 */
export const LINK_REGISTRY = {
  emails: {
    hello: {
      text: "hello@omlivion.com",
      href: "mailto:hello@omlivion.com",
    },
  },
  phones: {
    nigeria: {
      text: "+234 913 387 1179",
      href: "tel:+2349133871179",
    },
    whatsapp: {
      text: "WhatsApp",
      href: "https://wa.me/2349133871179",
      icon: "whatsapp",
    },
  },
  socials: {
    x: {
      text: "X",
      href: "https://x.com/omlivion",
      icon: "x",
    },
    instagram: {
      text: "Instagram",
      href: "https://www.instagram.com/omlivionofficial/",
      icon: "instagram",
    },
    linkedin: {
      text: "LinkedIn",
      href: "https://linkedin.com/company/omlivion",
      icon: "linkedin",
    },
    facebook: {
      text: "Facebook",
      href: "https://web.facebook.com/profile.php?id=61592261738525",
      icon: "facebook",
    },
  },
  offices: {
    nigeria: {
      name: "Enugu Office",
      address: "77 Chime Avenue, Mr Biggs Busstop, New Haven, Enugu",
      lines: [
        "77 Chime Avenue, Mr Biggs Busstop",
        "New Haven, Enugu"
      ],
      href: "https://maps.google.com/?q=77+Chime+Avenue,+Enugu",
    }
  }
} as const;

export type LinkRegistry = typeof LINK_REGISTRY;

export function getRegistryLink(path: string) {
  const keys = path.split('.');
  let current: Record<string, unknown> = LINK_REGISTRY as unknown as Record<string, unknown>;
  
  for (const key of keys) {
    if (!current || current[key] === undefined) {
      console.error(`Link registry path not found: ${path}`);
      return null;
    }
    current = current[key] as Record<string, unknown>;
  }
  
  return current as unknown as { text: string; href: string; lines?: string[]; icon?: string };
}


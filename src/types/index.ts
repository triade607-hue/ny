// ═══════════════════════════════════════════════════════════════
// COMMON TYPES
// ═══════════════════════════════════════════════════════════════

export interface WithClassName {
  className?: string;
}

export interface WithChildren {
  children: React.ReactNode;
}

// ═══════════════════════════════════════════════════════════════
// NAVIGATION TYPES
// ═══════════════════════════════════════════════════════════════

export interface NavChild {
  name: string;
  href: string;
  description: string;
}

export interface NavItem {
  name: string;
  href: string;
  children?: NavChild[];
}

// ═══════════════════════════════════════════════════════════════
// CONTENT TYPES
// ═══════════════════════════════════════════════════════════════

export interface HeroSlide {
  badge: string;
  title: string;
  highlight: string;
  description: string;
  cta: {
    primary: { text: string; href: string };
    secondary?: { text: string; href: string };
  };
}

export interface HeroResource {
  type: "RAPPORT" | "GUIDE" | "BAROMÈTRE";
  title: string;
  href: string;
}

// ═══════════════════════════════════════════════════════════════
// FORM TYPES
// ═══════════════════════════════════════════════════════════════

export interface ContactFormData {
  firstName: string;
  lastName: string;
  email: string;
  phone?: string;
  company?: string;
  jobTitle?: string;
  country?: string;
  challenges: string[];
  message?: string;
  newsletter: boolean;
}

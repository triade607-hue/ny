// ═══════════════════════════════════════════════════════════════
// NAVIGATION DATA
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

export const navigation: NavItem[] = [
  {
    name: "Le Cabinet",
    href: "/cabinet",
    children: [
      {
        name: "Qui sommes-nous",
        href: "/cabinet/qui-sommes-nous",
        description: "Notre histoire et notre mission",
      },
      {
        name: "Notre équipe",
        href: "/cabinet/equipe",
        description: "Experts GRC & Cybersécurité",
      },
      {
        name: "Nos valeurs",
        href: "/cabinet/valeurs",
        description: "Excellence, Intégrité, Innovation",
      },
      {
        name: "Zones d'intervention",
        href: "/cabinet/zones",
        description: "Afrique francophone & anglophone",
      },
    ],
  },
  {
    name: "Nos Offres",
    href: "/offres",
    children: [
      {
        name: "GRC",
        href: "/offres/grc",
        description: "Gouvernance, Risques, Conformité",
      },
      {
        name: "Identité Numérique",
        href: "/offres/identite-numerique",
        description: "Stratégies et gouvernance ID",
      },
      {
        name: "Signature Électronique",
        href: "/offres/signature-electronique",
        description: "Services de confiance qualifiés",
      },
      {
        name: "Cybersécurité",
        href: "/offres/cybersecurite",
        description: "Protection et résilience",
      },
      {
        name: "Souveraineté Numérique",
        href: "/offres/souverainete",
        description: "Cloud souverain & données",
      },
    ],
  },
  {
    name: "Secteurs",
    href: "/secteurs",
    children: [
      {
        name: "Services Financiers",
        href: "/secteurs/finance",
        description: "Banques, Assurances, Fintech",
      },
      {
        name: "Secteur Public",
        href: "/secteurs/public",
        description: "Administrations & Gouvernements",
      },
      {
        name: "Télécoms",
        href: "/secteurs/telecoms",
        description: "Opérateurs & Infrastructures",
      },
      {
        name: "Énergie",
        href: "/secteurs/energie",
        description: "Utilities & Ressources",
      },
    ],
  },
  {
    name: "Publications",
    href: "/publications",
    children: [
      {
        name: "Baromètres",
        href: "/publications/barometres",
        description: "Études de marché annuelles",
      },
      {
        name: "Livres Blancs",
        href: "/publications/livres-blancs",
        description: "Analyses approfondies",
      },
      {
        name: "Blog",
        href: "/publications/blog",
        description: "Actualités & Insights",
      },
    ],
  },
  {
    name: "Contact",
    href: "/contact",
  },
];

// ═══════════════════════════════════════════════════════════════
// HERO DATA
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

export const heroSlides: HeroSlide[] = [
  {
    badge: "CABINET DE CONSEIL GRC",
    title: "La confiance numérique",
    highlight: "en Afrique",
    description:
      "Gouvernance, Risques et Conformité adaptées aux réalités africaines et aux standards internationaux. Accompagnement stratégique des organisations publiques et privées.",
    cta: {
      primary: {
        text: "Diagnostic GRC gratuit",
        href: "/contact?type=diagnostic",
      },
      secondary: { text: "Découvrir nos offres", href: "/offres" },
    },
  },
  {
    badge: "IDENTITÉ NUMÉRIQUE",
    title: "Architectes de",
    highlight: "l'identité souveraine",
    description:
      "Conception et déploiement de programmes nationaux d'identité numérique. Expertise unique en Afrique francophone et anglophone.",
    cta: {
      primary: {
        text: "Explorer nos solutions",
        href: "/offres/identite-numerique",
      },
      secondary: { text: "Cas d'usage", href: "/publications" },
    },
  },
  {
    badge: "SIGNATURE ÉLECTRONIQUE",
    title: "Services de confiance",
    highlight: "certifiés",
    description:
      "Déploiement de plateformes de signature électronique conformes aux cadres réglementaires africains et internationaux.",
    cta: {
      primary: { text: "Demander une démo", href: "/contact?type=demo" },
    },
  },
];

// ═══════════════════════════════════════════════════════════════
// HERO SIDEBAR RESOURCES
// ═══════════════════════════════════════════════════════════════

export interface HeroResource {
  type: "RAPPORT" | "GUIDE" | "BAROMÈTRE";
  title: string;
  href: string;
}

export const heroResources: HeroResource[] = [
  {
    type: "BAROMÈTRE",
    title: "Baromètre 2025 de la Signature Électronique en Afrique",
    href: "/publications/barometres/signature-2025",
  },
  {
    type: "RAPPORT",
    title: "État des lieux de l'Identité Numérique en Afrique Francophone",
    href: "/publications/rapports/identite-afrique",
  },
  {
    type: "GUIDE",
    title: "Guide pratique de mise en conformité GRC",
    href: "/publications/guides/conformite-grc",
  },
];

// ═══════════════════════════════════════════════════════════════
// TOP HEADER ANNOUNCEMENT
// ═══════════════════════════════════════════════════════════════

export const announcement = {
  text: "Nouveau : Baromètre 2025 de la Signature Électronique en Afrique",
  cta: "Télécharger",
  href: "/publications/barometres/signature-2025",
};

// ═══════════════════════════════════════════════════════════════
// COMPANY INFO
// ═══════════════════════════════════════════════════════════════

export const companyInfo = {
  name: "Nyquist-Shannon",
  tagline: "Gouvernance • Risques • Confiance Numérique",
  email: "contact@nyquist-shannon.com",
  phone: "+229 XX XX XX XX",
  address: "Cotonou, Bénin",
  social: {
    linkedin: "https://linkedin.com/company/nyquist-shannon",
    twitter: "https://twitter.com/nyquistshannon",
  },
};

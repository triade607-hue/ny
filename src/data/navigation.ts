export const navItems = [
  {
    label: "Services",
    href: "/services",
    submenu: [
      {
        title: "Cybersécurité & GRC",
        links: [
          { label: "Gouvernance des risques", href: "/services/grc" },
          { label: "Conformité réglementaire", href: "/services/conformite" },
          { label: "Audit & Diagnostic", href: "/services/audit" },
          { label: "Sensibilisation", href: "/services/sensibilisation" },
        ],
      },
      {
        title: "Confiance Numérique",
        links: [
          { label: "Identité numérique", href: "/services/identite" },
          { label: "Signature électronique", href: "/services/signature" },
          { label: "Certification & PKI", href: "/services/pki" },
          { label: "Cloud souverain", href: "/services/cloud" },
        ],
      },
      {
        title: "Nos Produits",
        links: [
          { label: "eVodoun", href: "/produits/evodoun", badge: "Nouveau" },
          { label: "Tojumi", href: "/produits/tojumi" },
        ],
      },
    ],
  },
  {
    label: "Pourquoi N-S",
    href: "/pourquoi-ns",
    submenu: [
      {
        title: "Notre Différence",
        links: [
          { label: "Notre mission", href: "/pourquoi-ns#mission" },
          { label: "Notre approche", href: "/pourquoi-ns#approche" },
          { label: "Certifications", href: "/pourquoi-ns#certifications" },
          { label: "Témoignages", href: "/pourquoi-ns#temoignages" },
        ],
      },
      {
        title: "Secteurs",
        links: [
          { label: "Banque & Assurance", href: "/secteurs/banque" },
          { label: "Secteur public", href: "/secteurs/public" },
          { label: "Télécoms & Fintech", href: "/secteurs/telecoms" },
          { label: "Santé", href: "/secteurs/sante" },
        ],
      },
    ],
  },
  {
    label: "Ressources",
    href: "/ressources",
    submenu: [
      {
        title: "Apprendre",
        links: [
          { label: "Blog", href: "/blog" },
          { label: "Études de cas", href: "/ressources/etudes-de-cas" },
          { label: "Livres blancs", href: "/ressources/livres-blancs" },
          { label: "FAQ", href: "/ressources/faq" },
        ],
      },
      {
        title: "Se Former",
        links: [
          { label: "Formations", href: "/formations" },
          { label: "Webinaires", href: "/ressources/webinaires" },
        ],
      },
    ],
  },
  {
    label: "À propos",
    href: "/a-propos",
    submenu: [
      {
        title: "Entreprise",
        links: [
          { label: "Qui sommes-nous", href: "/a-propos" },
          { label: "Notre équipe", href: "/a-propos#equipe" },
          { label: "Nos valeurs", href: "/a-propos#valeurs" },
          { label: "Carrières", href: "/carrieres" },
        ],
      },
      {
        title: "Contact",
        links: [
          { label: "Nous contacter", href: "/contact" },
          { label: "Nos bureaux", href: "/a-propos#bureaux" },
        ],
      },
    ],
  },
];

export const footerLinks = {
  services: [
    { label: "Cybersécurité & GRC", href: "/services/grc" },
    { label: "Confiance Numérique", href: "/services/confiance" },
    { label: "Nos Produits", href: "/produits" },
    { label: "Formations", href: "/formations" },
  ],
  entreprise: [
    { label: "À propos", href: "/a-propos" },
    { label: "Équipe", href: "/a-propos#equipe" },
    { label: "Carrières", href: "/carrieres" },
    { label: "Contact", href: "/contact" },
  ],
  ressources: [
    { label: "Blog", href: "/blog" },
    { label: "Études de cas", href: "/ressources/etudes-de-cas" },
    { label: "Livres blancs", href: "/ressources/livres-blancs" },
    { label: "FAQ", href: "/ressources/faq" },
  ],
  legal: [
    { label: "Mentions légales", href: "/mentions-legales" },
    { label: "Confidentialité", href: "/confidentialite" },
    { label: "CGU", href: "/cgu" },
  ],
};

export const contact = {
  email: "contact@nyquist-shannon.com",
  phones: [
    {
      country: "Bénin",
      city: "Cotonou",
      phone: "+229 43 00 88 88",
      flag: "🇧🇯",
    },
    {
      country: "France",
      city: "Paris",
      phone: "+33 6 32 80 83 16",
      flag: "🇫🇷",
    },
  ],
  social: {
    linkedin: "https://linkedin.com/company/nyquist-shannon",
    twitter: "https://twitter.com/nyquistshannon",
  },
};

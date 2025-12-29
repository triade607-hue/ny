export interface NavItem {
  label: string;
  href: string;
  description?: string;
}

export interface NavColumn {
  title: string;
  href: string;
  items: NavItem[];
}

export interface MegaMenuData {
  columns: NavColumn[];
  cta?: {
    text: string;
    buttonText: string;
    href: string;
  };
}

export interface NavLink {
  label: string;
  href: string;
  megaMenu?: MegaMenuData;
}

export const announcement = {
  text: "Nouveau : Guide GRC 2025 pour l'Afrique",
  cta: {
    text: "Télécharger",
    href: "/ressources/guides/grc-afrique-2025",
  },
};

export const topHeaderLinks = {
  contact: { label: "Contact", href: "/contact" },
  blog: { label: "Blog", href: "/ressources/blog" },
};

export const languages = [
  { code: "fr", label: "FR", name: "Français" },
  { code: "en", label: "EN", name: "English" },
];

export const mainNavigation: NavLink[] = [
  {
    label: "Services",
    href: "/services",
    megaMenu: {
      columns: [
        {
          title: "Cybersécurité & GRC",
          href: "/services/cybersecurite-grc",
          items: [
            {
              label: "Gouvernance des risques",
              href: "/services/cybersecurite-grc#gouvernance",
              description: "Pilotez vos risques cyber",
            },
            {
              label: "Conformité réglementaire",
              href: "/services/cybersecurite-grc#conformite",
              description: "RGPD, LPD, normes africaines",
            },
            {
              label: "Audit & Sensibilisation",
              href: "/services/cybersecurite-grc#audit",
              description: "Diagnostic et formation",
            },
          ],
        },
        {
          title: "Confiance Numérique",
          href: "/services/confiance-numerique",
          items: [
            {
              label: "Identité numérique",
              href: "/services/confiance-numerique#identite",
              description: "Systèmes d'identité souverains",
            },
            {
              label: "Signature électronique",
              href: "/services/confiance-numerique#signature",
              description: "Solutions conformes",
            },
            {
              label: "Certification & Cloud",
              href: "/services/confiance-numerique#certification",
              description: "PKI et hébergement souverain",
            },
          ],
        },
        {
          title: "Nos Produits",
          href: "/services/produits",
          items: [
            {
              label: "eVodoun",
              href: "/services/produits#evodoun",
              description: "Info juridique OHADA",
            },
            {
              label: "Tojumi",
              href: "/services/produits#tojumi",
              description: "Santé à distance",
            },
          ],
        },
      ],
      cta: {
        text: "Besoin d'accompagnement ?",
        buttonText: "Demander un diagnostic",
        href: "/contact?type=diagnostic",
      },
    },
  },
  {
    label: "Pourquoi N-S",
    href: "/pourquoi-ns",
    megaMenu: {
      columns: [
        {
          title: "Notre Différence",
          href: "/pourquoi-ns/notre-difference",
          items: [
            {
              label: "Notre mission",
              href: "/pourquoi-ns/notre-difference#mission",
              description: "Vision et approche",
            },
            {
              label: "Certifications",
              href: "/pourquoi-ns/notre-difference#certifications",
              description: "Nos accréditations",
            },
            {
              label: "Témoignages",
              href: "/pourquoi-ns/notre-difference#temoignages",
              description: "Clients et partenaires",
            },
          ],
        },
        {
          title: "Expertise",
          href: "/pourquoi-ns/expertise",
          items: [
            {
              label: "Conformité & RGPD",
              href: "/pourquoi-ns/expertise#conformite",
              description: "Cadres réglementaires",
            },
            {
              label: "Cybersécurité",
              href: "/pourquoi-ns/expertise#cybersecurite",
              description: "Protection et résilience",
            },
            {
              label: "Transformation digitale",
              href: "/pourquoi-ns/expertise#transformation",
              description: "Modernisation SI",
            },
          ],
        },
        {
          title: "Secteurs",
          href: "/pourquoi-ns/secteurs",
          items: [
            {
              label: "Banque & Finance",
              href: "/pourquoi-ns/secteurs#banque",
              description: "Institutions financières",
            },
            {
              label: "Télécoms & Tech",
              href: "/pourquoi-ns/secteurs#telecoms",
              description: "Opérateurs et éditeurs",
            },
            {
              label: "Secteur public",
              href: "/pourquoi-ns/secteurs#public",
              description: "États et ONG",
            },
          ],
        },
      ],
      cta: {
        text: "Découvrez notre approche",
        buttonText: "En savoir plus",
        href: "/pourquoi-ns",
      },
    },
  },
  {
    label: "Ressources",
    href: "/ressources",
    megaMenu: {
      columns: [
        {
          title: "Apprendre",
          href: "/ressources",
          items: [
            {
              label: "Blog & Articles",
              href: "/ressources/blog",
              description: "Actualités et analyses",
            },
            {
              label: "Études de cas",
              href: "/ressources/etudes-de-cas",
              description: "Projets clients réussis",
            },
            {
              label: "Formations",
              href: "/ressources/formations",
              description: "Montée en compétences",
            },
          ],
        },
        {
          title: "Contenus Phares",
          href: "/ressources",
          items: [
            {
              label: "Guide GRC Afrique 2025",
              href: "/ressources/guides/grc-afrique-2025",
              description: "Conformité francophone",
            },
            {
              label: "Baromètre Cyber PME",
              href: "/ressources/barometre-cyber-pme",
              description: "État des lieux Afrique",
            },
            {
              label: "Guide conformité RGPD",
              href: "/ressources/guides/rgpd",
              description: "5 étapes clés",
            },
          ],
        },
        {
          title: "Actualités",
          href: "/ressources/blog",
          items: [
            {
              label: "Réglementation OHADA",
              href: "/ressources/blog/reglementation-ohada",
              description: "Décembre 2025",
            },
            {
              label: "Formation DPO",
              href: "/ressources/formations/dpo",
              description: "Prochaine session",
            },
            {
              label: "Partenariat KnowBe4",
              href: "/ressources/blog/partenariat-knowbe4",
              description: "Annonce officielle",
            },
          ],
        },
      ],
      cta: {
        text: "Restez informé",
        buttonText: "S'abonner",
        href: "/newsletter",
      },
    },
  },
  {
    label: "À propos",
    href: "/a-propos",
    megaMenu: {
      columns: [
        {
          title: "L'Entreprise",
          href: "/a-propos/entreprise",
          items: [
            {
              label: "Qui sommes-nous",
              href: "/a-propos/entreprise#qui-sommes-nous",
              description: "Histoire et vision",
            },
            {
              label: "Notre équipe",
              href: "/a-propos/entreprise#equipe",
              description: "Direction et experts",
            },
            {
              label: "Nos implantations",
              href: "/a-propos/entreprise#implantations",
              description: "Bénin • France • USA",
            },
          ],
        },
        {
          title: "Carrières",
          href: "/a-propos/carrieres",
          items: [
            {
              label: "Travailler chez N-S",
              href: "/a-propos/carrieres#travailler",
              description: "Culture et valeurs",
            },
            {
              label: "Offres d'emploi",
              href: "/a-propos/carrieres#offres",
              description: "Postes ouverts",
            },
            {
              label: "Candidature spontanée",
              href: "/a-propos/carrieres#candidature",
              description: "Rejoignez-nous",
            },
          ],
        },
        {
          title: "Presse",
          href: "/a-propos/presse",
          items: [
            {
              label: "Communiqués",
              href: "/a-propos/presse#communiques",
              description: "Annonces officielles",
            },
            {
              label: "Mentions presse",
              href: "/a-propos/presse#mentions",
              description: "Ils parlent de nous",
            },
            {
              label: "Événements",
              href: "/a-propos/presse#evenements",
              description: "Conférences et salons",
            },
          ],
        },
      ],
      cta: {
        text: "Une question ?",
        buttonText: "Nous contacter",
        href: "/contact",
      },
    },
  },
];

export const mainCTA = {
  text: "Diagnostic gratuit",
  href: "/contact?type=diagnostic",
};

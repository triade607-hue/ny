import Link from "next/link";
import { Linkedin, Twitter, Youtube, Facebook } from "lucide-react";

const footerLinks = {
  solutions: {
    title: "SOLUTIONS",
    links: [
      { label: "Gouvernance & GRC", href: "/services/grc" },
      { label: "Identité Numérique", href: "/services/identite" },
      { label: "Signature Électronique", href: "/services/signature" },
      { label: "Cloud Souverain", href: "/services/cloud" },
      { label: "Conformité RGPD", href: "/services/rgpd" },
    ],
  },
  services: {
    title: "SERVICES",
    links: [
      { label: "Audit de maturité", href: "/services/audit" },
      { label: "Accompagnement GRC", href: "/services/accompagnement" },
      { label: "Formation", href: "/services/formation" },
      { label: "Consulting", href: "/services/consulting" },
    ],
  },
  partners: {
    title: "PARTENAIRES",
    links: [
      { label: "Devenir partenaire", href: "/partenaires/devenir" },
      { label: "Programme partenaires", href: "/partenaires/programme" },
      { label: "Trouver un partenaire", href: "/partenaires/trouver" },
    ],
  },
  resources: {
    title: "RESSOURCES",
    links: [
      { label: "Blog", href: "/blog" },
      { label: "Études de cas", href: "/ressources/etudes-cas" },
      { label: "Livres blancs", href: "/ressources/livres-blancs" },
      { label: "Webinaires", href: "/ressources/webinaires" },
      { label: "Baromètres", href: "/ressources/barometres" },
    ],
  },
  company: {
    title: "ENTREPRISE",
    links: [
      { label: "À propos", href: "/a-propos" },
      { label: "Leadership", href: "/a-propos/leadership" },
      { label: "Carrières", href: "/carrieres" },
      { label: "Presse", href: "/presse" },
      { label: "Contact", href: "/contact" },
    ],
  },
  support: {
    title: "SUPPORT",
    links: [
      { label: "Espace client", href: "/espace-client" },
      { label: "Documentation", href: "/documentation" },
      { label: "FAQ", href: "/faq" },
      { label: "Status", href: "/status" },
    ],
  },
};

export function Footer() {
  return (
    <footer className="bg-[#0a1628]">
      {/* Main Footer */}
      <div className="border-t border-white/10 py-12 lg:py-16">
        <div className="container">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8">
            {Object.values(footerLinks).map((section) => (
              <div key={section.title}>
                <h4 className="text-white text-xs font-semibold tracking-wider mb-4">
                  {section.title}
                </h4>
                <ul className="space-y-2">
                  {section.links.map((link) => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="text-gray-400 text-sm hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-white/10 py-6">
        <div className="container">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-6">
            {/* Logo */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8">
                <svg viewBox="0 0 40 40" fill="none" className="w-full h-full">
                  <path
                    d="M20 5 L35 15 L35 30 L20 35 L5 30 L5 15 Z"
                    fill="#f97316"
                  />
                  <text
                    x="20"
                    y="24"
                    textAnchor="middle"
                    fill="white"
                    fontSize="10"
                    fontWeight="bold"
                  >
                    NS
                  </text>
                </svg>
              </div>
            </div>

            {/* Legal Links */}
            <div className="flex flex-wrap items-center justify-center gap-4 lg:gap-6 text-sm">
              <Link
                href="/mentions-legales"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Mentions légales
              </Link>
              <Link
                href="/confidentialite"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Politique de confidentialité
              </Link>
              <Link
                href="/cookies"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Cookies
              </Link>
              <Link
                href="/cgu"
                className="text-gray-400 hover:text-white transition-colors"
              >
                CGU
              </Link>
              <Link
                href="/accessibilite"
                className="text-gray-400 hover:text-white transition-colors"
              >
                Accessibilité
              </Link>
            </div>

            {/* Social */}
            <div className="flex items-center gap-3">
              <a
                href="https://linkedin.com/company/nyquist-shannon"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/20 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://twitter.com/nyquistshannon"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/20 transition-colors"
              >
                <Twitter className="w-4 h-4" />
              </a>
              <a
                href="https://youtube.com/@nyquist-shannon"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/20 transition-colors"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="https://facebook.com/nyquistshannon"
                target="_blank"
                rel="noopener noreferrer"
                className="w-8 h-8 rounded bg-white/10 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/20 transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Copyright */}
          <div className="text-center mt-6 pt-6 border-t border-white/5">
            <p className="text-gray-500 text-xs">
              © {new Date().getFullYear()} Nyquist-Shannon. Tous droits
              réservés. Siège social : Cotonou, Bénin.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

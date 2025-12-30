"use client";

import Link from "next/link";
import Image from "next/image";
import {
  Facebook,
  Twitter,
  Linkedin,
  Youtube,
  Mail,
  Phone,
  MapPin,
} from "lucide-react";
import { Container } from "@/components/shared/Container";

const footerLinks = {
  services: {
    title: "Services",
    links: [
      { label: "Gouvernance & GRC", href: "/services/grc" },
      { label: "Identité numérique", href: "/services/identite-numerique" },
      {
        label: "Signature électronique",
        href: "/services/signature-electronique",
      },
      { label: "Cybersécurité", href: "/services/cybersecurite" },
      { label: "Cloud souverain", href: "/services/cloud-souverain" },
      { label: "Formation", href: "/services/formation" },
    ],
  },
  company: {
    title: "Entreprise",
    links: [
      { label: "À propos", href: "/a-propos" },
      { label: "Notre équipe", href: "/a-propos/equipe" },
      { label: "Carrières", href: "/a-propos/carrieres" },
      { label: "Presse", href: "/a-propos/presse" },
      { label: "Contact", href: "/contact" },
    ],
  },
  resources: {
    title: "Ressources",
    links: [
      { label: "Blog", href: "/ressources/blog" },
      { label: "Études de cas", href: "/ressources/etudes-de-cas" },
      { label: "Guides", href: "/ressources/guides" },
      { label: "Webinaires", href: "/ressources/webinaires" },
      { label: "Newsletter", href: "/newsletter" },
    ],
  },
  legal: {
    title: "Légal",
    links: [
      { label: "Mentions légales", href: "/mentions-legales" },
      { label: "Confidentialité", href: "/confidentialite" },
      { label: "Cookies", href: "/cookies" },
      { label: "CGU", href: "/cgu" },
    ],
  },
};

const socialLinks = [
  {
    icon: Linkedin,
    href: "https://linkedin.com/company/nyquist-shannon",
    label: "LinkedIn",
  },
  {
    icon: Twitter,
    href: "https://twitter.com/nyquistshannon",
    label: "Twitter",
  },
  {
    icon: Facebook,
    href: "https://facebook.com/nyquistshannon",
    label: "Facebook",
  },
  {
    icon: Youtube,
    href: "https://youtube.com/@nyquistshannon",
    label: "YouTube",
  },
];

export function Footer() {
  return (
    <footer className="relative bg-black border-t border-white/10">
      {/* Main footer */}
      <Container className="py-16">
        <div className="grid gap-12 lg:grid-cols-6">
          {/* Company info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Logo */}
            <Link href="/" className="inline-block">
              <Image
                src="/images/logo.png"
                alt="Nyquist-Shannon"
                width={160}
                height={40}
                className="h-10 w-auto"
              />
            </Link>

            {/* Description */}
            <p className="text-white/50 text-sm leading-relaxed max-w-xs">
              Cabinet de conseil spécialisé en Gouvernance, Risques et
              Conformité (GRC), cybersécurité et confiance numérique.
            </p>

            {/* Contact info */}
            <div className="space-y-3">
              <a
                href="tel:+22990000000"
                className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
              >
                <Phone className="w-4 h-4 text-ns-blue" />
                +229 90 00 00 00
              </a>
              <a
                href="mailto:contact@nyquist-shannon.com"
                className="flex items-center gap-2 text-sm text-white/50 hover:text-white transition-colors"
              >
                <Mail className="w-4 h-4 text-ns-blue" />
                contact@nyquist-shannon.com
              </a>
              <div className="flex items-start gap-2 text-sm text-white/50">
                <MapPin className="w-4 h-4 text-ns-blue flex-shrink-0 mt-0.5" />
                <span>
                  Cotonou, Bénin
                  <br />
                  Paris, France
                </span>
              </div>
            </div>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2 rounded-lg border border-white/10 text-white/50 hover:border-ns-blue hover:text-ns-blue transition-colors"
                  aria-label={social.label}
                >
                  <social.icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          {Object.values(footerLinks).map((column) => (
            <div key={column.title} className="space-y-4">
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider">
                {column.title}
              </h3>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/50 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <Container className="py-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-sm text-white/40">
              © {new Date().getFullYear()} Nyquist-Shannon. Tous droits
              réservés.
            </p>

            {/* Bottom links */}
            <div className="flex items-center gap-6">
              <Link
                href="/mentions-legales"
                className="text-sm text-white/40 hover:text-white transition-colors"
              >
                Mentions légales
              </Link>
              <Link
                href="/confidentialite"
                className="text-sm text-white/40 hover:text-white transition-colors"
              >
                Confidentialité
              </Link>
              <Link
                href="/cookies"
                className="text-sm text-white/40 hover:text-white transition-colors"
              >
                Cookies
              </Link>
            </div>

            {/* Logo icon */}
            <div className="hidden sm:block">
              <div className="w-10 h-10 rounded-lg border border-white/10 bg-white/5 flex items-center justify-center">
                <span className="text-lg font-bold text-gradient-ns">N</span>
              </div>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}

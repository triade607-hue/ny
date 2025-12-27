import Link from "next/link";
import { Linkedin, Twitter, Mail, ArrowRight } from "lucide-react";
import { footerLinks, contact } from "@/data/navigation";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-theme-secondary border-t border-theme-subtle">
      {/* CTA Section */}
      <div className="border-b border-theme-subtle">
        <div className="container py-16">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-semibold text-theme-primary mb-3">
                Ready to get started?
              </h2>
              <p className="text-theme-secondary text-lg">
                Nos experts vous accompagnent dans votre transformation
                numérique.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-4">
              <Link href="/contact" className="btn-primary">
                Demander un diagnostic
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact?call=true" className="btn-secondary">
                Planifier un appel
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="inline-flex items-center gap-3 mb-6">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold">NS</span>
              </div>
              <span className="text-theme-primary font-semibold text-xl">
                Nyquist-Shannon
              </span>
            </Link>
            <p className="text-theme-muted text-sm mb-8 max-w-xs leading-relaxed">
              Cabinet de conseil indépendant spécialisé en GRC et confiance
              numérique.
            </p>
            <div className="space-y-4">
              {contact.phones.map((loc) => (
                <div
                  key={loc.country}
                  className="flex items-start gap-3 text-sm"
                >
                  <span className="text-xl">{loc.flag}</span>
                  <div>
                    <p className="text-theme-primary font-medium">{loc.city}</p>
                    <a
                      href={`tel:${loc.phone.replace(/\s/g, "")}`}
                      className="text-theme-muted hover:text-theme-primary transition-colors"
                    >
                      {loc.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-theme-primary font-medium mb-5">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-theme-muted text-sm hover:text-theme-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-theme-primary font-medium mb-5">Entreprise</h4>
            <ul className="space-y-3">
              {footerLinks.entreprise.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-theme-muted text-sm hover:text-theme-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-theme-primary font-medium mb-5">Ressources</h4>
            <ul className="space-y-3">
              {footerLinks.ressources.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-theme-muted text-sm hover:text-theme-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-theme-primary font-medium mb-5">Légal</h4>
            <ul className="space-y-3">
              {footerLinks.legal.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-theme-muted text-sm hover:text-theme-primary transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-theme-subtle">
        <div className="container py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-theme-muted text-sm">
              © {year} Nyquist-Shannon. Tous droits réservés.
            </p>
            <div className="flex items-center gap-3">
              <a
                href={contact.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-theme-tertiary text-theme-muted hover:text-theme-primary hover:bg-accent transition-colors"
              >
                <Linkedin className="w-5 h-5" />
              </a>
              <a
                href={contact.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-theme-tertiary text-theme-muted hover:text-theme-primary hover:bg-accent transition-colors"
              >
                <Twitter className="w-5 h-5" />
              </a>
              <a
                href={`mailto:${contact.email}`}
                className="w-10 h-10 flex items-center justify-center rounded-lg bg-theme-tertiary text-theme-muted hover:text-theme-primary hover:bg-accent transition-colors"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

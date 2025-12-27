"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Menu,
  X,
  Search,
  Shield,
  Globe,
  ArrowRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { navItems } from "@/data/navigation";

export function Header() {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <>
      {/* Announcement Bar */}
      <div className="bg-accent text-white text-sm py-3 text-center">
        <div className="container">
          <span className="font-medium">
            Nouveau: Guide GRC 2025 pour l&apos;Afrique
          </span>{" "}
          <Link
            href="/ressources/guide-grc-2025"
            className="underline hover:no-underline ml-2"
          >
            Télécharger →
          </Link>
        </div>
      </div>

      {/* Top Bar */}
      <div className="bg-theme-secondary border-b border-theme-subtle text-sm hidden md:block">
        <div className="container">
          <div className="flex items-center justify-end h-10 gap-6">
            <button className="text-theme-muted hover:text-theme-primary transition-colors">
              <Search className="w-4 h-4" />
            </button>
            <Link
              href="/contact?urgence=true"
              className="text-accent hover:text-accent-light flex items-center gap-2 transition-colors"
            >
              <Shield className="w-4 h-4" />
              Urgence cyber?
            </Link>
            <Link
              href="/contact"
              className="text-theme-muted hover:text-theme-primary transition-colors"
            >
              Contact
            </Link>
            <Link
              href="/blog"
              className="text-theme-muted hover:text-theme-primary transition-colors"
            >
              Blog
            </Link>
            <button className="flex items-center gap-2 text-theme-muted hover:text-theme-primary transition-colors">
              <Globe className="w-4 h-4" />
              FR
              <ChevronDown className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-theme-secondary sticky top-0 z-50 border-b border-theme-subtle">
        <div className="container">
          <nav className="flex items-center justify-between h-16 lg:h-20">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3">
              <div className="w-9 h-9 bg-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">NS</span>
              </div>
              <span className="text-theme-primary font-semibold text-lg hidden sm:block">
                Nyquist-Shannon
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center gap-2">
              {navItems.map((item) => (
                <div
                  key={item.label}
                  className="relative"
                  onMouseEnter={() => setActiveMenu(item.label)}
                  onMouseLeave={() => setActiveMenu(null)}
                >
                  <Link
                    href={item.href}
                    className={cn(
                      "flex items-center gap-1.5 px-4 py-2 text-sm font-medium rounded-md transition-colors",
                      activeMenu === item.label
                        ? "text-theme-primary bg-white/10"
                        : "text-theme-secondary hover:text-theme-primary"
                    )}
                  >
                    {item.label}
                    {item.submenu && (
                      <ChevronDown
                        className={cn(
                          "w-4 h-4 transition-transform duration-200",
                          activeMenu === item.label && "rotate-180"
                        )}
                      />
                    )}
                  </Link>

                  {/* Mega Menu */}
                  {item.submenu && activeMenu === item.label && (
                    <div className="absolute left-1/2 -translate-x-1/2 top-full pt-4">
                      <div className="bg-theme-secondary border border-theme-subtle rounded-xl overflow-hidden shadow-2xl min-w-[500px] accent-line">
                        <div className="p-6">
                          <div className="grid grid-cols-3 gap-8">
                            {item.submenu.map((col) => (
                              <div key={col.title}>
                                <h4 className="text-xs font-semibold text-theme-muted uppercase tracking-wider mb-4">
                                  {col.title}
                                </h4>
                                <ul className="space-y-3">
                                  {col.links.map((link) => (
                                    <li key={link.label}>
                                      <Link
                                        href={link.href}
                                        className="flex items-center gap-2 text-sm text-theme-primary hover:text-accent transition-colors"
                                      >
                                        {link.label}
                                        {"badge" in link && link.badge && (
                                          <span className="text-[10px] font-semibold px-2 py-0.5 bg-accent text-white rounded">
                                            {link.badge}
                                          </span>
                                        )}
                                      </Link>
                                    </li>
                                  ))}
                                </ul>
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* CTA */}
            <Link href="/contact" className="hidden lg:inline-flex btn-primary">
              Diagnostic gratuit
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="lg:hidden p-2 text-theme-primary"
            >
              {mobileOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </nav>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-x-0 top-[112px] bottom-0 bg-theme-primary z-40 overflow-y-auto">
          <div className="container py-6">
            <nav className="space-y-1">
              {navItems.map((item) => (
                <div key={item.label} className="border-b border-theme-subtle">
                  <Link
                    href={item.href}
                    className="block py-4 text-theme-primary font-medium text-lg"
                    onClick={() => setMobileOpen(false)}
                  >
                    {item.label}
                  </Link>
                </div>
              ))}
            </nav>
            <div className="mt-8">
              <Link
                href="/contact"
                className="flex items-center justify-center gap-2 w-full btn-primary py-4"
                onClick={() => setMobileOpen(false)}
              >
                Diagnostic gratuit
                <ArrowRight className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

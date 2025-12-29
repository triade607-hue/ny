"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  X,
  ArrowRight,
  Phone,
  FileText,
  Globe,
  ChevronDown,
  Menu,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Container } from "@/components/shared/Container";
import { Logo } from "@/components/shared/Logo";
import { Button } from "@/components/shared/Button";
import { MegaMenu } from "@/components/layout/MegaMenu";
import {
  announcement,
  topHeaderLinks,
  languages,
  mainNavigation,
  mainCTA,
} from "@/data/navigation";
import { mobileMenuVariants } from "@/lib/animations";

export function Header() {
  const [showAnnouncement, setShowAnnouncement] = useState(true);
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [mobileSubmenu, setMobileSubmenu] = useState<string | null>(null);
  const [currentLang, setCurrentLang] = useState(languages[0]);
  const [showLangDropdown, setShowLangDropdown] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth >= 1024) {
        setIsMobileOpen(false);
        setMobileSubmenu(null);
      }
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  // Calcul position du TopHeader
  const topHeaderPosition = showAnnouncement ? "top-10" : "top-0";

  // Calcul position du Nav
  const getNavPosition = () => {
    if (isScrolled) return "top-0";
    if (showAnnouncement) return "top-20"; // 40px announcement + 40px topheader
    return "top-10"; // 40px topheader
  };

  return (
    <>
      {/* 1. Announcement Bar - Fond noir, fixé tout en haut */}
      <AnimatePresence>
        {showAnnouncement && !isScrolled && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 40 }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed top-0 left-0 right-0 z-[60] bg-black border-b border-white/10"
          >
            <Container>
              <div className="relative flex h-10 items-center justify-center">
                <div className="flex items-center gap-3 text-sm">
                  <span className="text-white/90">{announcement.text}</span>
                  <Link
                    href={announcement.cta.href}
                    className="inline-flex items-center gap-1 font-medium text-white hover:underline"
                  >
                    {announcement.cta.text}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                <button
                  onClick={() => setShowAnnouncement(false)}
                  className="absolute right-0 p-1 text-white/50 hover:text-white"
                  aria-label="Fermer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 2. Top Header - Séparé, z-index propre pour le dropdown */}
      <AnimatePresence>
        {!isScrolled && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className={cn("fixed left-0 right-0 z-[55]", topHeaderPosition)}
          >
            <Container>
              <div className="flex h-10 items-center justify-end gap-1">
                <Link
                  href={topHeaderLinks.contact.href}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-white/70 hover:text-white transition-colors"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">
                    {topHeaderLinks.contact.label}
                  </span>
                </Link>

                <div className="h-4 w-px bg-white/20" />

                <Link
                  href={topHeaderLinks.blog.href}
                  className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-white/70 hover:text-white transition-colors"
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span className="hidden sm:inline">
                    {topHeaderLinks.blog.label}
                  </span>
                </Link>

                <div className="h-4 w-px bg-white/20" />

                <div className="relative">
                  <button
                    onClick={() => setShowLangDropdown(!showLangDropdown)}
                    className="flex items-center gap-1.5 px-3 py-1.5 text-xs text-white/70 hover:text-white transition-colors"
                  >
                    <Globe className="h-3.5 w-3.5" />
                    <span>{currentLang.label}</span>
                    <ChevronDown
                      className={cn(
                        "h-3 w-3 transition-transform",
                        showLangDropdown && "rotate-180"
                      )}
                    />
                  </button>

                  <AnimatePresence>
                    {showLangDropdown && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        className="absolute right-0 top-full mt-1 min-w-28 overflow-hidden rounded-md border border-white/10 bg-black shadow-xl"
                      >
                        {languages.map((lang) => (
                          <button
                            key={lang.code}
                            onClick={() => {
                              setCurrentLang(lang);
                              setShowLangDropdown(false);
                            }}
                            className={cn(
                              "block w-full px-3 py-2 text-left text-xs transition-colors",
                              currentLang.code === lang.code
                                ? "bg-ns-blue/20 text-white"
                                : "text-white/70 hover:bg-white/5 hover:text-white"
                            )}
                          >
                            <span className="font-medium">{lang.label}</span>
                            <span className="ml-2 text-white/50">
                              {lang.name}
                            </span>
                          </button>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>

      {/* 3. Navigation principale */}
      <header
        className={cn(
          "fixed left-0 right-0 z-50 transition-all duration-300",
          getNavPosition(),
          isScrolled ? "bg-black" : "bg-transparent"
        )}
        style={isScrolled ? { backgroundColor: "#000000" } : undefined}
      >
        <div
          className={cn(
            "transition-colors duration-300",
            isScrolled
              ? "border-b border-white/10"
              : "border-b border-transparent"
          )}
        >
          <Container>
            <nav className="flex h-20 items-center justify-between">
              <Logo />

              {/* Desktop Nav */}
              <div className="hidden items-center gap-1 lg:flex">
                {mainNavigation.map((item) => (
                  <div
                    key={item.label}
                    className="relative"
                    onMouseEnter={() =>
                      item.megaMenu && setActiveMenu(item.label)
                    }
                    onMouseLeave={() => setActiveMenu(null)}
                  >
                    <Link
                      href={item.href}
                      className={cn(
                        "relative flex items-center gap-1 px-4 py-2 text-sm font-medium transition-colors",
                        activeMenu === item.label
                          ? "text-white"
                          : "text-white/70 hover:text-white"
                      )}
                    >
                      {item.label}
                      {item.megaMenu && (
                        <ChevronDown
                          className={cn(
                            "h-4 w-4 transition-transform",
                            activeMenu === item.label && "rotate-180"
                          )}
                        />
                      )}
                      <span
                        className={cn(
                          "absolute bottom-0 left-4 right-4 h-0.5 origin-left bg-ns-blue transition-transform",
                          activeMenu === item.label
                            ? "scale-x-100"
                            : "scale-x-0"
                        )}
                      />
                    </Link>
                  </div>
                ))}
              </div>

              {/* CTA */}
              <div className="hidden lg:block">
                <Button
                  href={mainCTA.href}
                  icon={<ArrowRight className="h-4 w-4" />}
                >
                  {mainCTA.text}
                </Button>
              </div>

              {/* Mobile Toggle */}
              <button
                onClick={() => setIsMobileOpen(!isMobileOpen)}
                className="p-2 text-white lg:hidden"
              >
                {isMobileOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </nav>
          </Container>

          {/* Mega Menus */}
          <AnimatePresence>
            {mainNavigation.map(
              (item) =>
                item.megaMenu &&
                activeMenu === item.label && (
                  <div
                    key={item.label}
                    onMouseEnter={() => setActiveMenu(item.label)}
                    onMouseLeave={() => setActiveMenu(null)}
                  >
                    <MegaMenu menu={item.megaMenu} />
                  </div>
                )
            )}
          </AnimatePresence>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMobileOpen && (
              <motion.div
                variants={mobileMenuVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="overflow-hidden border-t border-white/10 bg-black lg:hidden"
              >
                <Container className="py-4">
                  <div className="space-y-1">
                    {mainNavigation.map((item) => (
                      <div key={item.label}>
                        {item.megaMenu ? (
                          <>
                            <button
                              onClick={() =>
                                setMobileSubmenu(
                                  mobileSubmenu === item.label
                                    ? null
                                    : item.label
                                )
                              }
                              className="flex w-full items-center justify-between py-3 text-base text-white/80 hover:text-white"
                            >
                              {item.label}
                              <ChevronDown
                                className={cn(
                                  "h-5 w-5 transition-transform",
                                  mobileSubmenu === item.label && "rotate-180"
                                )}
                              />
                            </button>
                            <AnimatePresence>
                              {mobileSubmenu === item.label && (
                                <motion.div
                                  initial={{ height: 0, opacity: 0 }}
                                  animate={{ height: "auto", opacity: 1 }}
                                  exit={{ height: 0, opacity: 0 }}
                                  className="overflow-hidden"
                                >
                                  <div className="space-y-4 pb-4 pl-4">
                                    {item.megaMenu.columns.map((col) => (
                                      <div key={col.title}>
                                        <Link
                                          href={col.href}
                                          onClick={() => setIsMobileOpen(false)}
                                          className="text-sm font-medium text-ns-blue"
                                        >
                                          {col.title}
                                        </Link>
                                        <ul className="mt-2 space-y-2">
                                          {col.items.map((sub) => (
                                            <li key={sub.label}>
                                              <Link
                                                href={sub.href}
                                                onClick={() =>
                                                  setIsMobileOpen(false)
                                                }
                                                className="text-sm text-white/60 hover:text-white"
                                              >
                                                {sub.label}
                                              </Link>
                                            </li>
                                          ))}
                                        </ul>
                                      </div>
                                    ))}
                                  </div>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </>
                        ) : (
                          <Link
                            href={item.href}
                            onClick={() => setIsMobileOpen(false)}
                            className="block py-3 text-base text-white/80 hover:text-white"
                          >
                            {item.label}
                          </Link>
                        )}
                      </div>
                    ))}
                    <div className="pt-4">
                      <Button
                        href={mainCTA.href}
                        fullWidth
                        icon={<ArrowRight className="h-4 w-4" />}
                      >
                        {mainCTA.text}
                      </Button>
                    </div>
                  </div>
                </Container>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>
    </>
  );
}

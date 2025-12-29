"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Phone, FileText, Globe, ChevronDown } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { topHeaderLinks, languages } from "@/data/navigation";

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * TOP HEADER
 * Utility bar with contact, blog, language
 * ═══════════════════════════════════════════════════════════════════════════
 */

interface TopHeaderProps {
  className?: string;
}

export function TopHeader({ className }: TopHeaderProps) {
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [currentLang, setCurrentLang] = useState(languages[0]);

  return (
    <div className={cn("w-full border-b border-white/5", className)}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-end py-2 gap-1 sm:gap-2">
          {/* Contact */}
          <Link
            href={topHeaderLinks.contact.href}
            className="flex items-center gap-1.5 px-3 py-1.5 text-white/70 hover:text-white transition-colors duration-300"
          >
            <Phone className="w-4 h-4" />
            <span className="hidden sm:inline text-xs font-medium">
              {topHeaderLinks.contact.label}
            </span>
          </Link>

          {/* Separator */}
          <div className="w-px h-4 bg-white/10" />

          {/* Blog */}
          <Link
            href={topHeaderLinks.blog.href}
            className="flex items-center gap-1.5 px-3 py-1.5 text-white/70 hover:text-white transition-colors duration-300"
          >
            <FileText className="w-4 h-4" />
            <span className="hidden sm:inline text-xs font-medium">
              {topHeaderLinks.blog.label}
            </span>
          </Link>

          {/* Separator */}
          <div className="w-px h-4 bg-white/10" />

          {/* Language Switcher */}
          <div className="relative">
            <motion.button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 text-white/70 hover:text-white transition-colors duration-300"
              whileTap={{ scale: 0.95 }}
            >
              <Globe className="w-4 h-4" />
              <span className="text-xs font-medium">{currentLang.label}</span>
              <ChevronDown
                className={cn(
                  "w-3 h-3 transition-transform duration-300",
                  isLangOpen && "rotate-180"
                )}
              />
            </motion.button>

            {/* Language Dropdown */}
            <AnimatePresence>
              {isLangOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -5, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -5, scale: 0.95 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-1 bg-ns-black border border-white/10 rounded-lg shadow-xl overflow-hidden z-50"
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setCurrentLang(lang);
                        setIsLangOpen(false);
                      }}
                      className={cn(
                        "w-full px-4 py-2 text-left text-xs font-medium transition-colors duration-200",
                        currentLang.code === lang.code
                          ? "bg-ns-blue/20 text-white"
                          : "text-white/70 hover:bg-white/5 hover:text-white"
                      )}
                    >
                      <span className="font-semibold">{lang.label}</span>
                      <span className="ml-2 text-white/50">{lang.name}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TopHeader;

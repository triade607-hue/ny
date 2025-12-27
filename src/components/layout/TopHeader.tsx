"use client";

import Link from "next/link";
import { Search, Shield, Phone, Rss, Globe, ChevronDown } from "lucide-react";
import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface TopHeaderProps {
  className?: string;
}

const languages = [
  { code: "fr", name: "Français", flag: "🇫🇷" },
  { code: "en", name: "English", flag: "🇬🇧" },
];

export function TopHeader({ className }: TopHeaderProps) {
  const [currentLang, setCurrentLang] = useState(languages[0]);
  const [isLangOpen, setIsLangOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const langRef = useRef<HTMLDivElement>(null);

  // Close dropdown on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(event.target as Node)) {
        setIsLangOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div
      className={cn(
        "bg-black-950 border-b border-white/5 text-gray-400 text-sm",
        className
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-end h-10 gap-1">
          {/* Search Button */}
          <button
            onClick={() => setIsSearchOpen(!isSearchOpen)}
            className="p-2 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            aria-label="Rechercher"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Divider */}
          <div className="w-px h-4 bg-white/10 mx-1" />

          {/* Emergency Link */}
          <Link
            href="/contact#urgence"
            className="flex items-center gap-2 px-3 py-1.5 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
          >
            <Shield className="w-4 h-4 text-red-500" />
            <span className="hidden sm:inline">
              Besoin d&apos;aide urgente?
            </span>
          </Link>

          {/* Divider */}
          <div className="w-px h-4 bg-white/10 mx-1" />

          {/* Contact Link */}
          <Link
            href="/contact"
            className="flex items-center gap-2 px-3 py-1.5 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
          >
            <Phone className="w-4 h-4" />
            <span className="hidden sm:inline">Contact</span>
          </Link>

          {/* Divider */}
          <div className="w-px h-4 bg-white/10 mx-1" />

          {/* Blog Link */}
          <Link
            href="/ressources/blog"
            className="flex items-center gap-2 px-3 py-1.5 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
          >
            <Rss className="w-4 h-4" />
            <span className="hidden sm:inline">Blog</span>
          </Link>

          {/* Divider */}
          <div className="w-px h-4 bg-white/10 mx-1" />

          {/* Language Selector */}
          <div ref={langRef} className="relative">
            <button
              onClick={() => setIsLangOpen(!isLangOpen)}
              className="flex items-center gap-2 px-3 py-1.5 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
            >
              <Globe className="w-4 h-4" />
              <span>{currentLang.code.toUpperCase()}</span>
              <ChevronDown
                className={cn(
                  "w-3 h-3 transition-transform",
                  isLangOpen && "rotate-180"
                )}
              />
            </button>

            <AnimatePresence>
              {isLangOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 5 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 top-full mt-1 w-40 py-1 bg-black-900 border border-white/10 rounded-lg shadow-xl z-50"
                >
                  {languages.map((lang) => (
                    <button
                      key={lang.code}
                      onClick={() => {
                        setCurrentLang(lang);
                        setIsLangOpen(false);
                      }}
                      className={cn(
                        "flex items-center gap-3 w-full px-4 py-2 text-left hover:bg-white/5 transition-colors",
                        currentLang.code === lang.code
                          ? "text-white"
                          : "text-gray-400"
                      )}
                    >
                      <span>{lang.flag}</span>
                      <span>{lang.name}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Search Overlay */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-t border-white/5"
          >
            <div className="container mx-auto px-4 py-4">
              <div className="relative max-w-2xl mx-auto">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
                <input
                  type="text"
                  placeholder="Rechercher..."
                  autoFocus
                  className="w-full pl-12 pr-4 py-3 bg-black-900 border border-white/10 rounded-lg text-white placeholder:text-gray-500 focus:outline-none focus:border-red-500 transition-colors"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

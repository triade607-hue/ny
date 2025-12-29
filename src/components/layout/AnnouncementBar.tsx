"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ArrowRight, Lock } from "lucide-react";
import { cn } from "@/lib/utils";
import { announcement } from "@/data/navigation";

/**
 * ═══════════════════════════════════════════════════════════════════════════
 * ANNOUNCEMENT BAR
 * Top banner with promotional message
 * ═══════════════════════════════════════════════════════════════════════════
 */

interface AnnouncementBarProps {
  className?: string;
}

export function AnnouncementBar({ className }: AnnouncementBarProps) {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: "auto", opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className={cn("relative w-full bg-ns-black overflow-hidden", className)}
      >
        {/* Subtle animated background pattern */}
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PHBhdGggZD0iTSAwIDEwIEwgNDAgMTAgTSAxMCAwIEwgMTAgNDAgTSAwIDIwIEwgNDAgMjAgTSAyMCAwIEwgMjAgNDAgTSAwIDMwIEwgNDAgMzAgTSAzMCAwIEwgMzAgNDAiIGZpbGw9Im5vbmUiIHN0cm9rZT0icmdiYSgyNTUsMjU1LDI1NSwwLjAzKSIgc3Ryb2tlLXdpZHRoPSIxIi8+PC9wYXR0ZXJuPjwvZGVmcz48cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI2dyaWQpIi8+PC9zdmc+')] opacity-50" />

        <div className="relative max-w-[1400px] mx-auto px-6 lg:px-8">
          <div className="flex items-center justify-center py-2.5 sm:py-3">
            {/* Content */}
            <div className="flex items-center gap-2 sm:gap-4 text-center">
              <Lock className="hidden sm:block w-4 h-4 text-white/80" />

              <span className="text-white text-xs sm:text-sm font-medium">
                {announcement.text}
              </span>

              <motion.a
                href={announcement.cta.href}
                className="inline-flex items-center gap-1.5 text-white font-semibold text-xs sm:text-sm group"
                whileHover={{ x: 3 }}
                transition={{ duration: 0.2 }}
              >
                <span className="border-b border-white/40 group-hover:border-white transition-colors duration-300">
                  {announcement.cta.text}
                </span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
              </motion.a>
            </div>

            {/* Close button */}
            <motion.button
              onClick={() => setIsVisible(false)}
              className="absolute right-4 sm:right-6 p-1 text-white/60 hover:text-white transition-colors duration-300"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              aria-label="Fermer l'annonce"
            >
              <X className="w-4 h-4" />
            </motion.button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export default AnnouncementBar;

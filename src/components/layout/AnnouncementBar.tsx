'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronRight } from 'lucide-react';
import { announcementBar } from '@/data/navigation';
import { cn } from '@/lib/utils';

interface AnnouncementBarProps {
  className?: string;
}

export function AnnouncementBar({ className }: AnnouncementBarProps) {
  const [isVisible, setIsVisible] = useState(announcementBar.isActive);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ height: 0, opacity: 0 }}
        animate={{ height: 'auto', opacity: 1 }}
        exit={{ height: 0, opacity: 0 }}
        transition={{ duration: 0.3 }}
        className={cn(
          'relative bg-gradient-to-r from-red-600 via-red-500 to-red-600 text-white text-sm',
          className
        )}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-center py-2.5 gap-2">
            {/* Announcement text */}
            <p className="text-center">
              <span className="font-medium">{announcementBar.text}</span>
            </p>

            {/* CTA Link */}
            <Link
              href={announcementBar.link}
              className="inline-flex items-center gap-1 font-semibold hover:underline underline-offset-2 group"
            >
              {announcementBar.linkText}
              <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>

            {/* Close button */}
            <button
              onClick={() => setIsVisible(false)}
              className="absolute right-4 top-1/2 -translate-y-1/2 p-1 hover:bg-white/10 rounded transition-colors"
              aria-label="Fermer l'annonce"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
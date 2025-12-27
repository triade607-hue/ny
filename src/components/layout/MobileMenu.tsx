"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronDown, Phone, Mail, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";
import { mainNavigation, contactInfo } from "@/data/navigation";
import { mobileMenuVariants, mobileMenuItemVariants } from "@/lib/animations";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export function MobileMenu({ isOpen, onClose }: MobileMenuProps) {
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleExpanded = (name: string) => {
    setExpandedItems((prev) =>
      prev.includes(name)
        ? prev.filter((item) => item !== name)
        : [...prev, name]
    );
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 lg:hidden"
            onClick={onClose}
          />

          {/* Menu Panel */}
          <motion.div
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed top-0 right-0 bottom-0 w-full max-w-sm bg-black-950 border-l border-white/10 z-50 lg:hidden overflow-y-auto"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-white/10">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-red-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">NS</span>
                </div>
                <span className="text-white font-semibold">Menu</span>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                aria-label="Fermer le menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Navigation */}
            <nav className="p-4">
              <ul className="space-y-1">
                {mainNavigation.map((item) => (
                  <motion.li key={item.name} variants={mobileMenuItemVariants}>
                    {item.megaMenu ? (
                      // Accordion Item
                      <div>
                        <button
                          onClick={() => toggleExpanded(item.name)}
                          className="flex items-center justify-between w-full px-4 py-3 text-left text-white font-medium hover:bg-white/5 rounded-lg transition-colors"
                        >
                          {item.name}
                          <ChevronDown
                            className={cn(
                              "w-5 h-5 text-gray-400 transition-transform duration-200",
                              expandedItems.includes(item.name) && "rotate-180"
                            )}
                          />
                        </button>

                        <AnimatePresence>
                          {expandedItems.includes(item.name) && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="overflow-hidden"
                            >
                              <div className="pl-4 py-2 space-y-1">
                                {item.megaMenu.columns.map((column, colIdx) => (
                                  <div key={colIdx} className="mb-4">
                                    <span
                                      className={cn(
                                        "block px-4 py-1 text-xs font-semibold uppercase tracking-wider",
                                        column.titleColor || "text-gray-500"
                                      )}
                                    >
                                      {column.title}
                                    </span>
                                    <ul className="mt-1">
                                      {column.items.map((subItem, subIdx) => (
                                        <li key={subIdx}>
                                          <Link
                                            href={subItem.href}
                                            onClick={onClose}
                                            className="flex items-center gap-2 px-4 py-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                                          >
                                            <span>{subItem.name}</span>
                                            {subItem.isNew && (
                                              <span className="px-1.5 py-0.5 text-[10px] font-bold uppercase bg-red-600 text-white rounded">
                                                New
                                              </span>
                                            )}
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
                      </div>
                    ) : (
                      // Simple Link
                      <Link
                        href={item.href}
                        onClick={onClose}
                        className="block px-4 py-3 text-white font-medium hover:bg-white/5 rounded-lg transition-colors"
                      >
                        {item.name}
                      </Link>
                    )}
                  </motion.li>
                ))}
              </ul>
            </nav>

            {/* CTA Button */}
            <div className="p-4 border-t border-white/10">
              <Link
                href="/contact"
                onClick={onClose}
                className="flex items-center justify-center gap-2 w-full px-6 py-3 bg-red-600 hover:bg-red-500 text-white font-medium rounded-lg transition-colors"
              >
                Diagnostic gratuit
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            {/* Contact Info */}
            <div className="p-4 border-t border-white/10 space-y-3">
              <a
                href={`tel:${contactInfo.benin.phone.replace(/\s/g, "")}`}
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
              >
                <Phone className="w-5 h-5" />
                <span>{contactInfo.benin.phone}</span>
              </a>
              <a
                href={`mailto:${contactInfo.email}`}
                className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors"
              >
                <Mail className="w-5 h-5" />
                <span>{contactInfo.email}</span>
              </a>
            </div>

            {/* Language Switcher */}
            <div className="p-4 border-t border-white/10">
              <div className="flex items-center gap-4">
                <span className="text-gray-500 text-sm">Langue:</span>
                <div className="flex gap-2">
                  <button className="px-3 py-1.5 text-white bg-white/10 rounded-lg text-sm font-medium">
                    FR
                  </button>
                  <button className="px-3 py-1.5 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg text-sm font-medium transition-colors">
                    EN
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

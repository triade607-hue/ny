"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/shared/Button";
import { megaMenuVariants } from "@/lib/animations";
import type { MegaMenuData } from "@/data/navigation";

interface MegaMenuProps {
  menu: MegaMenuData;
}

export function MegaMenu({ menu }: MegaMenuProps) {
  return (
    <motion.div
      variants={megaMenuVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="absolute inset-x-0 top-full border-t border-white/10 bg-black"
    >
      <Container className="py-8">
        <div className="grid grid-cols-3 gap-12">
          {menu.columns.map((column) => (
            <div key={column.title}>
              <Link href={column.href} className="group mb-4 inline-block">
                <span className="text-sm font-semibold uppercase tracking-wider text-gradient-ns">
                  {column.title}
                </span>
                <span className="mt-1 block h-0.5 w-full origin-left scale-x-0 bg-ns-blue transition-transform duration-200 group-hover:scale-x-100" />
              </Link>

              <ul className="space-y-3">
                {column.items.map((item) => (
                  <li key={item.label}>
                    <Link href={item.href} className="group block">
                      <span className="text-sm font-medium text-white transition-colors group-hover:text-ns-blue">
                        {item.label}
                      </span>
                      {item.description && (
                        <p className="mt-0.5 text-xs text-white/50 transition-colors group-hover:text-white/70">
                          {item.description}
                        </p>
                      )}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>

      {menu.cta && (
        <div className="border-t border-white/5 bg-white/[0.02]">
          <Container className="py-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-white/70">{menu.cta.text}</span>
              <Button
                href={menu.cta.href}
                size="sm"
                icon={<ArrowRight className="h-4 w-4" />}
              >
                {menu.cta.buttonText}
              </Button>
            </div>
          </Container>
        </div>
      )}
    </motion.div>
  );
}

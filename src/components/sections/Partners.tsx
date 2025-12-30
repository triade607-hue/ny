/* eslint-disable react/no-unescaped-entities */
"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Container } from "@/components/shared/Container";
import { staggerItem } from "@/lib/animations";

// Placeholder logos - À remplacer par les vrais logos
const partners = [
  { name: "BCEAO", logo: "/images/partners/bceao.svg" },
  { name: "UEMOA", logo: "/images/partners/uemoa.svg" },
  { name: "OHADA", logo: "/images/partners/ohada.svg" },
  { name: "Ecobank", logo: "/images/partners/ecobank.svg" },
  { name: "Orange", logo: "/images/partners/orange.svg" },
  { name: "MTN", logo: "/images/partners/mtn.svg" },
  { name: "Moov", logo: "/images/partners/moov.svg" },
  { name: "SONEB", logo: "/images/partners/soneb.svg" },
];

export function Partners() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-16 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-black" />

      <Container className="relative z-10">
        {/* Title */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12"
        >
          <p className="text-sm uppercase tracking-widest text-white/50">
            Ils nous font <span className="text-ns-blue">confiance</span>
          </p>
        </motion.div>
      </Container>

      {/* Infinite scroll container */}
      <div className="relative">
        {/* Gradient masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-black to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-black to-transparent z-10 pointer-events-none" />

        {/* Scrolling logos */}
        <motion.div
          className="flex gap-16 items-center"
          animate={{
            x: [0, -1920],
          }}
          transition={{
            x: {
              repeat: Infinity,
              repeatType: "loop",
              duration: 30,
              ease: "linear",
            },
          }}
        >
          {/* Double the logos for seamless loop */}
          {[...partners, ...partners, ...partners].map((partner, index) => (
            <div
              key={`${partner.name}-${index}`}
              className="flex-shrink-0 h-12 w-32 flex items-center justify-center"
            >
              {/* Placeholder - Replace with actual logos */}
              <div className="px-4 py-2 rounded border border-white/10 bg-white/5">
                <span className="text-sm text-white/40 whitespace-nowrap">
                  {partner.name}
                </span>
              </div>
            </div>
          ))}
        </motion.div>
      </div>

      <Container className="relative z-10 mt-12">
        {/* Stats line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <p className="text-white/40">
            Plus de{" "}
            <span className="text-white font-semibold">50 organisations</span>{" "}
            accompagnées dans{" "}
            <span className="text-white font-semibold">11 pays</span> de
            l'espace OHADA
          </p>
        </motion.div>
      </Container>
    </section>
  );
}

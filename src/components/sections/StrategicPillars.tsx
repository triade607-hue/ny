/* eslint-disable react/no-unescaped-entities */
"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Container } from "@/components/shared/Container";
import { staggerContainer, staggerItem } from "@/lib/animations";

interface Pillar {
  badge: string;
  value: string;
  label: string;
  description: string;
}

const pillars: Pillar[] = [
  {
    badge: "Gouvernance",
    value: "90%",
    label: "Risques maîtrisés",
    description:
      "Mettez en place une gouvernance solide pour piloter vos risques cyber avec une vision stratégique et opérationnelle.",
  },
  {
    badge: "Conformité",
    value: "100%",
    label: "Conformité réglementaire",
    description:
      "Assurez votre conformité RGPD, OHADA et aux normes sectorielles avec nos experts certifiés.",
  },
  {
    badge: "Résilience",
    value: "24/7",
    label: "Protection continue",
    description:
      "Renforcez votre résilience avec des solutions de détection, réponse et récupération adaptées à votre contexte.",
  },
];

export function StrategicPillars() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-black" />

      <Container className="relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16 space-y-4"
        >
          <motion.span
            variants={staggerItem}
            className="inline-block text-sm uppercase tracking-widest text-ns-blue"
          >
            Notre approche
          </motion.span>

          <motion.h2
            variants={staggerItem}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold"
          >
            <span className="text-white">La première approche </span>
            <span className="text-gradient-ns">GRC intégrée</span>
            <br />
            <span className="text-white">pour l'Afrique</span>
          </motion.h2>

          <motion.p
            variants={staggerItem}
            className="text-lg text-white/60 max-w-2xl mx-auto"
          >
            Des bénéfices concrets qui{" "}
            <span className="text-ns-blue">éliminent les risques</span> cyber
          </motion.p>
        </motion.div>

        {/* Pillars Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid gap-6 md:grid-cols-3"
        >
          {pillars.map((pillar, index) => (
            <motion.div
              key={pillar.badge}
              variants={staggerItem}
              className="group relative p-8 rounded-2xl border border-white/10 bg-gradient-to-b from-white/[0.05] to-transparent hover:border-ns-blue/30 transition-all duration-300"
            >
              {/* Badge */}
              <div className="inline-flex items-center px-4 py-1.5 rounded-full border border-white/20 bg-white/5 mb-6">
                <span className="text-xs uppercase tracking-wider text-white/70">
                  {pillar.badge}
                </span>
              </div>

              {/* Value */}
              <div className="mb-2">
                <span className="text-5xl lg:text-6xl font-bold text-gradient-ns">
                  {pillar.value}
                </span>
              </div>

              {/* Label */}
              <h3 className="text-xl font-semibold text-white mb-4">
                {pillar.label}
              </h3>

              {/* Description */}
              <p className="text-white/50 leading-relaxed">
                {pillar.description}
              </p>

              {/* Bottom gradient line */}
              <div className="absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-ns-blue to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

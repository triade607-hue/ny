/* eslint-disable react/no-unescaped-entities */
"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { ArrowRight, Users, Award, Globe } from "lucide-react";
import Link from "next/link";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/shared/Button";
import { staggerContainer, staggerItem } from "@/lib/animations";

const features = [
  {
    icon: Users,
    title: "Expertise locale",
    description:
      "Une équipe d'experts certifiés avec une connaissance approfondie des réglementations africaines et internationales.",
    href: "/pourquoi-ns#expertise",
  },
  {
    icon: Award,
    title: "Approche sur mesure",
    description:
      "Des solutions adaptées à votre contexte, votre secteur et vos enjeux spécifiques. Pas de solution générique.",
    href: "/pourquoi-ns#approche",
  },
  {
    icon: Globe,
    title: "Couverture régionale",
    description:
      "Présents au Bénin, en France et aux USA, nous accompagnons les organisations dans tout l'espace OHADA.",
    href: "/pourquoi-ns#presence",
  },
];

export function OurDifference() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a1628] to-black" />

      {/* Decorative border */}
      <div className="absolute inset-8 border border-white/5 rounded-3xl pointer-events-none" />

      {/* Background text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <span className="text-[20vw] font-bold text-white/[0.02] select-none">
          N-S
        </span>
      </div>

      <Container className="relative z-10">
        {/* Header */}
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="text-center mb-16 space-y-4"
        >
          <motion.h2
            variants={staggerItem}
            className="text-3xl sm:text-4xl lg:text-5xl font-bold"
          >
            <span className="text-white">La différence </span>
            <br className="sm:hidden" />
            <span className="text-gradient-ns">Nyquist-Shannon</span>
          </motion.h2>

          <motion.p
            variants={staggerItem}
            className="text-lg text-white/60 max-w-2xl mx-auto"
          >
            Nyquist-Shannon élimine vos{" "}
            <span className="text-ns-blue">risques cyber</span> en rendant la
            sécurité opérationnelle
          </motion.p>

          <motion.p
            variants={staggerItem}
            className="text-white/50 max-w-3xl mx-auto"
          >
            Notre combinaison unique d'expertise en gouvernance, conformité et
            technologies de confiance offre une couverture de bout en bout pour
            atteindre vos objectifs de sécurité à grande échelle.
          </motion.p>

          <motion.div variants={staggerItem} className="pt-4">
            <Button
              href="/pourquoi-ns"
              icon={<ArrowRight className="h-4 w-4" />}
            >
              Comment ça marche
            </Button>
          </motion.div>
        </motion.div>

        {/* Features Grid */}
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid gap-8 md:grid-cols-3"
        >
          {features.map((feature) => (
            <motion.div key={feature.title} variants={staggerItem}>
              <Link
                href={feature.href}
                className="group block p-8 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-ns-blue/30 hover:bg-white/[0.05] transition-all duration-300 h-full"
              >
                {/* Icon */}
                <div className="mb-6 inline-flex items-center justify-center w-16 h-16 rounded-2xl border border-ns-blue/30 bg-ns-blue/10 text-ns-blue group-hover:bg-ns-blue/20 transition-colors">
                  <feature.icon className="w-8 h-8" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-semibold text-white mb-3 group-hover:text-ns-blue transition-colors">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="text-white/50 leading-relaxed mb-6">
                  {feature.description}
                </p>

                {/* Link */}
                <div className="flex items-center text-white/60 group-hover:text-ns-blue transition-colors">
                  <span className="text-sm font-medium mr-2">
                    En savoir plus
                  </span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import {
  ArrowRight,
  Shield,
  FileCheck,
  Fingerprint,
  Cloud,
} from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/shared/Button";
import { staggerContainer, staggerItem } from "@/lib/animations";

const pillars = [
  {
    icon: Shield,
    title: "Gouvernance & GRC",
    description: "Pilotage des risques",
  },
  {
    icon: Fingerprint,
    title: "Identité numérique",
    description: "Systèmes souverains",
  },
  {
    icon: FileCheck,
    title: "Signature électronique",
    description: "Services de confiance",
  },
  {
    icon: Cloud,
    title: "Cloud souverain",
    description: "Hébergement sécurisé",
  },
];

export function ValueProposition() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-black via-[#0a0a1a] to-black" />

      {/* Decorative lines */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] opacity-20">
        <div className="absolute inset-0 border border-ns-blue/20 rounded-full" />
        <div className="absolute inset-8 border border-ns-blue/15 rounded-full" />
        <div className="absolute inset-16 border border-ns-blue/10 rounded-full" />
      </div>

      <Container className="relative z-10">
        <div className="grid gap-16 lg:grid-cols-2 items-center">
          {/* Left - Text content */}
          <motion.div
            ref={ref}
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-6"
          >
            <motion.h2
              variants={staggerItem}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight"
            >
              <span className="text-white">Réduire le </span>
              <span className="text-gradient-ns">risque cyber</span>
              <br />
              <span className="text-white">à zéro.</span>
            </motion.h2>

            <motion.p
              variants={staggerItem}
              className="text-lg text-white/60 leading-relaxed max-w-lg"
            >
              Nous accompagnons les organisations de toutes tailles à renforcer
              leur posture de sécurité et leur résilience à long terme. En
              combinant gouvernance, conformité et technologies de confiance,
              nous vous aidons à éliminer les risques cyber.
            </motion.p>

            <motion.div variants={staggerItem}>
              <Button
                href="/services"
                icon={<ArrowRight className="h-4 w-4" />}
              >
                Découvrir nos services
              </Button>
            </motion.div>

            {/* Vertical text */}
            <motion.div variants={staggerItem} className="hidden lg:block pt-8">
              <span className="text-xs uppercase tracking-[0.3em] text-white/30 writing-vertical">
                Confiance numérique
              </span>
            </motion.div>
          </motion.div>

          {/* Right - Pillars */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="grid grid-cols-2 gap-4"
          >
            {pillars.map((pillar, index) => (
              <motion.div
                key={pillar.title}
                variants={staggerItem}
                className="group relative p-6 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm hover:border-ns-blue/50 hover:bg-white/[0.05] transition-all duration-300"
              >
                {/* Icon */}
                <div className="mb-4 inline-flex items-center justify-center w-12 h-12 rounded-xl bg-ns-blue/10 text-ns-blue group-hover:bg-ns-blue/20 transition-colors">
                  <pillar.icon className="w-6 h-6" />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-white mb-1">
                  {pillar.title}
                </h3>

                {/* Description */}
                <p className="text-sm text-white/50">{pillar.description}</p>

                {/* Hover indicator */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-ns-blue to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

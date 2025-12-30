/* eslint-disable react/no-unescaped-entities */

"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Container } from "@/components/shared/Container";
import { staggerContainer, staggerItem } from "@/lib/animations";

interface StatBar {
  value: number;
  label: string;
  description: string;
}

const stats: StatBar[] = [
  {
    value: 95,
    label: "95%",
    description: "des incidents cyber sont liés à une erreur humaine",
  },
  {
    value: 68,
    label: "68%",
    description:
      "des entreprises africaines n'ont pas de politique de sécurité",
  },
  {
    value: 43,
    label: "43%",
    description: "seulement forment leurs employés à la cybersécurité",
  },
];

function AnimatedBar({ value, delay }: { value: number; delay: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <div
      ref={ref}
      className="h-10 w-full rounded-full bg-white/10 overflow-hidden"
    >
      <motion.div
        className="h-full rounded-full bg-gradient-to-r from-ns-blue to-cyan-400 flex items-center justify-end pr-4"
        initial={{ width: 0 }}
        animate={isInView ? { width: `${value}%` } : { width: 0 }}
        transition={{ duration: 1, delay, ease: [0.4, 0, 0.2, 1] }}
      >
        <span className="text-sm font-bold text-white">{value}%</span>
      </motion.div>
    </div>
  );
}

export function ProblemStats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-black via-[#0a1628] to-black" />

      <Container className="relative z-10">
        <div className="grid gap-16 lg:grid-cols-2 lg:gap-20 items-center">
          {/* Left - Big stat + Text */}
          <motion.div
            ref={ref}
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-8"
          >
            {/* Big number */}
            <motion.div variants={staggerItem} className="space-y-2">
              <motion.span
                className="block text-6xl sm:text-7xl lg:text-8xl font-bold text-gradient-ns"
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                $10.5T
              </motion.span>
              <p className="text-sm uppercase tracking-widest text-white/50">
                Coût mondial de la{" "}
                <span className="text-ns-blue">cybercriminalité</span> en 2025
              </p>
            </motion.div>

            {/* Title */}
            <motion.h2
              variants={staggerItem}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight"
            >
              <span className="text-white">La cybersécurité a un </span>
              <span className="text-gradient-ns">problème d'efficacité.</span>
            </motion.h2>

            {/* Description */}
            <motion.p
              variants={staggerItem}
              className="text-lg text-white/60 leading-relaxed max-w-lg"
            >
              Malgré des investissements croissants, les violations de données
              continuent d'augmenter. La cause ? Une gouvernance insuffisante et
              un manque de sensibilisation. Notre approche GRC transforme cette
              réalité.
            </motion.p>

            {/* Vertical label */}
            <motion.div
              variants={staggerItem}
              className="hidden lg:flex items-center gap-4"
            >
              <div className="h-px w-12 bg-ns-blue" />
              <span className="text-xs uppercase tracking-widest text-white/40">
                En 2024
              </span>
            </motion.div>
          </motion.div>

          {/* Right - Stats with bars */}
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-8"
          >
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                variants={staggerItem}
                className="space-y-3"
              >
                <p className="text-white/80">{stat.description}</p>
                <AnimatedBar value={stat.value} delay={0.3 + index * 0.2} />
              </motion.div>
            ))}
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
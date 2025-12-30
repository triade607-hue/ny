/* eslint-disable react/no-unescaped-entities */
"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/shared/Button";
import { staggerContainer, staggerItem } from "@/lib/animations";

interface CounterProps {
  value: number;
  suffix?: string;
  label: string;
}

function AnimatedCounter({ value, suffix = "", label }: CounterProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration: 2,
        ease: [0.4, 0, 0.2, 1],
        onUpdate: (latest) => setDisplayValue(Math.round(latest)),
      });
      return controls.stop;
    }
  }, [isInView, value]);

  return (
    <div ref={ref} className="text-center">
      <div className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gradient-ns">
        {displayValue.toLocaleString()}
        {suffix}
      </div>
      <div className="mt-2 text-sm uppercase tracking-wider text-white/50">
        {label}
      </div>
    </div>
  );
}

const stats = [
  { value: 150, suffix: "+", label: "Projets réalisés" },
  { value: 50, suffix: "+", label: "Clients accompagnés" },
  { value: 11, suffix: "", label: "Pays couverts" },
];

export function ProjectStats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background with gradient */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628] via-black to-[#1a0a0a]" />
        <div className="absolute bottom-0 left-0 right-0 h-1/2 bg-gradient-to-t from-ns-red/10 to-transparent" />
      </div>

      <Container className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20 items-center">
          {/* Left - Content */}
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
              <span className="text-white">La confiance numérique est un </span>
              <span className="text-gradient-ns">travail d'équipe</span>
            </motion.h2>

            <motion.p
              variants={staggerItem}
              className="text-lg text-white/60 leading-relaxed"
            >
              Avec plus de 150 projets réalisés, 50 clients accompagnés dans 11
              pays de l'espace OHADA, Nyquist-Shannon s'engage à vos côtés pour
              construire une Afrique numérique de confiance.
            </motion.p>

            <motion.div variants={staggerItem}>
              <Button
                href="/a-propos"
                icon={<ArrowRight className="h-4 w-4" />}
              >
                Notre histoire
              </Button>
            </motion.div>
          </motion.div>

          {/* Right - Stats card */}
          <motion.div
            variants={staggerItem}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative"
          >
            <div className="relative p-8 sm:p-10 rounded-3xl border border-white/10 bg-gradient-to-br from-ns-blue/10 via-transparent to-transparent backdrop-blur-sm">
              {/* Glow effect */}
              <div className="absolute -inset-px rounded-3xl bg-gradient-to-br from-ns-blue/20 to-transparent opacity-50 blur-xl" />

              {/* Stats grid */}
              <div className="relative space-y-8">
                {stats.map((stat, index) => (
                  <div
                    key={stat.label}
                    className={
                      index < stats.length - 1
                        ? "pb-8 border-b border-white/10"
                        : ""
                    }
                  >
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      label={stat.label}
                    />
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

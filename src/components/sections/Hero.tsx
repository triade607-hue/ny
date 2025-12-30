"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/shared/Button";
import { staggerContainer, staggerItem } from "@/lib/animations";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center">
      {/* Background */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: "url(/images/bg.jpg)" }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />

      {/* Content */}
      <Container className="relative z-10 pt-32 pb-20">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-2xl space-y-6"
        >
          <motion.h1
            variants={staggerItem}
            className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            <span className="text-white">Construire la </span>
            <span className="text-gradient-ns">
              confiance numérique en Afrique
            </span>
          </motion.h1>

          <motion.p
            variants={staggerItem}
            className="max-w-lg text-md leading-relaxed text-white/70 sm:text-lg"
          >
            Gouvernance, Risques et Conformité (GRC), cybersécurité,
            <br className="hidden sm:block" />
            identité numérique et signature électronique.
          </motion.p>

          <motion.div
            variants={staggerItem}
            className="flex flex-wrap gap-4 pt-2"
          >
            <Button
              href="/contact?type=diagnostic"
              icon={<ArrowRight className="h-4 w-4" />}
            >
              Demander un diagnostic
            </Button>
            <Button href="/pourquoi-ns" variant="ghost">
              Découvrir notre approche
            </Button>
          </motion.div>
        </motion.div>
      </Container>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-white/40"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-ns-blue"
            />
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}

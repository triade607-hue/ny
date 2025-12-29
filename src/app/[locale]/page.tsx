"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/shared/Button";
import { staggerContainer, staggerItem } from "@/lib/animations";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="relative min-h-screen">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage: "url(/images/bg.jpg)" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/40 to-black" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-transparent" />

        {/* Content */}
        <div className="relative z-10 flex min-h-screen items-center">
          <Container className="pt-60 pb-20">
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
        </div>
      </section>

      {/* Placeholder */}
      <section className="bg-black py-20">
        <Container>
          <p className="text-center text-white/40">
            Autres sections à venir...
          </p>
        </Container>
      </section>
    </>
  );
}
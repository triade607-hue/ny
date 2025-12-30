/* eslint-disable react/no-unescaped-entities */
"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/shared/Button";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { cn } from "@/lib/utils";

interface Testimonial {
  quote: string;
  author: string;
  role: string;
  company: string;
}

const testimonials: Testimonial[] = [
  {
    quote:
      "L'expertise de Nyquist-Shannon en matière de GRC nous a permis de structurer notre gouvernance et d'atteindre la conformité réglementaire en un temps record. Un partenaire de confiance.",
    author: "Directeur Général",
    role: "Secteur Bancaire",
    company: "Institution financière majeure",
  },
  {
    quote:
      "Leur approche pragmatique et leur connaissance des réalités africaines font toute la différence. Ils comprennent nos enjeux et proposent des solutions adaptées.",
    author: "DSI",
    role: "Secteur Télécoms",
    company: "Opérateur télécom régional",
  },
  {
    quote:
      "Grâce à Nyquist-Shannon, nous avons pu déployer une solution de signature électronique conforme aux réglementations OHADA. Un gain de temps et d'efficacité considérable.",
    author: "Directeur Juridique",
    role: "Secteur Public",
    company: "Administration publique",
  },
];

export function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [current, setCurrent] = useState(0);

  const prev = () =>
    setCurrent((c) => (c === 0 ? testimonials.length - 1 : c - 1));
  const next = () =>
    setCurrent((c) => (c === testimonials.length - 1 ? 0 : c + 1));

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-black" />

      <Container className="relative z-10">
        <motion.div
          ref={ref}
          variants={staggerContainer}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid gap-12 lg:grid-cols-2 items-center"
        >
          {/* Left - Visual */}
          <motion.div variants={staggerItem} className="relative">
            <div className="aspect-video rounded-2xl overflow-hidden border border-white/10 bg-gradient-to-br from-ns-blue/20 via-transparent to-ns-red/10">
              {/* Placeholder for video/image */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-white/10 flex items-center justify-center">
                    <Quote className="w-10 h-10 text-white/30" />
                  </div>
                  <p className="text-white/40 text-sm">Témoignages clients</p>
                </div>
              </div>

              {/* Overlay gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
            </div>

            {/* Logo badge */}
            <div className="absolute top-4 left-4 px-4 py-2 rounded-lg bg-black/80 border border-white/10 backdrop-blur-sm">
              <span className="text-sm font-medium text-white">
                Nos clients témoignent
              </span>
            </div>
          </motion.div>

          {/* Right - Testimonial content */}
          <motion.div variants={staggerItem} className="space-y-8">
            {/* Quote icon */}
            <div className="text-ns-blue/30">
              <Quote className="w-16 h-16" />
            </div>

            {/* Quote text */}
            <blockquote className="text-xl sm:text-2xl lg:text-3xl font-light text-white leading-relaxed italic">
              "{testimonials[current].quote}"
            </blockquote>

            {/* Author */}
            <div className="space-y-1">
              <p className="text-lg font-semibold">
                <span className="text-white">
                  {testimonials[current].author}
                </span>
              </p>
              <p className="text-white/60">
                {testimonials[current].role}, {testimonials[current].company}
              </p>
            </div>

            {/* Navigation */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <button
                  onClick={prev}
                  className="p-2 rounded-full border border-white/20 hover:border-ns-blue hover:bg-ns-blue/10 transition-colors"
                  aria-label="Précédent"
                >
                  <ChevronLeft className="w-5 h-5 text-white" />
                </button>
                <button
                  onClick={next}
                  className="p-2 rounded-full border border-white/20 hover:border-ns-blue hover:bg-ns-blue/10 transition-colors"
                  aria-label="Suivant"
                >
                  <ChevronRight className="w-5 h-5 text-white" />
                </button>
              </div>

              {/* Dots */}
              <div className="flex items-center gap-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrent(index)}
                    className={cn(
                      "w-2 h-2 rounded-full transition-all",
                      current === index
                        ? "bg-ns-blue w-6"
                        : "bg-white/20 hover:bg-white/40"
                    )}
                    aria-label={`Témoignage ${index + 1}`}
                  />
                ))}
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <Button href="/ressources/etudes-de-cas">Études de cas</Button>
              <Button href="/contact" variant="ghost">
                Nous contacter
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </Container>
    </section>
  );
}

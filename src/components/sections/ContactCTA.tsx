/* eslint-disable react/no-unescaped-entities */
"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight, Phone, Mail, MapPin } from "lucide-react";
import { Container } from "@/components/shared/Container";
import { Button } from "@/components/shared/Button";
import { staggerContainer, staggerItem } from "@/lib/animations";
import { cn } from "@/lib/utils";

const challenges = [
  "Gouvernance & GRC",
  "Conformité RGPD",
  "Cybersécurité",
  "Identité numérique",
  "Signature électronique",
  "Formation & Sensibilisation",
];

export function ContactCTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedChallenges, setSelectedChallenges] = useState<string[]>([]);

  const toggleChallenge = (challenge: string) => {
    setSelectedChallenges((prev) =>
      prev.includes(challenge)
        ? prev.filter((c) => c !== challenge)
        : [...prev, challenge]
    );
  };

  return (
    <section className="relative py-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628] via-black to-[#1a0505]" />
        <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-gradient-to-tr from-ns-blue/10 to-transparent" />
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-gradient-to-bl from-ns-red/10 to-transparent" />
      </div>

      <Container className="relative z-10">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
          {/* Left - Content */}
          <motion.div
            ref={ref}
            variants={staggerContainer}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="space-y-8"
          >
            <motion.h2
              variants={staggerItem}
              className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight"
            >
              <span className="text-white">Prêt à </span>
              <span className="text-gradient-ns">démarrer ?</span>
            </motion.h2>

            <motion.p
              variants={staggerItem}
              className="text-lg text-white/60 leading-relaxed"
            >
              Nous sommes là pour vous aider. Contactez-nous pour planifier un
              appel découverte avec l'un de nos experts et découvrez comment
              Nyquist-Shannon peut accompagner votre organisation.
            </motion.p>

            <motion.div variants={staggerItem} className="space-y-4">
              <h3 className="text-sm uppercase tracking-wider text-white/40">
                Questions générales
              </h3>

              <div className="space-y-3">
                <a
                  href="tel:+22990000000"
                  className="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
                >
                  <Phone className="w-5 h-5 text-ns-blue" />
                  <span>+229 90 00 00 00</span>
                </a>
                <a
                  href="mailto:contact@nyquist-shannon.com"
                  className="flex items-center gap-3 text-white/70 hover:text-white transition-colors"
                >
                  <Mail className="w-5 h-5 text-ns-blue" />
                  <span>contact@nyquist-shannon.com</span>
                </a>
                <div className="flex items-center gap-3 text-white/70">
                  <MapPin className="w-5 h-5 text-ns-blue" />
                  <span>Cotonou, Bénin • Paris, France • USA</span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* Right - Form */}
          <motion.div
            variants={staggerItem}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            className="relative"
          >
            <div className="p-8 rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-sm">
              <form className="space-y-6">
                {/* Row 1 */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <input
                      type="email"
                      placeholder="Email *"
                      className="w-full px-4 py-3 rounded-lg border border-white/10 bg-white/5 text-white placeholder:text-white/40 focus:border-ns-blue focus:outline-none transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Prénom *"
                      className="w-full px-4 py-3 rounded-lg border border-white/10 bg-white/5 text-white placeholder:text-white/40 focus:border-ns-blue focus:outline-none transition-colors"
                      required
                    />
                  </div>
                </div>

                {/* Row 2 */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <input
                      type="text"
                      placeholder="Nom *"
                      className="w-full px-4 py-3 rounded-lg border border-white/10 bg-white/5 text-white placeholder:text-white/40 focus:border-ns-blue focus:outline-none transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <input
                      type="text"
                      placeholder="Entreprise"
                      className="w-full px-4 py-3 rounded-lg border border-white/10 bg-white/5 text-white placeholder:text-white/40 focus:border-ns-blue focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                {/* Row 3 */}
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <input
                      type="tel"
                      placeholder="Téléphone"
                      className="w-full px-4 py-3 rounded-lg border border-white/10 bg-white/5 text-white placeholder:text-white/40 focus:border-ns-blue focus:outline-none transition-colors"
                    />
                  </div>
                  <div>
                    <select
                      className="w-full px-4 py-3 rounded-lg border border-white/10 bg-white/5 text-white/40 focus:border-ns-blue focus:outline-none transition-colors appearance-none cursor-pointer"
                      defaultValue=""
                    >
                      <option value="" disabled>
                        Pays
                      </option>
                      <option value="BJ">Bénin</option>
                      <option value="CI">Côte d'Ivoire</option>
                      <option value="SN">Sénégal</option>
                      <option value="TG">Togo</option>
                      <option value="BF">Burkina Faso</option>
                      <option value="ML">Mali</option>
                      <option value="NE">Niger</option>
                      <option value="FR">France</option>
                      <option value="OTHER">Autre</option>
                    </select>
                  </div>
                </div>

                {/* Challenges */}
                <div className="space-y-3">
                  <p className="text-sm text-white/60">
                    Quels défis cherchez-vous à résoudre ?
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {challenges.map((challenge) => (
                      <button
                        key={challenge}
                        type="button"
                        onClick={() => toggleChallenge(challenge)}
                        className={cn(
                          "px-3 py-1.5 rounded-full text-sm border transition-all",
                          selectedChallenges.includes(challenge)
                            ? "border-ns-blue bg-ns-blue/20 text-white"
                            : "border-white/10 text-white/60 hover:border-white/30"
                        )}
                      >
                        {challenge}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message */}
                <div>
                  <textarea
                    placeholder="Comment pouvons-nous vous aider ?"
                    rows={4}
                    className="w-full px-4 py-3 rounded-lg border border-white/10 bg-white/5 text-white placeholder:text-white/40 focus:border-ns-blue focus:outline-none transition-colors resize-none"
                  />
                </div>

                {/* Submit */}
                <Button
                  type="submit"
                  fullWidth
                  icon={<ArrowRight className="h-4 w-4" />}
                >
                  Envoyer ma demande
                </Button>

                <p className="text-xs text-white/40 text-center">
                  En soumettant ce formulaire, vous acceptez notre{" "}
                  <a
                    href="/confidentialite"
                    className="text-ns-blue hover:underline"
                  >
                    politique de confidentialité
                  </a>
                  .
                </p>
              </form>
            </div>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}

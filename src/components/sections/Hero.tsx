"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowLeft,
  ChevronRight,
  FileText,
  BookOpen,
  BarChart3,
} from "lucide-react";
import { heroSlides, heroResources, type HeroResource } from "@/lib/constants";

// ═══════════════════════════════════════════════════════════════
// HERO SECTION
// ═══════════════════════════════════════════════════════════════

export function Hero() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const nextSlide = useCallback(() => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
  }, []);

  const prevSlide = useCallback(() => {
    setDirection(-1);
    setCurrentSlide(
      (prev) => (prev - 1 + heroSlides.length) % heroSlides.length
    );
  }, []);

  // Auto-advance slides
  useEffect(() => {
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  const slide = heroSlides[currentSlide];

  return (
    <section
      style={{
        position: "relative",
        minHeight: "100vh",
        overflow: "hidden",
      }}
    >
      {/* Background Gradient */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(135deg, #006EB7 0%, #004a7c 30%, #000000 100%)",
        }}
      />

      {/* Grid pattern overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.03,
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      />

      {/* Floating orb 1 */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          top: "25%",
          left: "25%",
          width: "384px",
          height: "384px",
          backgroundColor: "rgba(0, 110, 183, 0.2)",
          borderRadius: "50%",
          filter: "blur(64px)",
        }}
      />

      {/* Floating orb 2 */}
      <motion.div
        animate={{
          x: [0, -80, 0],
          y: [0, 80, 0],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          position: "absolute",
          bottom: "25%",
          right: "25%",
          width: "500px",
          height: "500px",
          backgroundColor: "rgba(227, 6, 19, 0.1)",
          borderRadius: "50%",
          filter: "blur(64px)",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 10,
          maxWidth: "1280px",
          marginLeft: "auto",
          marginRight: "auto",
          paddingLeft: "16px",
          paddingRight: "16px",
          paddingTop: "160px",
          paddingBottom: "80px",
        }}
      >
        <div className="hero-grid">
          {/* Main Content - Left 2/3 */}
          <div>
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={currentSlide}
                custom={direction}
                initial={{ opacity: 0, x: direction * 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction * -100 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
              >
                {/* Badge */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 }}
                  style={{ marginBottom: "24px" }}
                >
                  <span
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      paddingLeft: "16px",
                      paddingRight: "16px",
                      paddingTop: "8px",
                      paddingBottom: "8px",
                      borderRadius: "9999px",
                      backgroundColor: "rgba(255, 255, 255, 0.1)",
                      backdropFilter: "blur(4px)",
                      border: "1px solid rgba(255, 255, 255, 0.2)",
                      fontSize: "14px",
                      fontWeight: 500,
                      color: "#006EB7",
                    }}
                  >
                    <span
                      style={{
                        width: "8px",
                        height: "8px",
                        borderRadius: "50%",
                        backgroundColor: "#006EB7",
                        animation: "pulse 2s infinite",
                      }}
                    />
                    {slide.badge}
                  </span>
                </motion.div>

                {/* Title */}
                <motion.h1
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                  style={{
                    fontSize: "clamp(2.5rem, 5vw, 4.5rem)",
                    fontWeight: 700,
                    lineHeight: 1.1,
                    letterSpacing: "-0.02em",
                    marginBottom: "24px",
                  }}
                >
                  <span style={{ color: "#FFFFFF" }}>{slide.title}</span>
                  <br />
                  <span
                    style={{
                      background:
                        "linear-gradient(90deg, #FFFFFF, #006EB7, #FFFFFF)",
                      WebkitBackgroundClip: "text",
                      WebkitTextFillColor: "transparent",
                      backgroundClip: "text",
                    }}
                  >
                    {slide.highlight}
                  </span>
                </motion.h1>

                {/* Description */}
                <motion.p
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3 }}
                  style={{
                    fontSize: "18px",
                    lineHeight: 1.7,
                    color: "rgba(255, 255, 255, 0.7)",
                    maxWidth: "640px",
                    marginBottom: "32px",
                  }}
                >
                  {slide.description}
                </motion.p>

                {/* CTAs */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: "16px",
                    marginBottom: "48px",
                  }}
                >
                  <motion.a
                    href={slide.cta.primary.href}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    style={{
                      display: "inline-flex",
                      alignItems: "center",
                      gap: "8px",
                      paddingLeft: "28px",
                      paddingRight: "28px",
                      paddingTop: "16px",
                      paddingBottom: "16px",
                      backgroundColor: "#006EB7",
                      color: "#FFFFFF",
                      fontSize: "16px",
                      fontWeight: 600,
                      borderRadius: "8px",
                      textDecoration: "none",
                      boxShadow: "0 10px 40px rgba(0, 110, 183, 0.3)",
                      transition: "all 0.2s",
                    }}
                  >
                    {slide.cta.primary.text}
                    <ArrowRight style={{ width: "20px", height: "20px" }} />
                  </motion.a>

                  {slide.cta.secondary && (
                    <motion.a
                      href={slide.cta.secondary.href}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      style={{
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "8px",
                        paddingLeft: "28px",
                        paddingRight: "28px",
                        paddingTop: "16px",
                        paddingBottom: "16px",
                        backgroundColor: "transparent",
                        color: "#FFFFFF",
                        fontSize: "16px",
                        fontWeight: 600,
                        borderRadius: "8px",
                        textDecoration: "none",
                        border: "1px solid rgba(255, 255, 255, 0.2)",
                        transition: "all 0.2s",
                      }}
                    >
                      {slide.cta.secondary.text}
                    </motion.a>
                  )}
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Slide Navigation */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "16px",
              }}
            >
              {/* Arrows */}
              <div style={{ display: "flex", gap: "8px" }}>
                <button
                  onClick={prevSlide}
                  style={{
                    padding: "12px",
                    borderRadius: "50%",
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    color: "#FFFFFF",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  aria-label="Slide précédent"
                >
                  <ArrowLeft style={{ width: "20px", height: "20px" }} />
                </button>
                <button
                  onClick={nextSlide}
                  style={{
                    padding: "12px",
                    borderRadius: "50%",
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    border: "1px solid rgba(255, 255, 255, 0.1)",
                    color: "#FFFFFF",
                    cursor: "pointer",
                    transition: "all 0.2s",
                  }}
                  aria-label="Slide suivant"
                >
                  <ArrowRight style={{ width: "20px", height: "20px" }} />
                </button>
              </div>

              {/* Dots */}
              <div style={{ display: "flex", gap: "8px" }}>
                {heroSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => {
                      setDirection(index > currentSlide ? 1 : -1);
                      setCurrentSlide(index);
                    }}
                    style={{
                      height: "8px",
                      width: index === currentSlide ? "32px" : "8px",
                      borderRadius: "9999px",
                      backgroundColor:
                        index === currentSlide
                          ? "#006EB7"
                          : "rgba(255, 255, 255, 0.3)",
                      border: "none",
                      cursor: "pointer",
                      transition: "all 0.3s",
                    }}
                    aria-label={`Aller au slide ${index + 1}`}
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar Resources - Right 1/3 */}
          <div className="hero-sidebar">
            {heroResources.map((resource, index) => (
              <ResourceCard
                key={resource.title}
                resource={resource}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: 0,
          right: 0,
          height: "128px",
          background: "linear-gradient(to top, #000000, transparent)",
        }}
      />
    </section>
  );
}

// ═══════════════════════════════════════════════════════════════
// RESOURCE CARD
// ═══════════════════════════════════════════════════════════════

interface ResourceCardProps {
  resource: HeroResource;
  index: number;
}

function ResourceCard({ resource, index }: ResourceCardProps) {
  return (
    <motion.a
      href={resource.href}
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.2 + index * 0.1, duration: 0.5 }}
      whileHover={{ x: -5 }}
      style={{
        display: "block",
        padding: "20px",
        borderRadius: "16px",
        backgroundColor: "rgba(255, 255, 255, 0.05)",
        backdropFilter: "blur(4px)",
        border: "1px solid rgba(255, 255, 255, 0.1)",
        textDecoration: "none",
        transition: "all 0.3s",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.borderColor = "rgba(0, 110, 183, 0.5)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.borderColor = "rgba(255, 255, 255, 0.1)";
      }}
    >
      {/* Type Badge */}
      <div style={{ marginBottom: "12px" }}>
        <span
          style={{
            display: "inline-block",
            paddingLeft: "8px",
            paddingRight: "8px",
            paddingTop: "4px",
            paddingBottom: "4px",
            borderRadius: "4px",
            fontSize: "12px",
            fontWeight: 600,
            backgroundColor: "rgba(0, 110, 183, 0.2)",
            color: "#006EB7",
          }}
        >
          {resource.type}
        </span>
      </div>

      {/* Title */}
      <h3
        style={{
          color: "#FFFFFF",
          fontWeight: 500,
          lineHeight: 1.4,
          marginBottom: "16px",
          transition: "color 0.2s",
        }}
      >
        {resource.title}
      </h3>

      {/* Arrow */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          color: "rgba(255, 255, 255, 0.5)",
          fontSize: "14px",
        }}
      >
        <span>Lire</span>
        <ChevronRight style={{ width: "16px", height: "16px" }} />
      </div>
    </motion.a>
  );
}

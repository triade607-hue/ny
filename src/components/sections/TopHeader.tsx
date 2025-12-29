"use client";

import { motion } from "framer-motion";
import { ArrowRight, X } from "lucide-react";
import { useState } from "react";
import { announcement } from "@/lib/constants";

export function TopHeader() {
  const [isVisible, setIsVisible] = useState(true);

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      exit={{ y: -100, opacity: 0 }}
      transition={{ duration: 0.3 }}
      style={{
        position: "relative",
        zIndex: 50,
        backgroundColor: "#000000",
        paddingTop: "10px",
        paddingBottom: "10px",
        borderBottom: "1px solid rgba(255, 255, 255, 0.05)",
      }}
    >
      <div
        style={{
          maxWidth: "1280px",
          marginLeft: "auto",
          marginRight: "auto",
          paddingLeft: "16px",
          paddingRight: "16px",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
          }}
        >
          {/* Announcement text */}
          <p
            style={{
              fontSize: "14px",
              color: "rgba(255, 255, 255, 0.9)",
              textAlign: "center",
              margin: 0,
            }}
          >
            {announcement.text}
          </p>

          {/* CTA Button - Rouge 80% sur fond noir */}
          <motion.a
            href={announcement.href}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              paddingLeft: "16px",
              paddingRight: "16px",
              paddingTop: "6px",
              paddingBottom: "6px",
              backgroundColor: "rgba(227, 6, 19, 0.8)",
              color: "#FFFFFF",
              fontSize: "14px",
              fontWeight: 500,
              borderRadius: "9999px",
              textDecoration: "none",
              transition: "background-color 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = "rgba(227, 6, 19, 0.9)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = "rgba(227, 6, 19, 0.8)";
            }}
          >
            {announcement.cta}
            <ArrowRight style={{ width: "14px", height: "14px" }} />
          </motion.a>

          {/* Close button */}
          <button
            onClick={() => setIsVisible(false)}
            style={{
              position: "absolute",
              right: "16px",
              padding: "4px",
              color: "rgba(255, 255, 255, 0.5)",
              background: "transparent",
              border: "none",
              borderRadius: "4px",
              cursor: "pointer",
              transition: "all 0.2s",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = "#FFFFFF";
              e.currentTarget.style.backgroundColor =
                "rgba(255, 255, 255, 0.1)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = "rgba(255, 255, 255, 0.5)";
              e.currentTarget.style.backgroundColor = "transparent";
            }}
            aria-label="Fermer l'annonce"
          >
            <X style={{ width: "16px", height: "16px" }} />
          </button>
        </div>
      </div>
    </motion.div>
  );
}

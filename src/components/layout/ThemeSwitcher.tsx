/* eslint-disable react-hooks/set-state-in-effect */
"use client";

import { useState, useEffect } from "react";
import { Palette } from "lucide-react";

export function ThemeSwitcher() {
  const [isRed, setIsRed] = useState(false);

  useEffect(() => {
    // Vérifier si un thème est stocké
    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "red") {
      setIsRed(true);
      document.documentElement.classList.add("theme-red");
    }
  }, []);

  const toggleTheme = () => {
    if (isRed) {
      document.documentElement.classList.remove("theme-red");
      localStorage.setItem("theme", "blue");
    } else {
      document.documentElement.classList.add("theme-red");
      localStorage.setItem("theme", "red");
    }
    setIsRed(!isRed);
  };

  return (
    <button
      onClick={toggleTheme}
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2 px-4 py-3 bg-theme-tertiary border border-theme-subtle rounded-full shadow-lg hover:bg-accent transition-colors group"
      title="Changer de thème"
    >
      <Palette className="w-5 h-5 text-theme-secondary group-hover:text-white" />
      <span className="text-sm font-medium text-theme-secondary group-hover:text-white">
        {isRed ? "Thème Rouge" : "Thème Bleu"}
      </span>
    </button>
  );
}

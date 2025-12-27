# 🧠 Design Brain — Nyquist-Shannon v2.0

> **Version:** 2.0.0
> **Dernière mise à jour:** Décembre 2025
> **Framework cible:** Next.js 16 + Tailwind CSS 4 + Framer Motion
> **Direction artistique:** Bold, Dynamique, Impactant

---

## 🎯 Vision Design

### Concept Créatif

> **"La puissance de la protection, l'élégance de l'expertise"**

Le design de Nyquist-Shannon doit être :
- **AUDACIEUX** — Le rouge sang évoque la puissance, l'urgence, la protection
- **SOPHISTIQUÉ** — Le noir profond apporte l'élégance et le sérieux
- **DYNAMIQUE** — Animations fluides et spectaculaires
- **MÉMORABLE** — Identité visuelle unique sur le marché africain

### Moodboard Conceptuel

```
┌─────────────────────────────────────────────────────────────────┐
│                                                                 │
│   🔴 ROUGE = Puissance, Protection, Urgence, Passion           │
│   ⚫ NOIR  = Expertise, Sophistication, Sécurité               │
│   ⚪ BLANC = Clarté, Confiance, Transparence                   │
│   🔵 BLEU  = Technologie, Innovation, Stabilité                │
│                                                                 │
│   Style: Cyber-Premium • African Excellence • Bold Typography   │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

---

## 🎨 Palette de Couleurs

### Couleurs Principales

```css
/* ═══════════════════════════════════════════════════════════════
   PALETTE NYQUIST-SHANNON — Bold & Powerful
   ═══════════════════════════════════════════════════════════════ */

:root {
  /* ─────────────────────────────────────────────────────────────
     FOND PRINCIPAL — Abyss Black (Noir profond)
     ───────────────────────────────────────────────────────────── */
  --color-black-50: #f6f6f6;
  --color-black-100: #e7e7e7;
  --color-black-200: #d1d1d1;
  --color-black-300: #b0b0b0;
  --color-black-400: #888888;
  --color-black-500: #6d6d6d;
  --color-black-600: #5d5d5d;
  --color-black-700: #4f4f4f;
  --color-black-800: #454545;
  --color-black-900: #1a1a1a;
  --color-black-950: #0a0a0a;  /* Fond principal */
  --color-black-deep: #050505; /* Le plus sombre */

  /* ─────────────────────────────────────────────────────────────
     ACCENT PRINCIPAL — Blood Red (Rouge signature)
     ───────────────────────────────────────────────────────────── */
  --color-red-50: #fef2f2;
  --color-red-100: #fee2e2;
  --color-red-200: #fecaca;
  --color-red-300: #fca5a5;
  --color-red-400: #f87171;
  --color-red-500: #ef4444;
  --color-red-600: #dc2626;  /* Rouge principal */
  --color-red-700: #b91c1c;
  --color-red-800: #991b1b;
  --color-red-900: #7f1d1d;
  --color-red-950: #450a0a;

  /* ─────────────────────────────────────────────────────────────
     ACCENT SECONDAIRE — Electric Blue (Bleu tech)
     ───────────────────────────────────────────────────────────── */
  --color-blue-50: #eff6ff;
  --color-blue-100: #dbeafe;
  --color-blue-200: #bfdbfe;
  --color-blue-300: #93c5fd;
  --color-blue-400: #60a5fa;
  --color-blue-500: #3b82f6;  /* Bleu tech */
  --color-blue-600: #2563eb;
  --color-blue-700: #1d4ed8;
  --color-blue-800: #1e40af;
  --color-blue-900: #1e3a8a;
  --color-blue-950: #0c1929;  /* Fond alternatif bleu */

  /* ─────────────────────────────────────────────────────────────
     NEUTRES — Blanc et gris
     ───────────────────────────────────────────────────────────── */
  --color-white: #ffffff;
  --color-gray-50: #fafafa;
  --color-gray-100: #f4f4f5;
  --color-gray-200: #e4e4e7;
  --color-gray-300: #d4d4d8;
  --color-gray-400: #a1a1aa;
  --color-gray-500: #71717a;
  --color-gray-600: #52525b;
  --color-gray-700: #3f3f46;
  --color-gray-800: #27272a;
  --color-gray-900: #18181b;
}
```

### Configuration Tailwind CSS 4

```javascript
// tailwind.config.ts
import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Fond principal
        black: {
          50: '#f6f6f6',
          100: '#e7e7e7',
          200: '#d1d1d1',
          300: '#b0b0b0',
          400: '#888888',
          500: '#6d6d6d',
          600: '#5d5d5d',
          700: '#4f4f4f',
          800: '#454545',
          900: '#1a1a1a',
          950: '#0a0a0a',
          deep: '#050505',
        },
        // Rouge signature
        red: {
          50: '#fef2f2',
          100: '#fee2e2',
          200: '#fecaca',
          300: '#fca5a5',
          400: '#f87171',
          500: '#ef4444',
          600: '#dc2626',
          700: '#b91c1c',
          800: '#991b1b',
          900: '#7f1d1d',
          950: '#450a0a',
        },
        // Bleu tech
        blue: {
          50: '#eff6ff',
          100: '#dbeafe',
          200: '#bfdbfe',
          300: '#93c5fd',
          400: '#60a5fa',
          500: '#3b82f6',
          600: '#2563eb',
          700: '#1d4ed8',
          800: '#1e40af',
          900: '#1e3a8a',
          950: '#0c1929',
        },
      },
      fontFamily: {
        sans: ['var(--font-inter)', 'system-ui', 'sans-serif'],
        display: ['var(--font-space-grotesk)', 'system-ui', 'sans-serif'],
        mono: ['var(--font-jetbrains-mono)', 'monospace'],
      },
      animation: {
        'float': 'float 6s ease-in-out infinite',
        'pulse-red': 'pulse-red 2s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate',
        'slide-up': 'slide-up 0.5s ease-out',
        'slide-down': 'slide-down 0.5s ease-out',
        'fade-in': 'fade-in 0.5s ease-out',
        'scale-in': 'scale-in 0.3s ease-out',
        'spin-slow': 'spin 8s linear infinite',
        'gradient': 'gradient 8s ease infinite',
        'shimmer': 'shimmer 2s linear infinite',
        'bounce-slow': 'bounce 3s ease-in-out infinite',
        'wiggle': 'wiggle 1s ease-in-out infinite',
      },
      keyframes: {
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-20px)' },
        },
        'pulse-red': {
          '0%, 100%': { boxShadow: '0 0 0 0 rgba(220, 38, 38, 0.4)' },
          '50%': { boxShadow: '0 0 0 20px rgba(220, 38, 38, 0)' },
        },
        glow: {
          '0%': { boxShadow: '0 0 20px rgba(220, 38, 38, 0.3)' },
          '100%': { boxShadow: '0 0 40px rgba(220, 38, 38, 0.6)' },
        },
        'slide-up': {
          '0%': { transform: 'translateY(20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'slide-down': {
          '0%': { transform: 'translateY(-20px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        'scale-in': {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' },
        },
        gradient: {
          '0%, 100%': { backgroundPosition: '0% 50%' },
          '50%': { backgroundPosition: '100% 50%' },
        },
        shimmer: {
          '0%': { backgroundPosition: '-200% 0' },
          '100%': { backgroundPosition: '200% 0' },
        },
        wiggle: {
          '0%, 100%': { transform: 'rotate(-3deg)' },
          '50%': { transform: 'rotate(3deg)' },
        },
      },
      backgroundImage: {
        'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
        'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
        'hero-pattern': "url('/images/hero-pattern.svg')",
        'grid-pattern': "url('/images/grid.svg')",
      },
    },
  },
  plugins: [],
};

export default config;
```

### Gradients Signature

```css
/* ═══════════════════════════════════════════════════════════════
   GRADIENTS — Effets visuels premium
   ═══════════════════════════════════════════════════════════════ */

/* Gradient Hero */
.gradient-hero {
  background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0c1929 100%);
}

/* Gradient Rouge */
.gradient-red {
  background: linear-gradient(135deg, #dc2626 0%, #b91c1c 50%, #991b1b 100%);
}

/* Gradient Text Rouge */
.gradient-text-red {
  background: linear-gradient(90deg, #ef4444, #dc2626, #b91c1c);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Gradient Bleu-Rouge (Tech + Power) */
.gradient-power {
  background: linear-gradient(135deg, #1e3a8a 0%, #dc2626 100%);
}

/* Mesh Gradient Background */
.gradient-mesh {
  background-color: #0a0a0a;
  background-image:
    radial-gradient(at 40% 20%, rgba(220, 38, 38, 0.15) 0px, transparent 50%),
    radial-gradient(at 80% 0%, rgba(30, 58, 138, 0.15) 0px, transparent 50%),
    radial-gradient(at 0% 50%, rgba(220, 38, 38, 0.1) 0px, transparent 50%),
    radial-gradient(at 80% 50%, rgba(59, 130, 246, 0.1) 0px, transparent 50%),
    radial-gradient(at 0% 100%, rgba(220, 38, 38, 0.1) 0px, transparent 50%);
}

/* Animated Gradient Border */
.gradient-border {
  position: relative;
  background: #0a0a0a;
}
.gradient-border::before {
  content: '';
  position: absolute;
  inset: 0;
  padding: 2px;
  background: linear-gradient(90deg, #dc2626, #3b82f6, #dc2626);
  background-size: 200% 100%;
  animation: gradient 3s linear infinite;
  -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
  -webkit-mask-composite: xor;
  mask-composite: exclude;
  border-radius: inherit;
}
```

---

## 🎬 Système d'Animations

### Animations Framer Motion — Presets Complets

```typescript
// lib/animations.ts
import { Variants, Transition } from 'framer-motion';

// ═══════════════════════════════════════════════════════════════
// TRANSITIONS DE BASE
// ═══════════════════════════════════════════════════════════════

export const transitions = {
  spring: { type: 'spring', stiffness: 300, damping: 30 },
  smooth: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  fast: { duration: 0.2, ease: 'easeOut' },
  slow: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  bounce: { type: 'spring', stiffness: 400, damping: 10 },
} as const;

// ═══════════════════════════════════════════════════════════════
// FADE ANIMATIONS
// ═══════════════════════════════════════════════════════════════

export const fadeIn: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 0.5 }
  },
};

export const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  },
};

export const fadeInDown: Variants = {
  hidden: { opacity: 0, y: -40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  },
};

export const fadeInLeft: Variants = {
  hidden: { opacity: 0, x: -60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  },
};

export const fadeInRight: Variants = {
  hidden: { opacity: 0, x: 60 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  },
};

// ═══════════════════════════════════════════════════════════════
// SCALE ANIMATIONS
// ═══════════════════════════════════════════════════════════════

export const scaleIn: Variants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] }
  },
};

export const scaleInBounce: Variants = {
  hidden: { opacity: 0, scale: 0.5 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 300, damping: 20 }
  },
};

export const popIn: Variants = {
  hidden: { opacity: 0, scale: 0 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { type: 'spring', stiffness: 400, damping: 15 }
  },
};

// ═══════════════════════════════════════════════════════════════
// STAGGER CONTAINERS
// ═══════════════════════════════════════════════════════════════

export const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.1,
    },
  },
};

export const staggerContainerFast: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.05,
    },
  },
};

export const staggerContainerSlow: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.2,
    },
  },
};

// ═══════════════════════════════════════════════════════════════
// HOVER ANIMATIONS
// ═══════════════════════════════════════════════════════════════

export const hoverScale = {
  scale: 1.05,
  transition: { duration: 0.2 },
};

export const hoverLift = {
  y: -8,
  boxShadow: '0 20px 40px rgba(220, 38, 38, 0.2)',
  transition: { duration: 0.3, ease: [0.16, 1, 0.3, 1] },
};

export const hoverGlow = {
  boxShadow: '0 0 30px rgba(220, 38, 38, 0.4)',
  transition: { duration: 0.3 },
};

export const hoverRotate = {
  rotate: 5,
  scale: 1.05,
  transition: { duration: 0.3 },
};

// ═══════════════════════════════════════════════════════════════
// TAP ANIMATIONS
// ═══════════════════════════════════════════════════════════════

export const tapScale = {
  scale: 0.95,
};

export const tapBounce = {
  scale: 0.9,
  transition: { type: 'spring', stiffness: 400, damping: 10 },
};

// ═══════════════════════════════════════════════════════════════
// SPECIAL ANIMATIONS
// ═══════════════════════════════════════════════════════════════

// Rotation continue
export const spinSlow: Variants = {
  animate: {
    rotate: 360,
    transition: { duration: 20, repeat: Infinity, ease: 'linear' },
  },
};

// Flottement
export const float: Variants = {
  animate: {
    y: [0, -15, 0],
    transition: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
  },
};

// Pulse
export const pulse: Variants = {
  animate: {
    scale: [1, 1.05, 1],
    opacity: [1, 0.8, 1],
    transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
  },
};

// Glow pulsant rouge
export const glowPulse: Variants = {
  animate: {
    boxShadow: [
      '0 0 20px rgba(220, 38, 38, 0.3)',
      '0 0 40px rgba(220, 38, 38, 0.6)',
      '0 0 20px rgba(220, 38, 38, 0.3)',
    ],
    transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' },
  },
};

// Typing effect
export const typewriter: Variants = {
  hidden: { width: 0 },
  visible: {
    width: '100%',
    transition: { duration: 2, ease: 'steps(40)' },
  },
};

// Reveal from blur
export const blurIn: Variants = {
  hidden: { opacity: 0, filter: 'blur(10px)' },
  visible: {
    opacity: 1,
    filter: 'blur(0px)',
    transition: { duration: 0.8 },
  },
};

// 3D Flip
export const flipIn: Variants = {
  hidden: { opacity: 0, rotateX: -90 },
  visible: {
    opacity: 1,
    rotateX: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
  },
};

// ═══════════════════════════════════════════════════════════════
// SCROLL-TRIGGERED ANIMATIONS
// ═══════════════════════════════════════════════════════════════

export const scrollReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 60,
    scale: 0.95,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.16, 1, 0.3, 1]
    },
  },
};

export const scrollRevealLeft: Variants = {
  hidden: { opacity: 0, x: -100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

export const scrollRevealRight: Variants = {
  hidden: { opacity: 0, x: 100 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
  },
};

// ═══════════════════════════════════════════════════════════════
// PAGE TRANSITIONS
// ═══════════════════════════════════════════════════════════════

export const pageTransition: Variants = {
  initial: { opacity: 0, y: 20 },
  animate: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    opacity: 0,
    y: -20,
    transition: { duration: 0.3 },
  },
};

export const slidePageIn: Variants = {
  initial: { x: '100%' },
  animate: {
    x: 0,
    transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] },
  },
  exit: {
    x: '-100%',
    transition: { duration: 0.3 },
  },
};

// ═══════════════════════════════════════════════════════════════
// COUNTER ANIMATION (pour stats)
// ═══════════════════════════════════════════════════════════════

export const counterConfig = {
  duration: 2,
  ease: [0.16, 1, 0.3, 1],
};

// ═══════════════════════════════════════════════════════════════
// PARALLAX HELPERS
// ═══════════════════════════════════════════════════════════════

export const parallaxSlow = {
  y: ['0%', '20%'],
  transition: { ease: 'linear' },
};

export const parallaxFast = {
  y: ['0%', '40%'],
  transition: { ease: 'linear' },
};
```

### Composant AnimateOnScroll

```tsx
// components/ui/AnimateOnScroll.tsx
'use client';

import { motion, useInView, Variants } from 'framer-motion';
import { useRef, ReactNode } from 'react';

interface AnimateOnScrollProps {
  children: ReactNode;
  variants?: Variants;
  className?: string;
  delay?: number;
  once?: boolean;
  amount?: number;
}

const defaultVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] }
  },
};

export function AnimateOnScroll({
  children,
  variants = defaultVariants,
  className,
  delay = 0,
  once = true,
  amount = 0.3,
}: AnimateOnScrollProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once, amount });

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants}
      className={className}
      style={{ transitionDelay: `${delay}s` }}
    >
      {children}
    </motion.div>
  );
}
```

### Composant Magnetic (effet magnétique)

```tsx
// components/ui/Magnetic.tsx
'use client';

import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useRef, ReactNode } from 'react';

interface MagneticProps {
  children: ReactNode;
  className?: string;
  strength?: number;
}

export function Magnetic({ children, className, strength = 0.3 }: MagneticProps) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springConfig = { damping: 15, stiffness: 150 };
  const xSpring = useSpring(x, springConfig);
  const ySpring = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;

    x.set((e.clientX - centerX) * strength);
    y.set((e.clientY - centerY) * strength);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{ x: xSpring, y: ySpring }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
```

### Composant TextReveal (révélation caractère par caractère)

```tsx
// components/ui/TextReveal.tsx
'use client';

import { motion, useInView, Variants } from 'framer-motion';
import { useRef } from 'react';

interface TextRevealProps {
  text: string;
  className?: string;
  delay?: number;
}

export function TextReveal({ text, className, delay = 0 }: TextRevealProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  const container: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.03, delayChildren: delay },
    },
  };

  const child: Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', damping: 12, stiffness: 200 },
    },
  };

  return (
    <motion.span
      ref={ref}
      variants={container}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      className={className}
    >
      {text.split('').map((char, i) => (
        <motion.span key={i} variants={child} className="inline-block">
          {char === ' ' ? '\u00A0' : char}
        </motion.span>
      ))}
    </motion.span>
  );
}
```

### Composant ParallaxImage

```tsx
// components/ui/ParallaxImage.tsx
'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import Image from 'next/image';

interface ParallaxImageProps {
  src: string;
  alt: string;
  className?: string;
  speed?: number;
}

export function ParallaxImage({ src, alt, className, speed = 0.5 }: ParallaxImageProps) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], ['0%', `${speed * 100}%`]);

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <motion.div style={{ y }} className="relative w-full h-[120%] -top-[10%]">
        <Image src={src} alt={alt} fill className="object-cover" />
      </motion.div>
    </div>
  );
}
```

---

## 🖼️ Stratégie Images

### Types d'Images à Utiliser

```
┌─────────────────────────────────────────────────────────────────┐
│                    CATÉGORIES D'IMAGES                         │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  🌍 AFRIQUE MODERNE                                            │
│  ├── Skylines africains (Lagos, Nairobi, Johannesburg)         │
│  ├── Bureaux modernes africains                                │
│  ├── Professionnels africains en réunion                       │
│  ├── Tech hubs africains                                       │
│  └── Infrastructure numérique                                  │
│                                                                 │
│  🔐 CYBERSÉCURITÉ                                              │
│  ├── Visualisations de données abstraites                      │
│  ├── Shields, locks, protection visuals                        │
│  ├── Code/matrix backgrounds                                   │
│  ├── Network connections                                       │
│  └── SOC/Control rooms                                         │
│                                                                 │
│  💼 BUSINESS & GOVERNANCE                                      │
│  ├── Boardrooms                                                │
│  ├── Strategic meetings                                        │
│  ├── Documents/contracts                                       │
│  ├── Charts/dashboards                                         │
│  └── Handshakes/partnerships                                   │
│                                                                 │
│  ✨ ABSTRAITS & PATTERNS                                       │
│  ├── Geometric patterns (inspiration africaine subtile)        │
│  ├── Tech gradients                                            │
│  ├── Particle effects                                          │
│  ├── Grid patterns                                             │
│  └── Light effects / lens flares                               │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Sources d'Images Recommandées

| Source | Type | Usage |
|--------|------|-------|
| **Unsplash** | Photos gratuites | Héros, backgrounds |
| **Pexels** | Photos/Vidéos gratuites | Sections, témoignages |
| **Freepik** | Illustrations | Icônes, patterns |
| **Midjourney/DALL-E** | IA générée | Visuels uniques cyber |
| **LottieFiles** | Animations | Micro-interactions |
| **Rive** | Animations interactives | Hero animations |

### Traitement des Images

```tsx
// components/ui/OptimizedImage.tsx
'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState } from 'react';

interface OptimizedImageProps {
  src: string;
  alt: string;
  fill?: boolean;
  width?: number;
  height?: number;
  className?: string;
  overlay?: 'dark' | 'red' | 'gradient' | 'none';
  hover?: boolean;
}

const overlayStyles = {
  dark: 'bg-black/50',
  red: 'bg-gradient-to-t from-red-950/80 to-transparent',
  gradient: 'bg-gradient-to-t from-black-950 via-transparent to-transparent',
  none: '',
};

export function OptimizedImage({
  src,
  alt,
  fill = false,
  width,
  height,
  className,
  overlay = 'none',
  hover = true,
}: OptimizedImageProps) {
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <motion.div
      className={`relative overflow-hidden ${className}`}
      whileHover={hover ? { scale: 1.02 } : undefined}
      transition={{ duration: 0.4 }}
    >
      {/* Skeleton loader */}
      {!isLoaded && (
        <div className="absolute inset-0 bg-black-900 animate-pulse" />
      )}

      {/* Image */}
      <Image
        src={src}
        alt={alt}
        fill={fill}
        width={!fill ? width : undefined}
        height={!fill ? height : undefined}
        className={`object-cover transition-opacity duration-500 ${
          isLoaded ? 'opacity-100' : 'opacity-0'
        } ${hover ? 'group-hover:scale-110 transition-transform duration-700' : ''}`}
        onLoad={() => setIsLoaded(true)}
      />

      {/* Overlay */}
      {overlay !== 'none' && (
        <div className={`absolute inset-0 ${overlayStyles[overlay]}`} />
      )}
    </motion.div>
  );
}
```

### Hero avec Vidéo Background

```tsx
// components/sections/HeroVideo.tsx
'use client';

import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { fadeInUp, staggerContainer } from '@/lib/animations';

export function HeroVideo() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/videos/cyber-background.mp4" type="video/mp4" />
        </video>
        {/* Overlay sombre */}
        <div className="absolute inset-0 bg-gradient-to-r from-black-950 via-black-950/90 to-transparent" />
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-3xl"
        >
          {/* ... contenu ... */}
        </motion.div>
      </div>

      {/* Animated particles overlay */}
      <div className="absolute inset-0 z-5 pointer-events-none">
        {/* Particules via canvas ou CSS */}
      </div>
    </section>
  );
}
```

---

## 🧱 Composants UI

### Button

```tsx
// components/ui/Button.tsx
'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';
import { Loader2 } from 'lucide-react';
import { forwardRef } from 'react';

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  isLoading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const variants = {
  primary: `
    bg-red-600 text-white
    hover:bg-red-500
    shadow-lg shadow-red-600/25
    hover:shadow-xl hover:shadow-red-600/30
  `,
  secondary: `
    bg-white text-black-950
    hover:bg-gray-100
    shadow-lg
  `,
  outline: `
    bg-transparent text-white
    border-2 border-white/20
    hover:border-red-500 hover:text-red-500
  `,
  ghost: `
    bg-transparent text-gray-400
    hover:bg-white/5 hover:text-white
  `,
  danger: `
    bg-red-900/50 text-red-400
    border border-red-800
    hover:bg-red-900 hover:text-red-300
  `,
};

const sizes = {
  sm: 'px-4 py-2 text-sm gap-1.5',
  md: 'px-6 py-3 text-base gap-2',
  lg: 'px-8 py-4 text-lg gap-2.5',
  xl: 'px-10 py-5 text-xl gap-3',
};

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({
    variant = 'primary',
    size = 'md',
    isLoading,
    leftIcon,
    rightIcon,
    children,
    className,
    disabled,
    ...props
  }, ref) => {
    return (
      <motion.button
        ref={ref}
        whileHover={{ scale: disabled ? 1 : 1.02 }}
        whileTap={{ scale: disabled ? 1 : 0.98 }}
        disabled={disabled || isLoading}
        className={cn(
          'relative inline-flex items-center justify-center',
          'font-semibold rounded-xl',
          'transition-all duration-200',
          'focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-black-950',
          'disabled:opacity-50 disabled:cursor-not-allowed',
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {isLoading && (
          <Loader2 className="w-4 h-4 animate-spin mr-2" />
        )}
        {!isLoading && leftIcon}
        {children}
        {!isLoading && rightIcon}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';
```

### Card avec effet Glow

```tsx
// components/ui/Card.tsx
'use client';

import { motion, HTMLMotionProps } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CardProps extends HTMLMotionProps<'div'> {
  variant?: 'default' | 'glow' | 'glass' | 'bordered';
  hover?: boolean;
}

const cardVariants = {
  default: `
    bg-black-900/80
    border border-white/5
  `,
  glow: `
    bg-black-900/80
    border border-red-500/20
    shadow-lg shadow-red-500/5
  `,
  glass: `
    bg-white/5
    backdrop-blur-xl
    border border-white/10
  `,
  bordered: `
    bg-transparent
    border-2 border-white/10
  `,
};

export function Card({
  variant = 'default',
  hover = true,
  children,
  className,
  ...props
}: CardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={hover ? {
        y: -8,
        borderColor: 'rgba(220, 38, 38, 0.3)',
        boxShadow: '0 20px 40px rgba(220, 38, 38, 0.1)'
      } : undefined}
      transition={{ duration: 0.3 }}
      className={cn(
        'rounded-2xl p-6 md:p-8',
        'transition-all duration-300',
        cardVariants[variant],
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
}
```

### ServiceCard Premium

```tsx
// components/ui/ServiceCard.tsx
'use client';

import { motion } from 'framer-motion';
import { LucideIcon, ArrowRight } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features?: string[];
  href?: string;
  color?: 'red' | 'blue' | 'white';
}

const colorVariants = {
  red: {
    icon: 'from-red-600 to-red-700',
    border: 'group-hover:border-red-500/50',
    glow: 'bg-red-500/20',
    accent: 'bg-red-500',
  },
  blue: {
    icon: 'from-blue-600 to-blue-700',
    border: 'group-hover:border-blue-500/50',
    glow: 'bg-blue-500/20',
    accent: 'bg-blue-500',
  },
  white: {
    icon: 'from-white to-gray-200',
    border: 'group-hover:border-white/50',
    glow: 'bg-white/20',
    accent: 'bg-white',
  },
};

export function ServiceCard({
  icon: Icon,
  title,
  description,
  features,
  href = '#',
  color = 'red'
}: ServiceCardProps) {
  const colors = colorVariants[color];

  return (
    <Link href={href}>
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        whileHover={{ y: -12 }}
        transition={{ duration: 0.4 }}
        className={cn(
          'group relative overflow-hidden rounded-2xl',
          'bg-gradient-to-b from-black-900 to-black-950',
          'border border-white/5',
          'p-8',
          'cursor-pointer',
          colors.border
        )}
      >
        {/* Background glow */}
        <div className={cn(
          'absolute -top-24 -right-24 w-48 h-48 rounded-full blur-3xl',
          'opacity-0 group-hover:opacity-100 transition-opacity duration-500',
          colors.glow
        )} />

        {/* Icon */}
        <motion.div
          className={cn(
            'relative w-16 h-16 rounded-2xl mb-6',
            'bg-gradient-to-br',
            colors.icon,
            'flex items-center justify-center',
            'shadow-lg'
          )}
          whileHover={{ rotate: 5, scale: 1.1 }}
        >
          <Icon className="w-8 h-8 text-white" />
        </motion.div>

        {/* Content */}
        <h3 className="relative text-2xl font-bold text-white mb-3">
          {title}
        </h3>

        <p className="relative text-gray-400 mb-6 leading-relaxed">
          {description}
        </p>

        {/* Features */}
        {features && (
          <ul className="relative space-y-3 mb-6">
            {features.map((feature, i) => (
              <motion.li
                key={i}
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center text-sm text-gray-300"
              >
                <span className={cn('w-1.5 h-1.5 rounded-full mr-3', colors.accent)} />
                {feature}
              </motion.li>
            ))}
          </ul>
        )}

        {/* Arrow */}
        <div className="relative flex items-center text-gray-500 group-hover:text-red-500 transition-colors">
          <span className="text-sm font-medium mr-2">En savoir plus</span>
          <motion.div
            initial={{ x: 0 }}
            whileHover={{ x: 5 }}
          >
            <ArrowRight className="w-4 h-4" />
          </motion.div>
        </div>

        {/* Bottom accent line */}
        <motion.div
          className={cn(
            'absolute bottom-0 left-0 right-0 h-1',
            'bg-gradient-to-r from-transparent via-red-500 to-transparent',
            'opacity-0 group-hover:opacity-100'
          )}
          initial={{ scaleX: 0 }}
          whileHover={{ scaleX: 1 }}
          transition={{ duration: 0.3 }}
        />
      </motion.div>
    </Link>
  );
}
```

### Hero Section Spectaculaire

```tsx
// components/sections/Hero.tsx
'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { TextReveal } from '@/components/ui/TextReveal';
import { Magnetic } from '@/components/ui/Magnetic';
import { ArrowRight, Shield, Lock, Zap } from 'lucide-react';
import { fadeInUp, staggerContainer, float, glowPulse } from '@/lib/animations';

export function Hero() {
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 500], [0, 150]);
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-black-950">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
            `,
            backgroundSize: '100px 100px'
          }}
        />

        {/* Gradient orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.5, 0.3]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-1/4 -left-64 w-[600px] h-[600px] bg-red-600/20 rounded-full blur-[150px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.4, 0.2]
          }}
          transition={{ duration: 10, repeat: Infinity }}
          className="absolute bottom-0 right-0 w-[800px] h-[800px] bg-blue-600/10 rounded-full blur-[150px]"
        />

        {/* Floating elements */}
        <motion.div
          variants={float}
          animate="animate"
          className="absolute top-1/4 right-1/4 w-4 h-4 bg-red-500 rounded-full blur-sm"
        />
        <motion.div
          variants={float}
          animate="animate"
          style={{ animationDelay: '1s' }}
          className="absolute top-1/3 right-1/3 w-2 h-2 bg-blue-500 rounded-full blur-sm"
        />
      </div>

      {/* Main Content */}
      <motion.div style={{ y, opacity }} className="container mx-auto px-6 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          animate="visible"
          className="max-w-5xl"
        >
          {/* Badge */}
          <motion.div variants={fadeInUp} className="mb-8">
            <motion.span
              className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-red-600/10 border border-red-500/30 text-red-400 text-sm font-medium"
              variants={glowPulse}
              animate="animate"
            >
              <Shield className="w-4 h-4" />
              Gouvernance • Risques • Conformité
            </motion.span>
          </motion.div>

          {/* Main Headline */}
          <motion.h1
            variants={fadeInUp}
            className="text-5xl sm:text-6xl lg:text-7xl xl:text-8xl font-bold text-white leading-[0.95] mb-8"
          >
            <TextReveal text="Construire la" className="block" />
            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-red-400 to-red-600">
              confiance numérique
            </span>
            <TextReveal text="en Afrique" className="block" delay={0.5} />
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            variants={fadeInUp}
            className="text-xl md:text-2xl text-gray-400 mb-10 max-w-2xl leading-relaxed"
          >
            Cabinet de conseil indépendant en <span className="text-white">GRC</span>,
            <span className="text-white"> identité numérique</span> et
            <span className="text-white"> souveraineté numérique</span>.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row gap-4"
          >
            <Magnetic>
              <Button size="lg" rightIcon={<ArrowRight className="w-5 h-5" />}>
                Demander un diagnostic
              </Button>
            </Magnetic>
            <Magnetic>
              <Button variant="outline" size="lg">
                Découvrir nos offres
              </Button>
            </Magnetic>
          </motion.div>

          {/* Stats inline */}
          <motion.div
            variants={fadeInUp}
            className="mt-20 grid grid-cols-3 gap-8 pt-10 border-t border-white/10"
          >
            {[
              { value: '95%', label: 'Incidents liés à l\'humain' },
              { value: '11', label: 'Pays OHADA couverts' },
              { value: '5000+', label: 'Professionnels référencés' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
              >
                <div className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-red-600">
                  {stat.value}
                </div>
                <div className="text-sm text-gray-500 mt-1">{stat.label}</div>
              </motion.div>
            ))}
          </motion.div>
        </motion.div>
      </motion.div>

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
          className="flex flex-col items-center gap-2 text-gray-500"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <div className="w-6 h-10 rounded-full border-2 border-gray-700 flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-red-500"
            />
          </div>
        </motion.div>
      </motion.div>

      {/* Corner decoration */}
      <div className="absolute top-0 right-0 w-1/3 h-1/3 bg-gradient-to-bl from-red-600/5 to-transparent" />
      <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-gradient-to-tr from-blue-600/5 to-transparent" />
    </section>
  );
}
```

### Stats Section avec Compteurs Animés

```tsx
// components/sections/Stats.tsx
'use client';

import { motion, useInView, useMotionValue, useSpring } from 'framer-motion';
import { useRef, useEffect } from 'react';
import { staggerContainer, fadeInUp } from '@/lib/animations';

interface StatItem {
  value: number;
  suffix?: string;
  prefix?: string;
  label: string;
  description?: string;
}

const stats: StatItem[] = [
  {
    value: 95,
    suffix: '%',
    label: 'Incidents cyber',
    description: 'Liés à l\'erreur humaine'
  },
  {
    value: 5000,
    suffix: '+',
    label: 'Professionnels',
    description: 'Dans l\'annuaire eVodoun'
  },
  {
    value: 11,
    label: 'Pays couverts',
    description: 'Dans l\'espace OHADA'
  },
  {
    value: 43,
    suffix: '%',
    label: 'Entreprises',
    description: 'Forment leurs employés'
  },
];

function AnimatedCounter({
  value,
  suffix = '',
  prefix = ''
}: {
  value: number;
  suffix?: string;
  prefix?: string;
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const motionValue = useMotionValue(0);
  const springValue = useSpring(motionValue, { duration: 3000 });

  useEffect(() => {
    if (isInView) {
      motionValue.set(value);
    }
  }, [isInView, value, motionValue]);

  useEffect(() => {
    const unsubscribe = springValue.on('change', (latest) => {
      if (ref.current) {
        (ref.current as HTMLSpanElement).textContent =
          prefix + Math.round(latest).toLocaleString() + suffix;
      }
    });
    return unsubscribe;
  }, [springValue, suffix, prefix]);

  return (
    <span
      ref={ref}
      className="text-5xl md:text-6xl lg:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-300"
    >
      {prefix}0{suffix}
    </span>
  );
}

export function Stats() {
  return (
    <section className="py-32 bg-black-950 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-red-600/5 via-transparent to-blue-600/5" />

      {/* Red accent line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent" />

      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          {/* Section header */}
          <motion.div variants={fadeInUp} className="text-center mb-20">
            <span className="text-red-500 font-semibold uppercase tracking-wider text-sm">
              Chiffres clés
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mt-4">
              L'impact en chiffres
            </h2>
          </motion.div>

          {/* Stats grid */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                variants={fadeInUp}
                className="relative text-center p-8 group"
              >
                {/* Hover effect */}
                <div className="absolute inset-0 bg-gradient-to-b from-red-600/0 to-red-600/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

                {/* Counter */}
                <AnimatedCounter
                  value={stat.value}
                  suffix={stat.suffix}
                  prefix={stat.prefix}
                />

                {/* Label */}
                <div className="mt-4 text-lg font-semibold text-white">
                  {stat.label}
                </div>

                {/* Description */}
                {stat.description && (
                  <div className="mt-1 text-sm text-gray-500">
                    {stat.description}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Bottom accent line */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-500 to-transparent" />
    </section>
  );
}
```

---

## 📐 Layouts & Patterns

### Navigation Header

```tsx
// components/layout/Header.tsx
'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { Menu, X, ChevronDown, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { cn } from '@/lib/utils';

const navigation = [
  { name: 'Le Cabinet', href: '/cabinet' },
  {
    name: 'Nos Offres',
    href: '/offres',
    children: [
      { name: 'GRC', href: '/offres/grc', description: 'Gouvernance, Risques, Conformité' },
      { name: 'Identité Numérique', href: '/offres/identite', description: 'Stratégies et gouvernance' },
      { name: 'Signature Électronique', href: '/offres/signature', description: 'Services de confiance' },
      { name: 'Cybersécurité', href: '/offres/cyber', description: 'Protection et résilience' },
    ]
  },
  { name: 'Secteurs', href: '/secteurs' },
  { name: 'Publications', href: '/publications' },
  { name: 'Contact', href: '/contact' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
        isScrolled
          ? 'bg-black-950/90 backdrop-blur-xl border-b border-white/5 py-4'
          : 'bg-transparent py-6'
      )}
    >
      <div className="container mx-auto px-6">
        <nav className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <motion.div
              whileHover={{ scale: 1.05, rotate: 5 }}
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-red-600 to-red-700 flex items-center justify-center shadow-lg shadow-red-600/25"
            >
              <span className="text-white font-bold text-xl">N</span>
            </motion.div>
            <div className="hidden sm:block">
              <div className="text-white font-bold text-lg group-hover:text-red-400 transition-colors">
                Nyquist-Shannon
              </div>
              <div className="text-gray-500 text-xs">
                GRC & Confiance Numérique
              </div>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <div
                key={item.name}
                className="relative"
                onMouseEnter={() => item.children && setActiveDropdown(item.name)}
                onMouseLeave={() => setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    'flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-lg',
                    'text-gray-300 hover:text-white hover:bg-white/5',
                    'transition-all duration-200'
                  )}
                >
                  {item.name}
                  {item.children && (
                    <ChevronDown className={cn(
                      'w-4 h-4 transition-transform duration-200',
                      activeDropdown === item.name && 'rotate-180'
                    )} />
                  )}
                </Link>

                {/* Dropdown */}
                <AnimatePresence>
                  {item.children && activeDropdown === item.name && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.2 }}
                      className="absolute top-full left-0 mt-2 w-72 p-2 rounded-2xl bg-black-900 border border-white/10 shadow-2xl"
                    >
                      {item.children.map((child) => (
                        <Link
                          key={child.name}
                          href={child.href}
                          className="flex flex-col p-3 rounded-xl hover:bg-white/5 transition-colors group/item"
                        >
                          <span className="text-white font-medium group-hover/item:text-red-400 transition-colors">
                            {child.name}
                          </span>
                          <span className="text-gray-500 text-sm">
                            {child.description}
                          </span>
                        </Link>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-3">
            <Button variant="ghost" size="sm">
              Diagnostic gratuit
            </Button>
            <Button size="sm" rightIcon={<ArrowRight className="w-4 h-4" />}>
              Contact
            </Button>
          </div>

          {/* Mobile Menu Button */}
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            className="lg:hidden p-2 text-white rounded-lg hover:bg-white/5"
          >
            {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </nav>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-black-950 border-t border-white/5"
          >
            <div className="container mx-auto px-6 py-6 space-y-4">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsMobileOpen(false)}
                  className="block py-3 text-lg text-gray-300 hover:text-white transition-colors"
                >
                  {item.name}
                </Link>
              ))}
              <div className="pt-4 flex flex-col gap-3">
                <Button variant="outline" className="w-full">
                  Diagnostic gratuit
                </Button>
                <Button className="w-full">
                  Contact
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
```

---

## 💡 Règles de Cohérence

### Hiérarchie Visuelle

```
┌─────────────────────────────────────────────────────────────────┐
│                    HIÉRARCHIE DES COULEURS                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  🔴 ROUGE (#dc2626)                                            │
│  └── CTAs principaux, accents importants, alertes              │
│                                                                 │
│  ⚪ BLANC (#ffffff)                                             │
│  └── Titres, texte principal, éléments de focus                │
│                                                                 │
│  🔵 BLEU (#3b82f6)                                              │
│  └── Éléments tech, liens secondaires, accents subtils         │
│                                                                 │
│  ⚫ NOIR (#0a0a0a)                                               │
│  └── Fonds, containers                                         │
│                                                                 │
│  🩶 GRIS (#71717a)                                               │
│  └── Texte secondaire, descriptions, placeholders              │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

### Règles d'Animation

| Contexte | Animation | Durée |
|----------|-----------|-------|
| Hover boutons | Scale + Glow | 200ms |
| Hover cards | Lift + Shadow | 300ms |
| Scroll reveal | FadeInUp | 600ms |
| Page transition | Fade + Slide | 500ms |
| Loader | Spin | Infini |
| Stats counter | Spring | 2000ms |
| Text reveal | Stagger | 30ms/char |

### Checklist Design

- [ ] Contraste minimum 4.5:1 (texte)
- [ ] Tous les éléments interactifs ont un état hover
- [ ] Animations smooth (60fps)
- [ ] Pas plus de 3 couleurs d'accent par section
- [ ] Espacement cohérent (multiples de 4px)
- [ ] Images avec lazy loading
- [ ] Responsive testé: 320px, 768px, 1024px, 1440px, 1920px

---

## 📱 Breakpoints

```css
/* Mobile first */
/* Default: < 640px (mobile) */

@media (min-width: 640px) { /* sm - Landscape phones */ }
@media (min-width: 768px) { /* md - Tablets */ }
@media (min-width: 1024px) { /* lg - Laptops */ }
@media (min-width: 1280px) { /* xl - Desktops */ }
@media (min-width: 1536px) { /* 2xl - Large screens */ }
```

---

## 🎯 Résumé Exécutif

| Attribut | Valeur |
|----------|--------|
| **Fond principal** | Noir profond (#0a0a0a) |
| **Accent primaire** | Rouge (#dc2626) |
| **Accent secondaire** | Bleu (#3b82f6) |
| **Texte principal** | Blanc (#ffffff) |
| **Texte secondaire** | Gris (#71717a) |
| **Police display** | Space Grotesk |
| **Police body** | Inter |
| **Style** | Bold, Dynamique, Premium |
| **Animations** | Riches et fluides |

---

*Design Brain v2.0 — Nyquist-Shannon*
*Direction artistique: Bold & Powerful*
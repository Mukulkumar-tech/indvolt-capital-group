"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type RevealVariant = "fadeUp" | "fadeLeft" | "fadeRight" | "scaleIn" | "zoomIn" | "blur";

const variants: Record<RevealVariant, Variants> = {
  fadeUp: {
    hidden: { opacity: 0, y: 34 },
    show: { opacity: 1, y: 0 }
  },
  fadeLeft: {
    hidden: { opacity: 0, x: 42 },
    show: { opacity: 1, x: 0 }
  },
  fadeRight: {
    hidden: { opacity: 0, x: -42 },
    show: { opacity: 1, x: 0 }
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.92 },
    show: { opacity: 1, scale: 1 }
  },
  zoomIn: {
    hidden: { opacity: 0, scale: 1.08 },
    show: { opacity: 1, scale: 1 }
  },
  blur: {
    hidden: { opacity: 0, y: 26, filter: "blur(18px)" },
    show: { opacity: 1, y: 0, filter: "blur(0px)" }
  }
};

export function Reveal({
  children,
  className,
  delay = 0,
  variant = "fadeUp",
  once = true
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  variant?: RevealVariant;
  once?: boolean;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once, amount: 0.18 }}
      variants={variants[variant]}
      transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay }}
    >
      {children}
    </motion.div>
  );
}

export function Stagger({
  children,
  className,
  delayChildren = 0.1
}: {
  children: ReactNode;
  className?: string;
  delayChildren?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.14 }}
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.1,
            delayChildren
          }
        }
      }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className,
  variant = "fadeUp"
}: {
  children: ReactNode;
  className?: string;
  variant?: RevealVariant;
}) {
  return (
    <motion.div
      className={cn(className)}
      variants={variants[variant]}
      transition={{ duration: 0.76, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function TextReveal({ text, className }: { text: string; className?: string }) {
  const words = text.split(" ");

  return (
    <motion.span
      className={cn("inline-flex flex-wrap overflow-hidden", className)}
      initial="hidden"
      animate="show"
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.055,
            delayChildren: 0.34
          }
        }
      }}
      aria-label={text}
    >
      {words.map((word, index) => (
        <motion.span
          className="mr-[0.24em] inline-block"
          key={`${word}-${index}`}
          variants={{
            hidden: { y: "112%", opacity: 0, filter: "blur(10px)" },
            show: { y: "0%", opacity: 1, filter: "blur(0px)" }
          }}
          transition={{ duration: 0.72, ease: [0.22, 1, 0.36, 1] }}
          aria-hidden="true"
        >
          {word}
        </motion.span>
      ))}
    </motion.span>
  );
}

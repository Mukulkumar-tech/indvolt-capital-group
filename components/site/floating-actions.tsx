"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUp, MessageCircle } from "lucide-react";

export function FloatingActions() {
  const { scrollY } = useScroll();
  const opacity = useTransform(scrollY, [0, 520], [0, 1]);

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col gap-3 sm:bottom-7 sm:right-7">
      <motion.a
        href="https://wa.me/919999999999"
        target="_blank"
        rel="noreferrer"
        className="grid size-12 place-items-center rounded-full bg-[#25D366] text-white shadow-luxury transition hover:-translate-y-1"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="size-5" />
      </motion.a>
      <motion.button
        type="button"
        className="grid size-12 place-items-center rounded-full bg-navy text-white shadow-luxury transition hover:-translate-y-1"
        style={{ opacity }}
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll to top"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.96 }}
      >
        <ArrowUp className="size-5" />
      </motion.button>
    </div>
  );
}

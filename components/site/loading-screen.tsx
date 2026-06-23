"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";

export function LoadingScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = window.setTimeout(() => setVisible(false), 1150);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          className="fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-navy text-white"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.65, ease: "easeInOut" } }}
        >
          <motion.div
            className="absolute inset-x-0 top-0 h-px gold-gradient"
            initial={{ scaleX: 0, transformOrigin: "left" }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.div
            className="text-center"
            initial={{ y: 20, opacity: 0, filter: "blur(12px)" }}
            animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="mx-auto mb-5 grid size-16 place-items-center rounded-full border border-gold/40 bg-white/8 font-serif text-2xl text-gold">
              IV
            </div>
            <p className="text-xs font-semibold uppercase tracking-[0.38em] text-white/64">IndVolt Capital Group</p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

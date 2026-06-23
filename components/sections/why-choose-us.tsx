"use client";

import { motion } from "framer-motion";
import { Stagger, StaggerItem } from "@/components/animations/reveal";
import { SectionHeading } from "@/components/sections/section-heading";
import { reasons } from "@/lib/data";

export function WhyChooseUs() {
  return (
    <section className="section-padding relative overflow-hidden bg-navy text-white">
      <div className="noise-overlay" />
      <div className="absolute right-0 top-0 h-96 w-96 rounded-full bg-gold/16 blur-3xl" />
      <div className="site-container relative z-10">
        <SectionHeading
          eyebrow="Why Choose Us"
          title="Premium access is only valuable when paired with uncompromising discipline."
          description="IndVolt blends market intelligence, legal care, and post-acquisition stewardship into one refined investor experience."
          tone="dark"
        />
        <Stagger className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {reasons.map((reason) => {
            const Icon = reason.icon;
            return (
              <StaggerItem key={reason.title} variant="blur">
                <motion.article
                  className="dark-glass group h-full rounded-lg p-7"
                  whileHover={{ y: -8 }}
                  transition={{ duration: 0.35 }}
                >
                  <div className="grid size-14 place-items-center rounded-[8px] border border-gold/20 bg-gold/10 text-gold transition group-hover:scale-105">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="mt-7 font-serif text-2xl font-semibold text-white">{reason.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-white/62">{reason.description}</p>
                </motion.article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

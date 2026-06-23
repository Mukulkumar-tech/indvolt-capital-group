"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Stagger, StaggerItem } from "@/components/animations/reveal";
import { SectionHeading } from "@/components/sections/section-heading";
import { categories } from "@/lib/data";

export function InvestmentCategories() {
  return (
    <section className="section-padding relative overflow-hidden bg-ivory">
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-gold/12 blur-3xl" />
      <div className="site-container relative z-10">
        <SectionHeading
          eyebrow="Investment Categories"
          title="A sophisticated real asset universe, shaped around investor intent."
          description="From income-producing rental portfolios to scarcity-led villas and smart-city mandates, each category is underwritten with a clear thesis."
        />
        <Stagger className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => {
            const Icon = category.icon;
            return (
              <StaggerItem key={category.title}>
                <motion.article
                  className="group relative h-full overflow-hidden rounded-[8px] border border-navy/8 bg-white p-7 shadow-sm"
                  whileHover={{ y: -8, scale: 1.01 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                >
                  <span className="absolute right-5 top-5 opacity-0 transition group-hover:opacity-100">
                    <ArrowUpRight className="size-5 text-gold" />
                  </span>
                  <div className="grid size-14 place-items-center rounded-[8px] bg-navy text-gold shadow-luxury">
                    <Icon className="size-6" />
                  </div>
                  <h3 className="mt-7 font-serif text-2xl font-semibold text-navy">{category.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-charcoal/62">{category.description}</p>
                  <div className="mt-7 h-px w-full bg-gradient-to-r from-gold/70 via-navy/10 to-transparent" />
                </motion.article>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

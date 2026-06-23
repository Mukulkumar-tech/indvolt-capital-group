"use client";

import { motion } from "framer-motion";
import { SectionHeading } from "@/components/sections/section-heading";
import { processSteps } from "@/lib/data";

export function InvestmentProcess() {
  return (
    <section id="process" className="section-padding bg-ivory">
      <div className="site-container">
        <SectionHeading
          eyebrow="Investment Process"
          title="A clear path from first conversation to managed portfolio outcomes."
          description="Every stage is designed to reduce uncertainty, align decisions, and keep capital moving through a transparent framework."
        />
        <div className="relative mt-16">
          <div className="absolute left-6 top-0 hidden h-full w-px bg-navy/10 lg:left-1/2 lg:block" />
          <motion.div
            className="absolute left-6 top-0 hidden w-px origin-top bg-gold lg:left-1/2 lg:block"
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 1.4, ease: [0.22, 1, 0.36, 1] }}
            style={{ height: "100%" }}
          />
          <div className="space-y-8">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              const left = index % 2 === 0;
              return (
                <motion.article
                  key={step.title}
                  className={`relative grid items-center gap-6 lg:grid-cols-2 ${left ? "" : "lg:[&>div:first-child]:col-start-2"}`}
                  initial={{ opacity: 0, y: 32, filter: "blur(14px)" }}
                  whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                  viewport={{ once: true, amount: 0.24 }}
                  transition={{ duration: 0.75, delay: index * 0.05 }}
                >
                  <div className={left ? "lg:pr-16" : "lg:pl-16"}>
                    <div className="rounded-[8px] border border-navy/8 bg-white p-6 shadow-luxury">
                      <div className="flex items-center gap-4">
                        <span className="grid size-14 place-items-center rounded-[8px] bg-navy text-gold">
                          <Icon className="size-6" />
                        </span>
                        <div>
                          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gold">Step {index + 1}</p>
                          <h3 className="mt-1 font-serif text-2xl font-semibold text-navy">{step.title}</h3>
                        </div>
                      </div>
                      <p className="mt-5 text-sm leading-7 text-charcoal/62">{step.body}</p>
                    </div>
                  </div>
                  <span className="absolute left-1/2 top-1/2 hidden size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-ivory bg-gold shadow-gold lg:block" />
                </motion.article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

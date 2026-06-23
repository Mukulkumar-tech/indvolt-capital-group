"use client";

import { motion } from "framer-motion";
import CountUp from "react-countup";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/reveal";
import { stats } from "@/lib/data";

export function StatisticsSection() {
  return (
    <section className="relative overflow-hidden bg-white py-16">
      <div className="site-container">
        <div className="relative overflow-hidden rounded-[8px] bg-navy p-6 text-white shadow-luxury sm:p-10 lg:p-12">
          <div className="noise-overlay" />
          <motion.div
            className="absolute -right-16 -top-16 size-72 rounded-full bg-gold/20 blur-3xl"
            animate={{ scale: [1, 1.12, 1], opacity: [0.35, 0.6, 0.35] }}
            transition={{ duration: 5, repeat: Infinity }}
          />
          <Reveal className="relative z-10 max-w-2xl" variant="fadeRight">
            <p className="text-xs font-semibold uppercase tracking-[0.26em] text-gold">Company Statistics</p>
            <h2 className="mt-4 font-serif text-4xl font-semibold text-balance sm:text-5xl">
              The numbers behind a carefully curated investor platform.
            </h2>
          </Reveal>
          <Stagger className="relative z-10 mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <StaggerItem key={stat.label} variant="scaleIn">
                <div className="rounded-[8px] border border-white/12 bg-white/8 p-6 backdrop-blur-xl">
                  <p className="font-serif text-4xl font-semibold text-white sm:text-5xl">
                    {stat.prefix}
                    <CountUp end={stat.value} duration={2.4} enableScrollSpy scrollSpyOnce />
                    {stat.suffix}
                  </p>
                  <p className="mt-3 text-xs uppercase tracking-[0.2em] text-white/52">{stat.label}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

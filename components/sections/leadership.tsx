"use client";

import { motion } from "framer-motion";
import { Globe2, Mail } from "lucide-react";
import Image from "next/image";
import { Stagger, StaggerItem } from "@/components/animations/reveal";
import { SectionHeading } from "@/components/sections/section-heading";
import { Button } from "@/components/ui/button";
import { leadership } from "@/lib/data";

export function LeadershipSection() {
  return (
    <section className="section-padding bg-ivory">
      <div className="site-container">
        <SectionHeading
          eyebrow="Leadership"
          title="Experienced advisors with a private-capital mindset."
          description="The leadership team brings acquisition discipline, portfolio strategy, and trusted investor communication to every mandate."
        />
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {leadership.map((leader) => (
            <StaggerItem key={leader.name} variant="scaleIn">
              <motion.article
                className="group overflow-hidden rounded-[8px] bg-white shadow-luxury"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.35 }}
              >
                <div className="relative aspect-square overflow-hidden">
                  <Image
                    src={leader.image}
                    alt={leader.name}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/82 via-transparent to-transparent opacity-80" />
                  <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4 text-white">
                    <div>
                      <p className="font-serif text-2xl font-semibold">{leader.name}</p>
                      <p className="mt-1 text-sm text-gold">{leader.role}</p>
                    </div>
                    <div className="flex gap-2">
                      {[Globe2, Mail].map((Icon, index) => (
                        <Button key={index} variant="outline" size="icon" aria-label="Leadership contact">
                          <Icon className="size-4" />
                        </Button>
                      ))}
                    </div>
                  </div>
                </div>
                <p className="p-6 text-sm leading-7 text-charcoal/64">{leader.bio}</p>
              </motion.article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

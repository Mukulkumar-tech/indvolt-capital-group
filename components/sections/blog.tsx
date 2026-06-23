"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Image from "next/image";
import { Stagger, StaggerItem } from "@/components/animations/reveal";
import { SectionHeading } from "@/components/sections/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { blogPosts } from "@/lib/data";

export function BlogSection() {
  return (
    <section id="blog" className="section-padding bg-white">
      <div className="site-container">
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
          <SectionHeading
            align="left"
            eyebrow="Insights"
            title="Market intelligence for confident real estate allocation."
            description="Research notes, investment frameworks, and future-city signals for premium property investors."
            className="mx-0"
          />
          <Button variant="ghost" className="justify-self-start lg:justify-self-end">
            View All Insights <ArrowRight className="size-4" />
          </Button>
        </div>
        <Stagger className="mt-12 grid gap-6 md:grid-cols-3">
          {blogPosts.map((post) => (
            <StaggerItem key={post.title} variant="fadeUp">
              <motion.article
                className="group overflow-hidden rounded-[8px] border border-navy/8 bg-white shadow-sm"
                whileHover={{ y: -8 }}
                transition={{ duration: 0.35 }}
              >
                <div className="relative aspect-[1.45] overflow-hidden">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover transition duration-700 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/72 to-transparent" />
                  <Badge className="absolute left-4 top-4 border-white/16 bg-white/14 text-white backdrop-blur-xl">
                    {post.category}
                  </Badge>
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-2xl font-semibold leading-tight text-navy">{post.title}</h3>
                  <p className="mt-3 text-sm leading-7 text-charcoal/62">{post.excerpt}</p>
                  <a
                    className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-navy transition group-hover:text-gold"
                    href="#"
                  >
                    Read More <ArrowRight className="size-4 transition group-hover:translate-x-1" />
                  </a>
                </div>
              </motion.article>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

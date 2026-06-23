"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight, Filter, MapPin, Search } from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/reveal";
import { SectionHeading } from "@/components/sections/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { properties, type Property } from "@/lib/data";
import { cn } from "@/lib/utils";

const filters = ["All", ...Array.from(new Set(properties.map((property) => property.category)))];

function PropertyCard({ property }: { property: Property }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mappedRotateX = useTransform(y, [-0.5, 0.5], [7, -7]);
  const mappedRotateY = useTransform(x, [-0.5, 0.5], [-7, 7]);
  const rotateX = useSpring(mappedRotateX, { stiffness: 120, damping: 18 });
  const rotateY = useSpring(mappedRotateY, { stiffness: 120, damping: 18 });

  return (
    <motion.article
      className="perspective-1000"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        x.set((event.clientX - rect.left) / rect.width - 0.5);
        y.set((event.clientY - rect.top) / rect.height - 0.5);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      <motion.div
        className="preserve-3d group overflow-hidden rounded-[8px] bg-white shadow-luxury"
        style={{ rotateX, rotateY }}
        whileHover={{ y: -8 }}
        transition={{ duration: 0.35 }}
      >
        <div className="relative aspect-[4/3] overflow-hidden">
          <Image
            src={property.image}
            alt={`${property.title} property`}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/86 via-navy/12 to-transparent" />
          <Badge className="absolute left-4 top-4 border-white/18 bg-navy/60 text-gold backdrop-blur-xl">
            {property.roi} ROI
          </Badge>
          <div className="absolute bottom-4 left-4 right-4 rounded-[8px] border border-white/16 bg-white/12 p-4 text-white backdrop-blur-xl">
            <p className="font-serif text-2xl font-semibold">{property.title}</p>
            <div className="mt-2 flex items-center gap-2 text-sm text-white/70">
              <MapPin className="size-4 text-gold" />
              {property.location}
            </div>
          </div>
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-charcoal/44">{property.category}</p>
              <p className="mt-2 font-serif text-3xl font-semibold text-navy">{property.price}</p>
            </div>
            <Button variant="ghost" size="icon" aria-label={`View ${property.title} details`}>
              <ArrowUpRight className="size-5" />
            </Button>
          </div>
          <p className="mt-4 min-h-12 text-sm leading-6 text-charcoal/62">{property.detail}</p>
          <Button className="mt-5 w-full" variant="default">
            View Details
          </Button>
        </div>
      </motion.div>
    </motion.article>
  );
}

export function FeaturedProperties() {
  const [active, setActive] = useState("All");
  const [query, setQuery] = useState("");
  const visible = useMemo(
    () =>
      properties.filter((property) => {
        const matchesFilter = active === "All" || property.category === active;
        const haystack = `${property.title} ${property.location} ${property.category}`.toLowerCase();
        return matchesFilter && haystack.includes(query.toLowerCase());
      }),
    [active, query]
  );

  return (
    <section id="properties" className="section-padding bg-white">
      <div className="site-container">
        <SectionHeading
          eyebrow="Featured Properties"
          title="Curated assets with premium positioning and clear investment logic."
          description="Explore a live-style selection of opportunities across commercial, residential, rental, land, and future-city mandates."
        />
        <Reveal className="mx-auto mt-10 flex max-w-5xl flex-col gap-4 rounded-[8px] border border-navy/8 bg-ivory p-3 shadow-sm lg:flex-row lg:items-center lg:justify-between">
          <div className="flex items-center gap-2 overflow-x-auto p-1">
            <Filter className="hidden size-4 shrink-0 text-gold sm:block" />
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActive(filter)}
                className={cn(
                  "whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold transition",
                  active === filter ? "bg-navy text-white shadow-sm" : "text-navy/60 hover:bg-white hover:text-navy"
                )}
              >
                {filter}
              </button>
            ))}
          </div>
          <label className="relative min-w-64">
            <Search className="absolute left-4 top-1/2 size-4 -translate-y-1/2 text-charcoal/40" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              className="bg-white pl-11"
              placeholder="Search location or asset"
            />
          </label>
        </Reveal>
        <Stagger className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {visible.map((property) => (
            <StaggerItem key={property.title} variant="scaleIn">
              <PropertyCard property={property} />
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

"use client";

import useEmblaCarousel from "embla-carousel-react";
import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import Image from "next/image";
import { useCallback, useEffect } from "react";
import { Reveal } from "@/components/animations/reveal";
import { SectionHeading } from "@/components/sections/section-heading";
import { Button } from "@/components/ui/button";
import { testimonials } from "@/lib/data";

export function TestimonialsSection() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });
  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    const timer = window.setInterval(() => emblaApi.scrollNext(), 4500);
    return () => window.clearInterval(timer);
  }, [emblaApi]);

  return (
    <section className="section-padding overflow-hidden bg-white">
      <div className="site-container">
        <div className="grid items-end gap-6 lg:grid-cols-[1fr_auto]">
          <SectionHeading
            align="left"
            eyebrow="Investor Testimonials"
            title="Trusted by private investors who expect clarity before conviction."
            description="Every engagement is built around trust, candid diligence, and refined execution."
            className="mx-0"
          />
          <Reveal className="flex gap-3 lg:justify-end" variant="fadeLeft">
            <Button variant="ghost" size="icon" onClick={scrollPrev} aria-label="Previous testimonial">
              <ChevronLeft className="size-5" />
            </Button>
            <Button variant="default" size="icon" onClick={scrollNext} aria-label="Next testimonial">
              <ChevronRight className="size-5" />
            </Button>
          </Reveal>
        </div>

        <div className="mt-10 overflow-hidden" ref={emblaRef}>
          <div className="flex">
            {testimonials.map((testimonial) => (
              <div className="min-w-0 flex-[0_0_92%] pl-4 md:flex-[0_0_58%] lg:flex-[0_0_42%]" key={testimonial.name}>
                <motion.article
                  className="glass-panel h-full rounded-[8px] p-7"
                  whileHover={{ y: -6 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="flex items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <Image
                        src={testimonial.image}
                        alt={testimonial.name}
                        width={72}
                        height={72}
                        className="size-16 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-serif text-xl font-semibold text-navy">{testimonial.name}</p>
                        <p className="mt-1 text-sm text-charcoal/52">{testimonial.role}</p>
                      </div>
                    </div>
                    <Quote className="size-8 text-gold/60" />
                  </div>
                  <div className="mt-6 flex gap-1 text-gold">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star className="size-4 fill-current" key={index} />
                    ))}
                  </div>
                  <p className="mt-5 text-base leading-8 text-charcoal/70">“{testimonial.quote}”</p>
                </motion.article>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

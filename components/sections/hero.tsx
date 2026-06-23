"use client";

import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { ArrowRight, CalendarDays, ChevronDown, Sparkles } from "lucide-react";
import Image from "next/image";
import { useLayoutEffect, useRef } from "react";
import CountUp from "react-countup";
import { TextReveal } from "@/components/animations/reveal";
import { MagneticButton } from "@/components/ui/magnetic-button";
import { Button } from "@/components/ui/button";
import { heroStats } from "@/lib/data";

export function HeroSection() {
  const rootRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 80, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 80, damping: 20 });
  const shapeX = useTransform(smoothX, (value) => value * 20);
  const shapeY = useTransform(smoothY, (value) => value * 20);
  const inverseShapeX = useTransform(shapeX, (value) => value * -0.7);
  const inverseShapeY = useTransform(shapeY, (value) => value * -0.7);
  const imageX = useTransform(smoothX, (value) => value * -12);
  const imageY = useTransform(smoothY, (value) => value * -8);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        imageRef.current,
        { scale: 1.14, filter: "brightness(0.76)" },
        { scale: 1.02, filter: "brightness(1)", duration: 2.2, ease: "power3.out" }
      );
      gsap.to(imageRef.current, {
        scale: 1.08,
        duration: 14,
        ease: "sine.inOut",
        repeat: -1,
        yoyo: true
      });
      gsap.fromTo(
        ".hero-stat",
        { y: 34, opacity: 0, filter: "blur(14px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", stagger: 0.13, delay: 0.95, duration: 0.85, ease: "power3.out" }
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={rootRef}
      id="home"
      className="relative min-h-[100svh] overflow-hidden bg-navy text-white"
      onMouseMove={(event) => {
        const rect = event.currentTarget.getBoundingClientRect();
        mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
        mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
      }}
    >
      <motion.div ref={imageRef} className="absolute inset-0" style={{ x: imageX, y: imageY }}>
        <Image
          src="/images/hero-skyline.jpg"
          alt="Luxury city skyline at night"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </motion.div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgb(6_17_31/.92),rgb(11_31_58/.58)_48%,rgb(6_17_31/.82)),linear-gradient(180deg,rgb(0_0_0/.35),rgb(0_0_0/.18)_42%,rgb(6_17_31/.88))]" />
      <div className="noise-overlay" />

      <motion.div
        className="absolute left-[8%] top-[18%] size-52 rounded-full border border-gold/20 bg-gold/8 blur-[1px]"
        style={{ x: shapeX, y: shapeY }}
        animate={{ rotate: 360 }}
        transition={{ duration: 38, repeat: Infinity, ease: "linear" }}
      />
      <motion.div
        className="absolute bottom-[16%] right-[8%] size-40 rounded-[8px] border border-white/15 bg-white/8 backdrop-blur-sm"
        style={{ x: inverseShapeX, y: inverseShapeY }}
        animate={{ rotate: [0, 8, -4, 0], scale: [1, 1.06, 0.98, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="site-container relative z-10 flex min-h-[100svh] items-center pb-24 pt-32">
        <div className="max-w-4xl">
          <motion.div
            className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/16 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-gold backdrop-blur-xl"
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
          >
            <Sparkles className="size-4" />
            Institutional Real Estate Advisory
          </motion.div>
          <h1 className="font-serif text-5xl font-semibold leading-[0.98] tracking-[-0.01em] text-white text-balance sm:text-7xl lg:text-8xl">
            <TextReveal text="Building Wealth Through Real Estate" />
          </h1>
          <motion.p
            className="mt-7 max-w-2xl text-lg leading-8 text-white/72 sm:text-xl"
            initial={{ opacity: 0, y: 24, filter: "blur(12px)" }}
            animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            transition={{ duration: 0.8, delay: 0.82 }}
          >
            Invest in premium properties with confidence.
          </motion.p>
          <motion.div
            className="mt-10 flex flex-col gap-4 sm:flex-row"
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
          >
            <MagneticButton>
              <Button asChild variant="gold" size="lg">
                <a href="#properties">
                  Explore Projects <ArrowRight className="size-4" />
                </a>
              </Button>
            </MagneticButton>
            <MagneticButton>
              <Button asChild variant="outline" size="lg">
                <a href="#contact">
                  <CalendarDays className="size-4" /> Schedule Consultation
                </a>
              </Button>
            </MagneticButton>
          </motion.div>
        </div>
      </div>

      <div
        ref={statsRef}
        className="pointer-events-none absolute inset-x-4 bottom-20 z-20 mx-auto grid max-w-5xl gap-3 sm:grid-cols-3 lg:bottom-12"
      >
        {heroStats.map((stat, index) => (
          <div
            className="hero-stat dark-glass rounded-[8px] px-5 py-4 opacity-0"
            key={stat.label}
            style={{ transform: `translateY(${index * 4}px)` }}
          >
            <p className="font-serif text-3xl font-semibold text-white sm:text-4xl">
              {stat.prefix}
              <CountUp end={stat.value} duration={2.2} enableScrollSpy scrollSpyOnce />
              {stat.suffix}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.22em] text-white/52">{stat.label}</p>
          </div>
        ))}
      </div>

      <motion.a
        href="#about"
        className="absolute bottom-5 left-1/2 z-30 hidden -translate-x-1/2 text-white/58 sm:grid"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 1.6, repeat: Infinity }}
        aria-label="Scroll to about section"
      >
        <ChevronDown className="size-7" />
      </motion.a>
    </section>
  );
}

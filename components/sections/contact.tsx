"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import type { ReactNode } from "react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { Reveal } from "@/components/animations/reveal";
import { SectionHeading } from "@/components/sections/section-heading";
import { Button } from "@/components/ui/button";
import { Input, Textarea } from "@/components/ui/input";
import { cn } from "@/lib/utils";

const schema = z.object({
  name: z.string().min(2, "Please enter your name."),
  email: z.string().email("Please enter a valid email."),
  phone: z.string().min(7, "Please enter a valid phone number."),
  interest: z.string().min(1, "Please choose an investment interest."),
  message: z.string().min(10, "Please share a little more detail.")
});

type ContactValues = z.infer<typeof schema>;

export function ContactSection() {
  const [sent, setSent] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<ContactValues>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      interest: "",
      message: ""
    }
  });

  function onSubmit() {
    setSent(true);
    reset();
    window.setTimeout(() => setSent(false), 4200);
  }

  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-navy text-white">
      <div className="noise-overlay" />
      <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-gold/16 blur-3xl" />
      <div className="site-container relative z-10">
        <SectionHeading
          eyebrow="Contact"
          title="Start with a private consultation."
          description="Share your investment mandate and our advisory team will help frame suitable premium real estate opportunities."
          tone="dark"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal variant="fadeRight">
            <div className="dark-glass rounded-[8px] p-6 sm:p-8">
              <h3 className="font-serif text-3xl font-semibold">IndVolt Investor Desk</h3>
              <p className="mt-4 text-sm leading-7 text-white/62">
                Connect with us for curated opportunities across commercial, luxury residential,
                land, rental yield, and smart-city assets.
              </p>
              <div className="mt-8 space-y-4 text-sm text-white/72">
                <p className="flex items-center gap-3"><MapPin className="size-5 text-gold" /> Mumbai | Delhi NCR | Bengaluru</p>
                <p className="flex items-center gap-3"><Phone className="size-5 text-gold" /> +91 99999 99999</p>
                <p className="flex items-center gap-3"><Mail className="size-5 text-gold" /> investors@indvoltcapital.com</p>
              </div>
              <div className="mt-8 overflow-hidden rounded-[8px] border border-white/12">
                <iframe
                  title="IndVolt Capital Group map"
                  src="https://www.google.com/maps?q=Mumbai%20Bandra%20Kurla%20Complex&output=embed"
                  className="h-72 w-full grayscale invert-[0.88] hue-rotate-180"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </Reveal>

          <Reveal variant="fadeLeft">
            <form
              onSubmit={handleSubmit(onSubmit)}
              className="glass-panel rounded-[8px] p-6 text-charcoal sm:p-8"
              noValidate
            >
              <div className="grid gap-5 sm:grid-cols-2">
                <Field label="Name" error={errors.name?.message}>
                  <Input placeholder="Your name" {...register("name")} />
                </Field>
                <Field label="Email" error={errors.email?.message}>
                  <Input placeholder="you@example.com" type="email" {...register("email")} />
                </Field>
                <Field label="Phone" error={errors.phone?.message}>
                  <Input placeholder="+91..." {...register("phone")} />
                </Field>
                <Field label="Interest" error={errors.interest?.message}>
                  <select
                    className={cn(
                      "h-12 w-full rounded-[8px] border border-navy/10 bg-white/80 px-4 text-sm text-charcoal shadow-sm outline-none transition focus:border-gold focus:ring-4 focus:ring-gold/15",
                      errors.interest && "border-red-400"
                    )}
                    {...register("interest")}
                  >
                    <option value="">Select category</option>
                    <option>Commercial</option>
                    <option>Residential</option>
                    <option>Luxury Villas</option>
                    <option>Land Investment</option>
                    <option>Rental Assets</option>
                    <option>Smart Cities</option>
                  </select>
                </Field>
              </div>
              <Field label="Message" error={errors.message?.message} className="mt-5">
                <Textarea placeholder="Tell us about your investment goals." {...register("message")} />
              </Field>
              <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <Button type="submit" variant="gold" size="lg" disabled={isSubmitting}>
                  Schedule Consultation
                </Button>
                {sent ? (
                  <motion.p
                    className="flex items-center gap-2 text-sm font-semibold text-navy"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <CheckCircle2 className="size-4 text-gold" />
                    Consultation request received.
                  </motion.p>
                ) : null}
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  className,
  children
}: {
  label: string;
  error?: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={cn("block", className)}>
      <span className="mb-2 block text-xs font-semibold uppercase tracking-[0.16em] text-charcoal/52">{label}</span>
      {children}
      {error ? <span className="mt-2 block text-xs font-semibold text-red-500">{error}</span> : null}
    </label>
  );
}

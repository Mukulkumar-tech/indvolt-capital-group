import Image from "next/image";
import { Reveal, Stagger, StaggerItem } from "@/components/animations/reveal";
import { SectionHeading } from "@/components/sections/section-heading";
import { Badge } from "@/components/ui/badge";
import { timeline } from "@/lib/data";

const values = ["Diligence-first capital", "Transparent investor reporting", "Premium market access"];

export function AboutSection() {
  return (
    <section id="about" className="section-padding overflow-hidden bg-ivory">
      <div className="site-container">
        <div className="grid items-center gap-12 lg:grid-cols-[0.95fr_1.05fr]">
          <Reveal variant="fadeRight">
            <div className="relative">
              <div className="absolute -left-6 -top-6 h-40 w-40 rounded-full bg-gold/18 blur-3xl" />
              <div className="relative overflow-hidden rounded-[8px] shadow-luxury">
                <Image
                  src="/images/about-tower.jpg"
                  alt="Premium commercial tower facade"
                  width={1400}
                  height={1200}
                  sizes="(min-width: 1024px) 45vw, 100vw"
                  className="aspect-[7/6] w-full object-cover"
                />
              </div>
              <div className="glass-panel absolute -bottom-7 right-5 max-w-[260px] rounded-[8px] p-5">
                <p className="font-serif text-3xl font-semibold text-navy">9.7/10</p>
                <p className="mt-1 text-xs uppercase tracking-[0.18em] text-charcoal/52">Investor satisfaction index</p>
              </div>
            </div>
          </Reveal>

          <div>
            <SectionHeading
              align="left"
              eyebrow="About IndVolt"
              title="A private real estate platform built for disciplined wealth creation."
              description="IndVolt Capital Group curates premium real estate opportunities with the research discipline, legal structure, and investor communication expected by sophisticated capital."
              className="mx-0"
            />
            <Stagger className="mt-9 grid gap-4 sm:grid-cols-3">
              {["Mission", "Vision", "Values"].map((item, index) => (
                <StaggerItem key={item} variant="scaleIn">
                  <div className="glass-panel h-full rounded-[8px] p-5">
                    <Badge className="border-navy/10 bg-navy/5 text-navy">{item}</Badge>
                    <p className="mt-4 text-sm leading-6 text-charcoal/68">
                      {index === 0
                        ? "Protect capital while unlocking superior real estate opportunities."
                        : index === 1
                          ? "Become the preferred private gateway to premium Indian real assets."
                          : "Integrity, research, alignment, and long-term stewardship."}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
            <Stagger className="mt-7 space-y-3">
              {values.map((value) => (
                <StaggerItem key={value}>
                  <div className="flex items-center gap-3 text-sm font-semibold text-navy">
                    <span className="h-px w-10 bg-gold" />
                    {value}
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>

        <div className="mt-20">
          <Stagger className="grid gap-4 md:grid-cols-4">
            {timeline.map((item, index) => (
              <StaggerItem key={item.year}>
                <div className="relative h-full rounded-[8px] border border-navy/8 bg-white p-6 shadow-sm">
                  {index < timeline.length - 1 ? (
                    <span className="absolute left-6 top-10 hidden h-px w-[calc(100%+1rem)] bg-gold/35 md:block" />
                  ) : null}
                  <span className="relative grid size-11 place-items-center rounded-full bg-navy font-serif text-sm font-semibold text-gold">
                    {item.year.slice(-2)}
                  </span>
                  <p className="mt-6 font-serif text-xl font-semibold text-navy">{item.title}</p>
                  <p className="mt-3 text-sm leading-6 text-charcoal/62">{item.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

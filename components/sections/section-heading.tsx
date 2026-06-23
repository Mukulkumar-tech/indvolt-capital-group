import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/animations/reveal";
import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "center",
  tone = "light",
  className
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <Reveal className={cn("mx-auto max-w-3xl", align === "center" && "text-center", className)} variant="blur">
      <Badge className={tone === "dark" ? "border-white/14 bg-white/10 text-gold" : undefined}>{eyebrow}</Badge>
      <h2
        className={cn(
          "mt-5 font-serif text-4xl font-semibold leading-[1.05] text-balance sm:text-5xl lg:text-6xl",
          tone === "dark" ? "text-white" : "text-navy"
        )}
      >
        {title}
      </h2>
      {description ? (
        <p className={cn("mt-5 text-base leading-8 sm:text-lg", tone === "dark" ? "text-white/62" : "text-charcoal/68")}>
          {description}
        </p>
      ) : null}
    </Reveal>
  );
}

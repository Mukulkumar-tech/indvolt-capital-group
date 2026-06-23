import { partnerLogos } from "@/lib/data";

export function LogoMarquee() {
  const logos = [...partnerLogos, ...partnerLogos];

  return (
    <section className="overflow-hidden border-y border-navy/8 bg-white py-6">
      <div className="flex w-max animate-[marquee_26s_linear_infinite] items-center gap-10 will-change-transform">
        {logos.map((logo, index) => (
          <div
            className="flex min-w-44 items-center justify-center text-sm font-semibold uppercase tracking-[0.24em] text-navy/36"
            key={`${logo}-${index}`}
          >
            {logo}
          </div>
        ))}
      </div>
    </section>
  );
}

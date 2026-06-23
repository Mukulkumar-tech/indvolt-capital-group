import { ArrowUpRight, Globe2, Mail, MapPin, Phone, Send } from "lucide-react";
import { footerLinks } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-navy-950 text-white">
      <div className="noise-overlay" />
      <div className="site-container relative z-10 py-16 sm:py-20">
        <div className="grid gap-10 border-b border-white/10 pb-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="grid size-12 place-items-center rounded-full border border-gold/50 bg-white/8 font-serif text-xl font-bold text-gold">
                IV
              </span>
              <div>
                <p className="font-serif text-2xl font-semibold">IndVolt Capital Group</p>
                <p className="mt-1 text-xs uppercase tracking-[0.28em] text-white/46">Premium real asset advisory</p>
              </div>
            </div>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/64">
              Institutional-grade real estate investment advisory for investors seeking premium assets,
              transparent diligence, and long-term portfolio confidence.
            </p>
          </div>
          <div className="rounded-[8px] border border-white/10 bg-white/7 p-5 backdrop-blur-xl">
            <p className="font-serif text-2xl font-semibold">Investor Notes</p>
            <p className="mt-3 text-sm leading-6 text-white/56">
              Receive curated market intelligence and new mandate opportunities.
            </p>
            <form className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Input className="border-white/10 bg-white/10 text-white placeholder:text-white/40" placeholder="Email address" type="email" />
              <Button type="submit" variant="gold">
                Subscribe <ArrowUpRight className="size-4" />
              </Button>
            </form>
          </div>
        </div>

        <div className="grid gap-10 py-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <div className="space-y-4 text-sm text-white/62">
              <p className="flex items-center gap-3"><MapPin className="size-4 text-gold" /> Mumbai | Delhi NCR | Bengaluru</p>
              <p className="flex items-center gap-3"><Phone className="size-4 text-gold" /> +91 99999 99999</p>
              <p className="flex items-center gap-3"><Mail className="size-4 text-gold" /> investors@indvoltcapital.com</p>
            </div>
            <div className="mt-6 flex gap-3">
              {[Globe2, Send].map((Icon, index) => (
                <a
                  className="grid size-10 place-items-center rounded-full border border-white/12 bg-white/6 text-white/66 transition hover:border-gold/60 hover:text-gold"
                  href="#"
                  key={index}
                  aria-label="Social profile"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
          {footerLinks.map((group) => (
            <div key={group.title}>
              <p className="font-semibold text-white">{group.title}</p>
              <ul className="mt-5 space-y-3 text-sm text-white/56">
                {group.links.map((link) => (
                  <li key={link}>
                    <a className="transition hover:text-gold" href="#">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="flex flex-col gap-4 border-t border-white/10 pt-8 text-sm text-white/46 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 IndVolt Capital Group. All rights reserved.</p>
          <div className="flex gap-5">
            <a href="#" className="hover:text-gold">Privacy</a>
            <a href="#" className="hover:text-gold">Terms</a>
            <a href="#" className="hover:text-gold">Disclosures</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

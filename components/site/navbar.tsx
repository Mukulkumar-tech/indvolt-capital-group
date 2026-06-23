"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Building2, ChevronDown, Menu, Search, X } from "lucide-react";
import { useEffect, useState } from "react";
import { navItems, properties } from "@/lib/data";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const { scrollY } = useScroll();
  const backgroundOpacity = useTransform(scrollY, [0, 120], [0.14, 0.82]);
  const navBackground = useTransform(backgroundOpacity, (value) => `rgb(11 31 58 / ${value})`);
  const y = useTransform(scrollY, [0, 120], [0, -6]);
  const [active, setActive] = useState("#home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [megaOpen, setMegaOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const ids = ["about", "properties", "process", "blog", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible) setActive(`#${visible.target.id}`);
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    ids.forEach((id) => {
      const node = document.getElementById(id);
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  const mobileLinks = navItems.map((item) => (
    <a
      key={item.href}
      href={item.href}
      className="rounded-[8px] px-4 py-3 text-lg font-semibold text-white/86 transition hover:bg-white/10 hover:text-white"
      onClick={() => setMenuOpen(false)}
    >
      {item.label}
    </a>
  ));

  return (
    <motion.header className="fixed inset-x-0 top-4 z-50 px-4" style={{ y }}>
      <motion.nav
        className="site-container relative rounded-full border border-white/18 px-4 py-3 text-white shadow-luxury backdrop-blur-2xl sm:px-5"
        style={{ backgroundColor: navBackground }}
      >
        <div className="flex items-center justify-between gap-4">
          <a href="#home" className="flex items-center gap-3" aria-label="IndVolt Capital Group home">
            <span className="grid size-10 place-items-center rounded-full border border-gold/50 bg-white/10 font-serif text-lg font-bold text-gold">
              IV
            </span>
            <span className="hidden leading-tight sm:block">
              <span className="block font-serif text-lg font-semibold">IndVolt</span>
              <span className="block text-[10px] uppercase tracking-[0.26em] text-white/58">Capital Group</span>
            </span>
          </a>

          <div className="hidden items-center gap-7 lg:flex">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                data-active={active === item.href}
                className="nav-link-underline text-sm font-medium text-white/72 transition hover:text-white"
              >
                {item.label}
              </a>
            ))}
            <div
              className="relative"
              onMouseEnter={() => setMegaOpen(true)}
              onMouseLeave={() => setMegaOpen(false)}
            >
              <button
                type="button"
                className="nav-link-underline inline-flex items-center gap-1 text-sm font-medium text-white/72 transition hover:text-white"
                onClick={() => setMegaOpen((value) => !value)}
              >
                Invest <ChevronDown className="size-4" />
              </button>
              <AnimatePresence>
                {megaOpen ? (
                  <motion.div
                    className="absolute left-1/2 top-10 w-[680px] -translate-x-1/2 rounded-[8px] border border-white/12 bg-navy/92 p-4 shadow-luxury backdrop-blur-2xl"
                    initial={{ opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 12, scale: 0.98 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="grid grid-cols-3 gap-3">
                      {properties.slice(0, 6).map((property) => (
                        <a
                          href="#properties"
                          key={property.title}
                          className="group rounded-[8px] border border-white/10 bg-white/6 p-4 transition hover:border-gold/50 hover:bg-white/10"
                        >
                          <Building2 className="mb-4 size-5 text-gold" />
                          <p className="font-serif text-lg font-semibold text-white">{property.category}</p>
                          <p className="mt-2 text-xs leading-5 text-white/55">{property.location}</p>
                        </a>
                      ))}
                    </div>
                  </motion.div>
                ) : null}
              </AnimatePresence>
            </div>
          </div>

          <div className="hidden items-center gap-2 md:flex">
            <div className={cn("relative overflow-hidden transition-all duration-300", searchOpen ? "w-56" : "w-11")}>
              <button
                type="button"
                className="absolute left-0 top-0 z-10 grid size-11 place-items-center rounded-full text-white/72 transition hover:bg-white/10 hover:text-white"
                onClick={() => setSearchOpen((value) => !value)}
                aria-label="Toggle search"
              >
                <Search className="size-4" />
              </button>
              <input
                className="h-11 w-full rounded-full border border-white/15 bg-white/10 pl-11 pr-4 text-sm text-white outline-none placeholder:text-white/40 focus:border-gold/60"
                placeholder="Search assets"
              />
            </div>
            <Button asChild variant="gold" size="sm">
              <a href="#contact">Consultation</a>
            </Button>
          </div>

          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-white/16 bg-white/10 text-white lg:hidden"
            onClick={() => setMenuOpen((value) => !value)}
            aria-label="Toggle navigation"
          >
            {menuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
          </button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            className="site-container mt-3 rounded-[8px] border border-white/12 bg-navy/94 p-4 shadow-luxury backdrop-blur-2xl lg:hidden"
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div className="grid gap-1">{mobileLinks}</div>
            <Button asChild variant="gold" className="mt-4 w-full">
              <a href="#contact" onClick={() => setMenuOpen(false)}>
                Schedule Consultation
              </a>
            </Button>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}

"use client";

import { useEffect, useState } from "react";
import { BrandMark } from "@/components/ui/BrandMark";
import { Button } from "@/components/ui/Button";
import { navLinks, site } from "@/lib/site";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 h-[76px] border-b backdrop-blur-xl transition-all ${
        scrolled ? "border-line bg-white/90 shadow-[0_8px_30px_rgba(14,42,18,0.06)]" : "border-transparent bg-white/80"
      }`}
    >
      <div className="wrap flex h-full items-center justify-between gap-6">
        <a href="#inicio" className="flex items-center gap-2.5 text-forest-800" aria-label={`${site.name} inicio`}>
          <BrandMark className="h-8 w-8 text-forest-800" />
          <span className="font-display text-[0.92rem] font-extrabold tracking-[0.08em]">{site.brand}</span>
        </a>

        <button
          type="button"
          className="grid h-11 w-11 place-items-center md:hidden"
          aria-expanded={open}
          aria-controls="nav"
          aria-label={open ? "Cerrar menú" : "Abrir menú"}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="relative block h-0.5 w-[22px] bg-forest-800">
            <span className="absolute top-[-7px] left-0 h-0.5 w-[22px] bg-forest-800" />
            <span className="absolute top-[7px] left-0 h-0.5 w-[22px] bg-forest-800" />
          </span>
        </button>

        <nav
          id="nav"
          aria-label="Principal"
          className={`${
            open ? "flex" : "hidden"
          } absolute top-[76px] right-0 left-0 flex-col gap-0 border-b border-line bg-white px-5 py-3 md:static md:flex md:flex-row md:items-center md:gap-7 md:border-0 md:bg-transparent md:p-0`}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="py-3 font-semibold text-muted hover:text-forest-800 md:py-0"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </a>
          ))}
          <Button href={site.whatsapp.url} className="mt-2 md:mt-0">
            Pedir turno
          </Button>
        </nav>
      </div>
    </header>
  );
}

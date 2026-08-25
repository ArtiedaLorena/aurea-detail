"use client";

import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { faqs } from "@/lib/site";

export function Faq() {
  const [open, setOpen] = useState(0);

  return (
    <section id="faq" className="bg-forest-50 py-24">
      <div className="wrap">
        <Reveal className="mb-12 max-w-[640px]">
          <p className="eyebrow">Preguntas frecuentes</p>
          <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-extrabold">Antes de pedir el turno</h2>
        </Reveal>
        <div className="grid gap-3">
          {faqs.map((item, index) => {
            const isOpen = open === index;
            return (
              <div key={item.q} className="overflow-hidden rounded-2xl border border-line bg-white">
                <button
                  type="button"
                  className="flex w-full items-center justify-between px-[22px] py-[18px] text-left font-display font-bold"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                >
                  {item.q}
                  <span className="ml-4 text-forest-700">{isOpen ? "–" : "+"}</span>
                </button>
                {isOpen ? <p className="px-[22px] pb-5 text-muted">{item.a}</p> : null}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import { Check } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { aboutPoints } from "@/lib/site";
import studioTiguan from "@/images/studio-tiguan.jpg";

export function About() {
  return (
    <section id="nosotros" className="bg-forest-50 py-24">
      <div className="wrap grid items-center gap-14 md:grid-cols-[1.05fr_0.95fr]">
        <Reveal className="relative aspect-[4/3] overflow-hidden rounded-[32px] bg-forest-950">
          <Image
            src={studioTiguan}
            alt="Volkswagen Tiguan detallado en el estudio Aurea Detail de Temperley"
            fill
            quality={90}
            sizes="(max-width: 768px) 100vw, 55vw"
            placeholder="blur"
            className="object-cover object-center"
          />
        </Reveal>
        <Reveal delay={0.08}>
          <p className="eyebrow">El estudio</p>
          <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-extrabold">Aurea + Detail: calidad y precisión en un solo lugar</h2>
          <p className="mt-4 max-w-[54ch] text-lg text-muted">
            AUREADETAIL nace de una idea simple: el auto se merece un trabajo prolijo, no un lavado apurado. En Temperley combinamos técnica, productos profesionales y tiempo real sobre cada superficie.
          </p>
          <ul className="mt-7 grid gap-3">
            {aboutPoints.map((point) => (
              <li key={point} className="flex items-start gap-3">
                <Check className="mt-0.5 h-[22px] w-[22px] shrink-0 text-forest-700" strokeWidth={2} aria-hidden />
                <span>{point}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

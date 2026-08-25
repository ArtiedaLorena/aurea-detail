import Image from "next/image";
import { Reveal } from "@/components/ui/Reveal";
import { processSteps } from "@/lib/site";

export function Process() {
  return (
    <section id="proceso" className="bg-forest-50 py-24">
      <div className="wrap grid items-center gap-16 md:grid-cols-[0.9fr_1.1fr]">
        <Reveal>
          <p className="eyebrow">Cómo trabajamos</p>
          <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-extrabold">Un método, no una improvisación</h2>
          <p className="mt-4 max-w-[54ch] text-lg text-muted">
            Cada turno tiene un orden. Así se evitan rayones de lavado, productos cruzados y resultados que duran dos días.
          </p>
          <ol className="mt-8 grid gap-[18px]">
            {processSteps.map((step) => (
              <li key={step.n} className="grid grid-cols-[48px_1fr] items-start gap-4">
                <span className="grid h-12 w-12 place-items-center rounded-full bg-forest-800 font-display font-bold text-white">
                  {step.n}
                </span>
                <div>
                  <h3 className="text-xl font-bold">{step.title}</h3>
                  <p className="mt-1.5 text-muted">{step.description}</p>
                </div>
              </li>
            ))}
          </ol>
        </Reveal>
        <Reveal delay={0.1} className="relative min-h-[280px] overflow-hidden rounded-[32px] md:min-h-[460px]">
          <Image
            src="/img/detail-polish.jpg"
            alt="Técnico puliendo la pintura de un automóvil"
            fill
            sizes="(max-width: 768px) 100vw, 55vw"
            className="object-cover"
          />
        </Reveal>
      </div>
    </section>
  );
}

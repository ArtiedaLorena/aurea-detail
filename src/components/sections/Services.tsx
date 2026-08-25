import { Car, Droplets, Gauge, Layers, Shield, Sparkles } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { services } from "@/lib/site";

const icons = [Car, Droplets, Sparkles, Shield, Gauge, Layers] as const;

export function Services() {
  return (
    <section id="servicios" className="py-24">
      <div className="wrap">
        <Reveal className="mb-12 max-w-[640px]">
          <p className="eyebrow">Servicios</p>
          <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-extrabold">
            Detailing pensado para la pintura, el interior y el uso real
          </h2>
          <p className="mt-4 max-w-[54ch] text-lg text-muted">
            No es un lava rápido. Es un trabajo de estética vehicular: diagnosticamos el estado del auto y armamos el servicio que realmente necesita.
          </p>
        </Reveal>
        <div className="grid gap-[22px] md:grid-cols-3">
          {services.map((service, index) => {
            const Icon = icons[index] ?? Sparkles;
            return (
              <Reveal key={service.id} delay={index * 0.06}>
                <article className="rounded-[22px] border border-line bg-white p-7 shadow-[0_1px_0_rgba(255,255,255,0.6)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_50px_rgba(14,42,18,0.12)]">
                  <div className="mb-[18px] grid h-12 w-12 place-items-center rounded-[14px] bg-forest-50 text-forest-800">
                    <Icon size={22} strokeWidth={1.8} aria-hidden />
                  </div>
                  <h3 className="text-xl font-bold">{service.title}</h3>
                  <p className="mt-2.5 text-muted">{service.description}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}

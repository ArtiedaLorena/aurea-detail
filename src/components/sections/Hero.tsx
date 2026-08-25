import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";

export function Hero() {
  return (
    <section id="inicio" className="relative grid min-h-[calc(100vh-76px)] place-items-center overflow-hidden bg-forest-950 text-white">
      <div className="absolute inset-0" aria-hidden="true">
        <Image
          src="/img/hero-car.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover saturate-[0.72] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(10,26,13,0.88)_0%,rgba(10,26,13,0.55)_48%,rgba(10,26,13,0.28)_100%),linear-gradient(180deg,rgba(10,26,13,0.2),rgba(10,26,13,0.55))]" />
      </div>

      <div className="relative z-[1] w-[min(1160px,calc(100%-40px))] py-16 md:py-20">
        <p className="eyebrow text-[#b7d4ba]">Estética vehicular · {site.address.locality}</p>
        <h1 className="max-w-4xl text-[clamp(2.5rem,6vw,4.6rem)] font-extrabold">
          Calidad que se ve.
          <span className="mt-1 block text-[#dce9dd]">Detalle que dura.</span>
        </h1>
        <p className="mt-4 max-w-[54ch] text-lg text-white/82">
          Estudio de detailing en {site.address.locality} para quienes quieren el auto como recién salido del taller: interior impecable, pintura profunda y protección pensada para el día a día.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href={site.whatsapp.url}>Reservar por WhatsApp</Button>
          <Button href={site.maps.url} variant="light">
            Cómo llegar
          </Button>
        </div>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-4 border-t border-white/16 pt-7 text-[0.95rem] text-white/78">
          <div>
            <strong className="mb-1 block font-display text-[0.82rem] tracking-[0.12em] text-white uppercase">Local</strong>
            {site.address.display}
          </div>
          <div>
            <strong className="mb-1 block font-display text-[0.82rem] tracking-[0.12em] text-white uppercase">Turnos</strong>
            Atención con reserva previa
          </div>
          <div>
            <strong className="mb-1 block font-display text-[0.82rem] tracking-[0.12em] text-white uppercase">WhatsApp</strong>
            {site.phone.display}
          </div>
        </div>
      </div>
    </section>
  );
}

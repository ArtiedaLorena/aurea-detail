import { Button } from "@/components/ui/Button";
import { site } from "@/lib/site";

export function Location() {
  return (
    <section id="ubicacion" className="py-24">
      <div className="wrap grid gap-7 md:grid-cols-[0.85fr_1.15fr]">
        <div className="rounded-[22px] bg-forest-900 p-9 text-[#c5d8c7]">
          <p className="eyebrow text-[#c5d8c7]">Ubicación</p>
          <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-extrabold text-white">
            {site.address.street}, {site.address.locality}
          </h2>
          <p className="mt-4">
            Provincia de Buenos Aires. Un punto claro para dejar el auto y retirarlo cuando el trabajo está cerrado.
          </p>
          <ul className="my-7 grid gap-4">
            <li className="grid gap-0.5">
              <strong className="text-white">Dirección</strong>
              {site.address.display}
            </li>
            <li className="grid gap-0.5">
              <strong className="text-white">WhatsApp</strong>
              <a className="text-[#c5d8c7] underline decoration-white/30 hover:text-white" href={site.whatsapp.url} target="_blank" rel="noopener noreferrer">
                {site.phone.display}
              </a>
            </li>
            <li className="grid gap-0.5">
              <strong className="text-white">Zona</strong>
              {site.areaServed.slice(0, 5).join(" · ")}
            </li>
            <li className="grid gap-0.5">
              <strong className="text-white">Horario</strong>
              Turnos coordinados por WhatsApp
            </li>
          </ul>
          <Button href={site.maps.url} variant="light">
            Abrir en Google Maps
          </Button>
        </div>
        <div className="overflow-hidden rounded-[22px]">
          <iframe
            title={`Mapa de ${site.name} en ${site.address.locality}`}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={site.maps.embed}
            className="h-full min-h-[280px] w-full border-0 grayscale-[0.2] contrast-[1.05] md:min-h-[420px]"
          />
        </div>
      </div>
    </section>
  );
}

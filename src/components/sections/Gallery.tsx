import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { gallery, site } from "@/lib/site";

export function Gallery() {
  return (
    <section id="trabajos" className="py-24">
      <div className="wrap">
        <Reveal className="mb-12 max-w-[640px]">
          <p className="eyebrow">Resultados</p>
          <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-extrabold">El brillo se construye, no se disimula</h2>
          <p className="mt-4 max-w-[54ch] text-lg text-muted">
            Algunos trabajos reales del estudio. Superficies limpias, reflejos nítidos y un auto que se siente cuidado. El resto está en Instagram.
          </p>
        </Reveal>
        <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3">
          {gallery.map((item) => (
            <figure key={item.caption} className="relative aspect-[4/3] overflow-hidden rounded-[20px] bg-forest-950">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                quality={95}
                sizes="(max-width: 768px) 50vw, 420px"
                placeholder="blur"
                className="object-cover"
              />
              <figcaption className="absolute bottom-3.5 left-3.5 font-bold text-white drop-shadow-[0_8px_20px_rgba(0,0,0,0.45)]">
                {item.caption}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="mt-7">
          <Button href={site.instagram.url}>Ver trabajos en {site.instagram.handle}</Button>
        </p>
      </div>
    </section>
  );
}

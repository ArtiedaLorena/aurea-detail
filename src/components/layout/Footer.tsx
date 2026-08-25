import { MapPin, Phone } from "lucide-react";
import { BrandMark } from "@/components/ui/BrandMark";
import { site } from "@/lib/site";

function WhatsAppGlyph({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M19.05 4.91A9.82 9.82 0 0 0 12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38c1.45.79 3.08 1.21 4.74 1.21h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.91-7.01m-7.01 15.24c-1.48 0-2.93-.4-4.2-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.82 2.42a8.18 8.18 0 0 1 2.41 5.83c.02 4.54-3.68 8.23-8.23 8.23m4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.78.97-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.14.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.4-.42-.56-.42h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07s.89 2.4 1.01 2.56c.12.17 1.75 2.67 4.23 3.74 1.49.64 1.92.7 2.6.58.42-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.14-1.18-.06-.10-.22-.16-.47-.28"
      />
    </svg>
  );
}

function InstagramGlyph({ className = "h-[18px] w-[18px]" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" />
    </svg>
  );
}

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-forest-950 text-white">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(900px 420px at 12% -10%, rgba(47,115,52,0.35), transparent 60%), radial-gradient(700px 360px at 100% 100%, rgba(26,71,28,0.45), transparent 55%)",
        }}
      />

      <div className="relative wrap pt-16 pb-28 md:pb-10">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-[1.3fr_0.9fr_0.8fr_0.9fr]">
          <div>
            <a href="#inicio" className="inline-flex items-center gap-3 text-white" aria-label={`${site.name} inicio`}>
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-forest-800">
                <BrandMark className="h-8 w-8" />
              </span>
              <span>
                <span className="block font-display text-sm font-extrabold tracking-[0.12em]">{site.brand}</span>
                <span className="text-sm text-white/55">Estética vehicular</span>
              </span>
            </a>
            <p className="mt-5 max-w-[34ch] leading-relaxed text-white/65">
              Estudio de detailing en {site.address.locality}. {site.tagline}
            </p>
            <div className="mt-6 flex gap-3">
              <a
                href={site.whatsapp.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-[#25D366] hover:bg-[#25D366]"
              >
                <WhatsAppGlyph className="h-[18px] w-[18px]" />
              </a>
              <a
                href={site.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/15 bg-white/5 text-white transition hover:border-white/40 hover:bg-white/10"
              >
                <InstagramGlyph />
              </a>
            </div>
          </div>

          <div>
            <h3 className="mb-5 font-display text-xs font-bold tracking-[0.16em] text-[#b7d4ba] uppercase">Local</h3>
            <ul className="grid gap-4 text-sm">
              <li>
                <a
                  href={site.maps.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start gap-3 text-white/70 transition hover:text-white"
                >
                  <MapPin size={18} className="mt-0.5 shrink-0 text-[#b7d4ba]" strokeWidth={1.8} />
                  <span>
                    {site.address.street}
                    <span className="mt-0.5 block text-white/45">
                      {site.address.postalCode} {site.address.locality}, {site.address.region}
                    </span>
                  </span>
                </a>
              </li>
              <li>
                <a
                  href={site.whatsapp.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-start gap-3 text-white/70 transition hover:text-white"
                >
                  <Phone size={18} className="mt-0.5 shrink-0 text-[#b7d4ba]" strokeWidth={1.8} />
                  {site.phone.display}
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-5 font-display text-xs font-bold tracking-[0.16em] text-[#b7d4ba] uppercase">Explorar</h3>
            <nav className="grid gap-3 text-sm" aria-label="Pie de página">
              {siteLinks.map((link) => (
                <a key={link.href} href={link.href} className="text-white/70 transition hover:text-white">
                  {link.label}
                </a>
              ))}
            </nav>
          </div>

          <div>
            <h3 className="mb-5 font-display text-xs font-bold tracking-[0.16em] text-[#b7d4ba] uppercase">Turnos</h3>
            <p className="text-sm leading-relaxed text-white/70">Atención con reserva previa, un auto a la vez.</p>
            <a
              href={site.instagram.url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block text-sm text-white/70 transition hover:text-white"
            >
              {site.instagram.handle}
            </a>
          </div>
        </div>

        <div className="flex flex-col gap-3 pt-6 text-sm text-white/40 md:flex-row md:items-center md:justify-between">
          <p>© {new Date().getFullYear()} {site.name}. Todos los derechos reservados.</p>
          <p>
            Hecho por{" "}
            <a
              href="https://www.instagram.com/meraki.responsivewebs/"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/55 transition hover:text-white"
            >
              Meraki Web Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

const siteLinks = [
  { href: "#servicios", label: "Servicios" },
  { href: "#proceso", label: "Proceso" },
  { href: "#trabajos", label: "Trabajos" },
  { href: "#ubicacion", label: "Ubicación" },
  { href: "#contacto", label: "Pedir turno" },
] as const;

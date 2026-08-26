"use client";

import { useState, type FormEvent } from "react";
import { bookingSchema, buildBookingMessage } from "@/lib/booking";
import { bookingServices, site, whatsappHref } from "@/lib/site";

export function BookingForm() {
  const [note, setNote] = useState(
    "No guardamos los datos en un servidor: el mensaje se abre en WhatsApp para que lo envíes vos.",
  );
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);

    const form = new FormData(event.currentTarget);
    const parsed = bookingSchema.safeParse({
      nombre: form.get("nombre"),
      auto: form.get("auto"),
      servicio: form.get("servicio"),
      mensaje: form.get("mensaje"),
    });

    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Revisá los datos del formulario.");
      return;
    }

    const texto = buildBookingMessage(parsed.data);
    setNote("Abrimos WhatsApp con tu consulta lista para enviar.");
    window.open(whatsappHref(texto), "_blank", "noopener,noreferrer");
  }

  return (
    <section id="contacto" className="py-24">
      <div className="wrap grid items-start gap-12 rounded-[32px] bg-cream p-7 md:grid-cols-2 md:p-12">
        <div>
          <p className="eyebrow">Turnos</p>
          <h2 className="text-[clamp(1.9rem,4vw,3rem)] font-extrabold">Contanos el auto. Armamos el servicio.</h2>
          <p className="mt-4 max-w-[54ch] text-lg text-muted">
            Completá el formulario y te redirigimos a WhatsApp ({site.phone.display}) con el mensaje listo.
          </p>
        </div>
        <form className="grid gap-3.5" onSubmit={onSubmit} noValidate>
          <label className="grid gap-1.5 text-sm font-bold">
            Nombre
            <input
              name="nombre"
              autoComplete="name"
              required
              className="w-full rounded-[14px] border border-line bg-white px-3.5 py-3 font-medium"
            />
          </label>
          <label className="grid gap-1.5 text-sm font-bold">
            Modelo del auto
            <input
              name="auto"
              placeholder="Ej: Golf 2018"
              required
              className="w-full rounded-[14px] border border-line bg-white px-3.5 py-3 font-medium"
            />
          </label>
          <label className="grid gap-1.5 text-sm font-bold">
            Servicio
            <select
              name="servicio"
              required
              defaultValue=""
              className="w-full rounded-[14px] border border-line bg-white px-3.5 py-3 font-medium"
            >
              <option value="" disabled>
                Elegí una opción
              </option>
              {bookingServices.map((service) => (
                <option key={service} value={service}>
                  {service}
                </option>
              ))}
            </select>
          </label>
          <label className="grid gap-1.5 text-sm font-bold">
            Comentario
            <textarea
              name="mensaje"
              placeholder="Estado del auto, días posibles, etc."
              className="min-h-[120px] w-full resize-y rounded-[14px] border border-line bg-white px-3.5 py-3 font-medium"
            />
          </label>
          {error ? <p className="text-sm font-semibold text-red-700">{error}</p> : null}
          <button
            type="submit"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-forest-800 px-5 font-bold text-white transition hover:-translate-y-px hover:bg-forest-900"
          >
            Enviar por WhatsApp
          </button>
          <p className="mt-2 text-sm text-muted">{note}</p>
        </form>
      </div>
    </section>
  );
}

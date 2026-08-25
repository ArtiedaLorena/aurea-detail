import { z } from "zod";
import { site } from "./site";

export const bookingSchema = z.object({
  nombre: z.string().trim().min(2, "Ingresá tu nombre"),
  auto: z.string().trim().min(2, "Ingresá el modelo del auto"),
  servicio: z.string().trim().min(1, "Elegí un servicio"),
  mensaje: z.string().trim().max(500).optional(),
});

export type BookingInput = z.infer<typeof bookingSchema>;

export function buildBookingMessage(data: BookingInput): string {
  return [
    `Hola ${site.name}, soy ${data.nombre}.`,
    `Auto: ${data.auto}`,
    `Servicio: ${data.servicio}`,
    data.mensaje ? `Detalle: ${data.mensaje}` : "",
    "Quiero coordinar un turno.",
  ]
    .filter(Boolean)
    .join("\n");
}

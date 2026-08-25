import workGolf from "@/images/work-golf.jpg";
import workCorolla from "@/images/work-corolla.jpg";
import workTracker from "@/images/work-tracker.jpg";
import workCivic from "@/images/work-civic.jpg";
import workRanger from "@/images/work-ranger.jpg";
import workYamaha from "@/images/work-yamaha.jpg";

export const site = {
  name: "Aurea Detail",
  brand: "AUREADETAIL",
  tagline: "Calidad que se ve. Detalle que dura.",
  description:
    "Aurea Detail es un estudio de estética vehicular en Temperley, Buenos Aires. Detailing interior y exterior, corrección de pintura y protección cerámica. Pedí turno por WhatsApp.",
  url: "https://aureadetail.com.ar",
  locale: "es_AR",
  instagram: {
    handle: "@aurea.detail",
    url: "https://www.instagram.com/aurea.detail/",
  },
  phone: {
    display: "011 5362-4480",
    tel: "+541153624480",
  },
  whatsapp: {
    e164: "5491153624480",
    url: "https://wa.me/5491153624480",
  },
  maps: {
    url: "https://www.google.com/maps/search/?api=1&query=Italia+832+Temperley+Buenos+Aires",
    embed:
      "https://maps.google.com/maps?q=Italia+832,+B1834+Temperley,+Buenos+Aires&z=17&output=embed",
  },
  address: {
    street: "Italia 832",
    locality: "Temperley",
    region: "Buenos Aires",
    postalCode: "B1834",
    country: "AR",
    display: "Italia 832, B1834 Temperley, Provincia de Buenos Aires",
  },
  geo: {
    latitude: -34.7762,
    longitude: -58.3938,
  },
  areaServed: ["Temperley", "Lomas de Zamora", "Banfield", "Adrogué", "Turdera", "Burzaco"],
} as const;

export const navLinks = [
  { href: "#servicios", label: "Servicios" },
  { href: "#proceso", label: "Proceso" },
  { href: "#trabajos", label: "Trabajos" },
  { href: "#ubicacion", label: "Ubicación" },
  { href: "#faq", label: "FAQ" },
] as const;

export const stats = [
  { value: "Temperley", label: "Zona Sur, fácil acceso" },
  { value: "360°", label: "Interior, exterior y motor" },
  { value: "1 a 1", label: "Cada auto con su propio plan" },
  { value: "Precisión", label: "El detalle es el estándar" },
] as const;

export const services = [
  {
    id: "interior",
    title: "Detailing interior",
    description:
      "Aspirado profundo, tapizados, plásticos, cuero, cielorraso y detalles que el uso diario deja sucios. El habitáculo vuelve a oler y verse limpio.",
  },
  {
    id: "exterior",
    title: "Exterior y descontaminación",
    description:
      "Lavado seguro, llantas, ruedas y descontaminación de la pintura para sacar el velo opaco antes de pulir o proteger.",
  },
  {
    id: "paint",
    title: "Corrección de pintura",
    description:
      "Pulido técnico para hologramas, swirls y pérdida de brillo. Recuperamos profundidad y reflejo sin tratar todos los autos igual.",
  },
  {
    id: "ceramic",
    title: "Protección cerámica",
    description:
      "Sellado de larga duración para que el agua perle, el polvo se adhiera menos y el brillo se mantenga entre lavados.",
  },
  {
    id: "engine",
    title: "Motor y bahía",
    description:
      "Limpieza controlada del compartimento del motor: prolijo, seguro y listo para que el auto se vea completo, no solo por fuera.",
  },
  {
    id: "full",
    title: "Full detail",
    description:
      "El paquete completo cuando el auto necesita un reset: interior + exterior + acabado. Ideal antes de vender, viajar o simplemente volver a disfrutarlo.",
  },
] as const;

export const processSteps = [
  {
    n: "01",
    title: "Diagnóstico",
    description: "Revisamos pintura, interior y expectativas. Ahí se define el servicio, no al revés.",
  },
  {
    n: "02",
    title: "Limpieza segura",
    description: "Lavado y descontaminación con técnica que respeta el clear coat.",
  },
  {
    n: "03",
    title: "Corrección o tratamiento",
    description: "Pulido, interior profundo o protección, según lo que el auto pida.",
  },
  {
    n: "04",
    title: "Control final",
    description: "Revisión a luz crítica. El detalle no se entrega hasta que cierra.",
  },
] as const;

export const gallery = [
  {
    src: workGolf,
    alt: "Volkswagen Golf grafito detallado en el estudio Aurea Detail",
    caption: "Volkswagen Golf",
  },
  {
    src: workCorolla,
    alt: "Toyota Corolla blanco luego del detailing en Aurea Detail",
    caption: "Toyota Corolla",
  },
  {
    src: workTracker,
    alt: "Chevrolet Tracker rojo detallado en el estudio Aurea Detail",
    caption: "Chevrolet Tracker",
  },
  {
    src: workCivic,
    alt: "Honda Civic azul con pintura corregida en Aurea Detail",
    caption: "Honda Civic",
  },
  {
    src: workRanger,
    alt: "Ford Ranger negra luego del detailing en Aurea Detail",
    caption: "Ford Ranger",
  },
  {
    src: workYamaha,
    alt: "Yamaha FZ detallada en el estudio Aurea Detail",
    caption: "Yamaha FZ",
  },
] as const;

export const aboutPoints = [
  "Atención con turno para no apurar el proceso ni mezclar autos.",
  "Enfoque en pintura e interiores, no solo en que quede lindo en la foto.",
  "Local en Zona Sur: Temperley, Lomas y alrededores.",
] as const;

export const faqs = [
  {
    q: "¿Qué diferencia hay entre un lava rápido y un detailing?",
    a: "El lava rápido saca tierra. El detailing trabaja pintura, interiores, gomas y plásticos con técnica y productos específicos. El objetivo es restaurar y proteger, no solo que salga mojado y brillante.",
  },
  {
    q: "¿Cuánto tarda un servicio?",
    a: "Depende del estado del auto y del paquete. Un interior profundo no es lo mismo que una corrección de pintura. Por eso se reserva con turno: el tiempo se calcula para tu vehículo, no para una fila.",
  },
  {
    q: "¿Hacen tratamiento cerámico?",
    a: "Sí. La protección cerámica se recomienda sobre una pintura bien preparada. Si hay swirls o contaminación, primero se corrige y después se sella. Así el cerámico dura y se ve.",
  },
  {
    q: "¿Cómo reservo?",
    a: "Escribinos por WhatsApp al 011 5362-4480 con el modelo, lo que necesitás y días posibles. Confirmamos el turno por ahí.",
  },
  {
    q: "¿Atienden autos de zona sur?",
    a: "El local está en Temperley. Recibimos vehículos de Lomas de Zamora, Banfield, Adrogué, Turdera, Burzaco y alrededores.",
  },
] as const;

export const bookingServices = [
  "Detailing interior",
  "Exterior / descontaminación",
  "Corrección de pintura",
  "Protección cerámica",
  "Full detail",
  "Otra consulta",
] as const;

export function whatsappHref(text?: string) {
  if (!text) return site.whatsapp.url;
  return `${site.whatsapp.url}?text=${encodeURIComponent(text)}`;
}

import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: site.name,
    short_name: site.brand,
    description: `Estética vehicular y detailing en ${site.address.locality}, Buenos Aires.`,
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#1A471C",
    lang: "es-AR",
    icons: [
      { src: "/favicon.svg", sizes: "any", type: "image/svg+xml" },
      { src: "/logo.png", sizes: "512x512", type: "image/png" },
    ],
  };
}

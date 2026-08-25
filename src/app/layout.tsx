import type { Metadata, Viewport } from "next";
import { Manrope, Outfit } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { site } from "@/lib/site";
import "./globals.css";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Estética vehicular y detailing en ${site.address.locality}`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: [
    `detailing ${site.address.locality}`,
    "estética vehicular Zona Sur",
    site.name,
    "tratamiento cerámico",
    "pulido de pintura",
    "car detail Zona Sur",
    `lavado premium ${site.address.locality}`,
  ],
  authors: [{ name: site.name }],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: site.url,
    siteName: site.name,
    title: `${site.name} | Estética vehicular en ${site.address.locality}`,
    description: `Detailing de precisión en ${site.address.locality}. Interior, exterior y protección de pintura. Reservá tu turno.`,
    images: [{ url: "/logo.png", alt: `Logo ${site.name}` }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${site.name} | Estética vehicular en ${site.address.locality}`,
    description: `Estudio de detailing en ${site.address.display}. Calidad y detalle en cada auto.`,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  icons: {
    icon: "/favicon.svg",
    apple: "/logo.png",
  },
};

export const viewport: Viewport = {
  themeColor: "#1A471C",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es-AR" className={`${outfit.variable} ${manrope.variable}`}>
      <body className="bg-white font-sans antialiased">
        <JsonLd />
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-forest-800 focus:px-3 focus:py-2 focus:text-white"
        >
          Saltar al contenido
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

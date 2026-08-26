import { About } from "@/components/sections/About";
import { BookingForm } from "@/components/sections/BookingForm";
import { Faq } from "@/components/sections/Faq";
import { Gallery } from "@/components/sections/Gallery";
import { Hero } from "@/components/sections/Hero";
import { Location } from "@/components/sections/Location";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Stats } from "@/components/sections/Stats";
import { FloatingCta } from "@/components/layout/FloatingCta";

export default function HomePage() {
  return (
    <main id="contenido">
      <Hero />
      <Stats />
      <Services />
      <Process />
      <Gallery />
      <About />
      <Location />
      <Faq />
      <BookingForm />
      <FloatingCta />
    </main>
  );
}

import { ButterflyThread } from "@/components/decor/ButterflyThread";
import { About } from "@/components/sections/about/About";
import { Approach } from "@/components/sections/approach/Approach";
import { Contact } from "@/components/sections/contact/Contact";
import { Education } from "@/components/sections/education/Education";
import { Faq } from "@/components/sections/faq/Faq";
import { Hero } from "@/components/sections/hero/Hero";
import { Pause } from "@/components/sections/pause/Pause";
import { Services } from "@/components/sections/services/Services";
import { Testimonials } from "@/components/sections/testimonials/Testimonials";

export default function HomePage() {
  return (
    <main id="conteudo" className="relative">
      {/* Linha decorativa que percorre a página até a borboleta do contato */}
      <ButterflyThread />
      <Hero />
      <About />
      <Pause />
      <Approach />
      <Services />
      <Testimonials />
      <Education />
      <Faq />
      <Contact />
    </main>
  );
}

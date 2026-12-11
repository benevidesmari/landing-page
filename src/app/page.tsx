import { ButterflyThread } from "@/components/layout/ButterflyThread";
import { About } from "@/components/sections/About";
import { Approach } from "@/components/sections/Approach";
import { Contact } from "@/components/sections/Contact";
import { Education } from "@/components/sections/Education";
import { Faq } from "@/components/sections/Faq";
import { Hero } from "@/components/sections/Hero";
import { Services } from "@/components/sections/Services";
import { Testimonials } from "@/components/sections/Testimonials";

export default function HomePage() {
  return (
    <main id="conteudo" className="relative">
      {/* Linha decorativa que percorre a página até a borboleta do contato */}
      <ButterflyThread />
      <Hero />
      <About />
      <Approach />
      <Services />
      <Testimonials />
      <Education />
      <Faq />
      <Contact />
    </main>
  );
}

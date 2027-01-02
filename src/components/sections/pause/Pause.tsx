import { BreathingPause } from "@/components/sections/pause/BreathingPause";

/** Uma pausa para respirar, logo depois do "Quem sou". */
export function Pause() {
  return (
    <section id="pausa" aria-labelledby="pausa-titulo" className="mx-auto max-w-site px-gutter pb-secao">
      <BreathingPause />
    </section>
  );
}

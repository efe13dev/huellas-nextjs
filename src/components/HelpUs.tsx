import Link from "next/link";
import { type JSX } from "react";

import { Button } from "@/components/ui/button";

const NEEDS = ["Cuidado veterinario", "Refugio seguro", "Alimentación", "Mucho amor"];

function HelpUs(): JSX.Element {
  return (
    <section className="bg-yellow">
      <div className="mx-auto grid max-w-[1400px] gap-x-12 gap-y-10 px-4 py-20 sm:px-8 md:py-28 lg:grid-cols-2">
        <div>
          <h2 className="poster text-[17vw] md:text-9xl">Ayúdanos a hacer la diferencia</h2>
          <Button asChild size="lg" className="mt-8">
            <Link href="#" target="_blank" rel="noopener noreferrer">
              Ayúdanos con una donación
            </Link>
          </Button>
        </div>

        <div className="space-y-5 text-xl leading-relaxed">
          <p>
            Cada día luchamos por dar una segunda oportunidad a animales abandonados. Sin recibir
            ningún tipo de subvención, dependemos completamente de la generosidad de personas como
            tú.
          </p>
          <p>
            Tu apoyo es crucial para proporcionarles alimento, atención veterinaria y un hogar
            temporal mientras encuentran una familia para siempre.
          </p>
          <ul className="!mt-10 border-b-2 border-foreground">
            {NEEDS.map((need) => (
              <li
                key={need}
                className="poster border-t-2 border-foreground py-4 text-4xl md:text-5xl"
              >
                {need}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default HelpUs;

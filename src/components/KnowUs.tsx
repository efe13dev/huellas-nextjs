import Image from "next/image";
import Link from "next/link";
import { type JSX } from "react";

import { Button } from "@/components/ui/button";

const STATS = [
  { value: "+200", label: "Rescatados" },
  { value: "+150", label: "Adoptados" },
  { value: "+50", label: "Voluntarios" },
];

function KnowUs(): JSX.Element {
  return (
    <section className="mx-auto max-w-[1400px] px-4 py-20 sm:px-8 md:py-28">
      <div className="grid gap-x-12 gap-y-8 lg:grid-cols-2">
        <h2 className="poster text-[17vw] md:text-9xl">Nuestra misión</h2>
        <div className="space-y-5 text-xl leading-relaxed">
          <p>
            En <strong>Protectora Huellas</strong>, nos dedicamos a rescatar, cuidar y encontrar
            hogares amorosos para animales abandonados y maltratados. Cada animal que llega a
            nosotros recibe atención veterinaria, amor y la oportunidad de una nueva vida.
          </p>
          <p>
            Nuestro equipo de voluntarios trabaja incansablemente para asegurar que cada adopción
            sea exitosa y que tanto las familias como los animales encuentren la felicidad que
            merecen.
          </p>
          <div className="flex flex-wrap gap-3 pt-3">
            <Button asChild size="lg">
              <Link href="/adoptions">Ver adopciones</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Contáctanos</Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="mt-16 grid md:mt-24 lg:grid-cols-[1.6fr_1fr]">
        <Image
          src="/know-us-image-optimized.webp"
          alt="Perro de la protectora tumbado, mirando a cámara"
          width={1920}
          height={1221}
          sizes="(min-width: 1024px) 860px, 100vw"
          className="h-full w-full object-cover"
        />
        <dl className="flex flex-col justify-between gap-6 bg-sky p-6 md:p-10">
          {STATS.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="text-xl font-semibold">{stat.label}</dt>
              <dd className="poster text-8xl md:text-9xl">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export default KnowUs;

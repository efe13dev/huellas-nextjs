import type { Metadata } from "next";

import React, { Suspense } from "react";

import { type TursoDataResponse } from "@/types";

import AnimalCardSkeletonGrid from "@/components/AnimalCardSkeletonGrid";
import AnimalPoster from "@/components/AnimalPoster";
import { getAdoptions } from "@/db/clientTurso";

export const dynamic = "force-dynamic";

export const revalidate = 0;

export const metadata: Metadata = {
  title: "Animales en adopción",
};

async function AnimalsGrid(): Promise<React.JSX.Element> {
  const data: TursoDataResponse = await getAdoptions();
  const animals = data.rows;

  if (animals.length === 0) {
    return (
      <div className="border-t-2 border-foreground pt-6">
        <h2 className="text-4xl">No hay animales disponibles</h2>
        <p className="mt-3 max-w-md text-lg">
          En este momento no tenemos animales disponibles para adopción, pero vuelve pronto.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
      {animals.map((animal) => (
        <AnimalPoster key={animal.id} animal={animal} />
      ))}
    </div>
  );
}

export default function Adoptions(): React.JSX.Element {
  return (
    <main className="mx-auto w-full max-w-[1400px] px-4 pb-24 pt-10 sm:px-8 md:pt-16">
      <div className="mb-10 flex flex-col gap-6 md:mb-14 lg:flex-row lg:items-end lg:justify-between">
        <h1 className="poster text-[17.5vw] md:text-[min(13vw,12rem)]">
          Animales
          <br />
          en adopción
        </h1>
        <p className="max-w-sm text-xl font-medium leading-snug lg:pb-3">
          Cada uno de estos animales está esperando una familia que les brinde el amor y cuidado que
          merecen.
        </p>
      </div>

      <Suspense fallback={<AnimalCardSkeletonGrid />}>
        <AnimalsGrid />
      </Suspense>
    </main>
  );
}

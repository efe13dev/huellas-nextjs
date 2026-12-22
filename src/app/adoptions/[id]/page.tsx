import type { Metadata } from "next";

import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import React from "react";

import { type AnimalType, type TursoDataResponse } from "@/types";

import ImageSlider from "@/components/ImageSlider";
import TearTabs from "@/components/TearTabs";
import { Button } from "@/components/ui/button";
import { getOneAdoption } from "@/db/clientTurso";
import {
  translateAge,
  translateSize,
  translateGenre,
  traducirTipo,
  getFallbackImage,
  paperFor,
  parsePhotos,
  posterSize,
  sizedImage,
} from "@/lib/utils";

const truncate = (text: string, max = 155): string => {
  const clean = text.replace(/\s+/g, " ").trim();

  if (clean.length <= max) return clean;

  const cut = clean.slice(0, max);

  return cut.slice(0, cut.lastIndexOf(" ")).trimEnd() + "…";
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const data: TursoDataResponse = await getOneAdoption(id);
  const adoption: AnimalType | undefined = data.rows[0];

  if (adoption === undefined) {
    return { title: "Animal no encontrado" };
  }

  const description = truncate(adoption.description);
  const photo = parsePhotos(adoption.photos)[0];

  return {
    title: `${adoption.name} en adopción`,
    description,
    openGraph: {
      title: `${adoption.name} en adopción`,
      description,
      type: "website",
      locale: "es_ES",
      siteName: "Protectora Huellas",
      images: [photo !== undefined ? sizedImage(photo, 1200) : getFallbackImage(adoption.type)],
    },
  };
}

const AdoptionDetailPage = async ({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<React.JSX.Element> => {
  const { id } = await params;
  const data: TursoDataResponse = await getOneAdoption(id);
  const adoption: AnimalType | undefined = data.rows[0];

  if (adoption === undefined) {
    notFound();
  }

  const photos = parsePhotos(adoption.photos);
  const fallbackImg = getFallbackImage(adoption.type);
  const contactHref = `/contact?adoption=${encodeURIComponent(adoption.name)}`;

  const facts = [
    ["Tipo", traducirTipo(adoption.type)],
    ["Edad", translateAge(adoption.age)],
    ["Tamaño", translateSize(adoption.size)],
    ["Género", translateGenre(adoption.genre)],
  ];

  return (
    <main className={paperFor(adoption.id)}>
      <div className="bg-paper">
        <div className="mx-auto grid max-w-[1400px] gap-x-12 gap-y-6 px-4 pb-14 pt-6 sm:px-8 lg:grid-cols-2 lg:grid-rows-[auto_1fr] lg:pb-20">
          <div className="[container-type:inline-size] lg:col-start-2">
            <Link
              href="/adoptions"
              className="inline-flex items-center gap-2 py-2 font-semibold decoration-2 underline-offset-4 hover:underline"
            >
              <ArrowLeft aria-hidden="true" className="h-5 w-5" />
              Volver a adopciones
            </Link>
            <p className="mt-4 text-xl font-semibold">Se busca familia para</p>
            <h1
              className="poster mt-2 whitespace-nowrap"
              style={{ fontSize: `min(${posterSize(adoption.name)}, 20rem)` }}
            >
              {adoption.name}
            </h1>
          </div>

          <div className="min-w-0 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:pt-3">
            {photos.length > 0 ? (
              <ImageSlider images={photos} fallbackImage={fallbackImg} name={adoption.name} />
            ) : (
              <img
                src={fallbackImg}
                alt={`Imagen de ${adoption.name}`}
                className="aspect-square w-full object-cover"
                decoding="async"
              />
            )}
          </div>

          <div>
            <dl className="grid grid-cols-2 gap-x-6 border-b-2 border-foreground">
              {facts.map(([label, value]) => (
                <div key={label} className="border-t-2 border-foreground py-3">
                  <dt className="font-medium">{label}</dt>
                  <dd className="poster text-3xl md:text-4xl">{value}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-8 max-w-prose space-y-4 text-lg">
              <h2 className="text-3xl">Sobre {adoption.name}</h2>
              {adoption.description.split("\n\n").map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <Button asChild size="lg" className="mt-8 hidden w-full text-xl lg:flex">
              <Link href={contactHref}>Adoptar a {adoption.name}</Link>
            </Button>
          </div>
        </div>
      </div>
      <div className="bg-foreground">
        <TearTabs text={adoption.name} count={9} className="md:hidden" />
        <TearTabs text={adoption.name} count={25} className="hidden h-28 md:flex" />
      </div>

      <div className="sticky bottom-0 z-30 bg-foreground px-4 pt-3 [padding-bottom:max(0.75rem,env(safe-area-inset-bottom))] lg:hidden">
        <Button
          asChild
          size="lg"
          className="w-full bg-paper text-foreground hover:bg-background hover:text-foreground"
        >
          <Link href={contactHref}>Adoptar a {adoption.name}</Link>
        </Button>
      </div>
    </main>
  );
};

export default AdoptionDetailPage;

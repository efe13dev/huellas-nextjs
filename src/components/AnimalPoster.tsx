import Link from "next/link";

import { type AnimalType } from "@/types";

import LinkArrow from "@/components/LinkArrow";
import TearTabs from "@/components/TearTabs";
import {
  describeAnimal,
  getFallbackImage,
  paperFor,
  parsePhotos,
  posterSize,
  sizedImage,
} from "@/lib/utils";

interface AnimalPosterProps {
  animal: AnimalType;
  heading?: "h2" | "h3";
}

export default function AnimalPoster({
  animal,
  heading: Heading = "h2",
}: AnimalPosterProps): React.JSX.Element {
  const photo = parsePhotos(animal.photos)[0];

  return (
    <Link href={`/adoptions/${animal.id}`} className={`group flex flex-col ${paperFor(animal.id)}`}>
      <div className="flex flex-1 flex-col bg-paper p-4 [container-type:inline-size] sm:p-5">
        <p className="font-semibold">Se busca familia para</p>
        <Heading
          className="poster mt-2 whitespace-nowrap"
          style={{ fontSize: posterSize(animal.name) }}
        >
          {animal.name}
        </Heading>
        <div className="relative mt-4 min-h-[100cqw] flex-1 overflow-hidden bg-foreground/10">
          <img
            src={photo !== undefined ? sizedImage(photo, 800) : getFallbackImage(animal.type)}
            alt=""
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
            decoding="async"
          />
        </div>
        <p className="mt-4 flex items-center justify-between gap-3 font-semibold">
          {describeAnimal(animal)}
          <LinkArrow />
        </p>
      </div>
      <TearTabs text={animal.name} />
    </Link>
  );
}

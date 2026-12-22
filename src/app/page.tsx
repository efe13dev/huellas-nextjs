import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Suspense } from "react";

import type { AnimalType, NewsItem } from "@/types";

import AnimalCardSkeleton from "@/components/AnimalCardSkeleton";
import AnimalPoster from "@/components/AnimalPoster";
import AnimatedNewsList from "@/components/AnimatedNewsList";
import NewsSkeleton from "@/components/NewsSkeleton";
import { Button } from "@/components/ui/button";
import { getAdoptions, getNews } from "@/db/clientTurso";
import quotes from "@/lib/quotes.json";
import { describeAnimal } from "@/lib/utils";

export const dynamic = "force-dynamic";

async function latestAnimals(): Promise<AnimalType[]> {
  try {
    return (await getAdoptions(6)).rows;
  } catch (error) {
    console.error("Error cargando animales destacados:", error);

    return [];
  }
}

async function HeroTabs(): Promise<React.JSX.Element> {
  const animals = await latestAnimals();

  return (
    <nav aria-label="Animales que buscan familia" className="flex h-full gap-0.5">
      {animals.map((animal, index) => (
        <Link
          key={animal.id}
          href={`/adoptions/${animal.id}`}
          className="tab animate-unfold relative flex min-w-0 flex-1 items-center justify-center px-2 hover:z-10 focus-visible:z-10 lg:flex-col lg:items-start lg:justify-start lg:px-5 lg:pt-7"
          style={{ animationDelay: `${500 + index * 70}ms` }}
        >
          <span className="poster text-2xl [writing-mode:vertical-rl] lg:text-5xl lg:[writing-mode:horizontal-tb]">
            {animal.name}
          </span>
          <span className="mt-1.5 hidden text-sm font-semibold lg:block">
            {describeAnimal(animal)}
          </span>
        </Link>
      ))}
      <span aria-hidden="true" className="tab tab-torn flex-1" />
    </nav>
  );
}

async function FeaturedAnimals(): Promise<React.JSX.Element | null> {
  const animals = await latestAnimals();

  if (animals.length === 0) return null;

  return (
    <section className="mx-auto w-full max-w-[1400px] px-4 pt-20 sm:px-8 md:pt-28">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-8 gap-y-4 md:mb-12">
        <h2 className="poster text-[15vw] md:text-8xl">Los que esperan</h2>
        <Button asChild size="lg" variant="outline">
          <Link href="/adoptions">
            Ver todos
            <ArrowRight className="h-5 w-5" />
          </Link>
        </Button>
      </div>
      <div className="grid gap-x-6 gap-y-12 md:grid-cols-3">
        {animals.slice(0, 3).map((animal) => (
          <AnimalPoster key={animal.id} animal={animal} heading="h3" />
        ))}
      </div>
    </section>
  );
}

async function NewsSection(): Promise<React.JSX.Element> {
  let news: NewsItem[];

  try {
    news = await getNews();
  } catch (error) {
    console.error("Error cargando noticias:", error);

    return (
      <p className="border-t-2 border-foreground pt-6 text-lg">
        No hemos podido cargar las noticias. Recarga la página para intentarlo de nuevo.
      </p>
    );
  }

  if (news.length === 0) {
    return <p className="border-t-2 border-foreground pt-6 text-lg">Todavía no hay noticias.</p>;
  }

  return <AnimatedNewsList news={news} />;
}

const HELP = [
  {
    title: "Adopta",
    desc: "Dale un hogar a quien más lo necesita",
    href: "/adoptions",
  },
  {
    title: "Hazte voluntario",
    desc: "Únete a nuestro equipo de voluntarios",
    href: "/contact",
  },
  { title: "Dona", desc: "Tu aportación salva vidas cada día" },
];

export default function NewsPage(): React.JSX.Element {
  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  return (
    <main className="flex w-full flex-col">
      {/* Cartel */}
      <section className="relative isolate overflow-x-clip bg-yellow">
        <Image
          src="/perro-trama.png"
          alt=""
          width={1500}
          height={1065}
          unoptimized
          priority
          className="animate-fade-in absolute -right-[22%] bottom-0 -z-10 w-[125%] max-w-none md:-right-[7%] md:w-[52%] md:max-w-[820px]"
        />
        <div className="mx-auto max-w-[1400px] px-4 pb-[70vw] pt-4 sm:px-8 md:pb-10 md:pt-6">
          <h1 className="poster whitespace-nowrap text-[25.5vw] md:text-[min(16vw,17rem)]">
            <span className="block overflow-hidden pt-[0.04em]">
              <span className="animate-rise block">Se busca</span>
            </span>
            <span className="block overflow-hidden pt-[0.04em]">
              <span className="animate-rise block [animation-delay:120ms]">familia</span>
            </span>
          </h1>
          <p className="mt-5 max-w-md text-xl font-semibold leading-snug md:max-w-sm lg:max-w-md">
            Cada huella cuenta, cada vida importa. Rescatamos y cuidamos animales abandonados en
            Murcia hasta que alguien se los lleva a casa.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href="/adoptions">Ver adopciones</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/about">Quiénes somos</Link>
            </Button>
          </div>
        </div>
      </section>
      <div className="h-32 lg:h-36">
        <Suspense fallback={<div className="h-full bg-yellow" />}>
          <HeroTabs />
        </Suspense>
      </div>

      <Suspense
        fallback={
          <div className="mx-auto grid w-full max-w-[1400px] gap-6 px-4 pt-20 sm:px-8 md:grid-cols-3 md:pt-28">
            <AnimalCardSkeleton />
            <AnimalCardSkeleton />
            <AnimalCardSkeleton />
          </div>
        }
      >
        <FeaturedAnimals />
      </Suspense>

      {/* Noticias */}
      <section className="mx-auto w-full max-w-[1400px] px-4 py-20 sm:px-8 md:py-28">
        <h2 className="poster mb-8 text-[15vw] md:mb-12 md:text-8xl">Últimas noticias</h2>
        <Suspense fallback={<NewsSkeleton />}>
          <NewsSection />
        </Suspense>
      </section>

      {/* Cómo ayudar */}
      <section className="bg-pink">
        <div className="mx-auto grid max-w-[1400px] gap-10 px-4 py-20 sm:px-8 md:py-28 lg:grid-cols-[1fr_1.3fr]">
          <h2 className="poster text-[24vw] md:text-[11rem]">Echa una mano</h2>
          <ul className="self-end border-b-2 border-foreground">
            {HELP.map((item) => {
              const row = (
                <>
                  <span>
                    <span className="poster block text-5xl md:text-7xl">{item.title}</span>
                    <span className="mt-2 block text-lg font-medium">{item.desc}</span>
                  </span>
                  {item.href !== undefined && (
                    <ArrowRight
                      aria-hidden="true"
                      className="h-10 w-10 flex-shrink-0 transition-transform duration-300 group-hover:translate-x-2 md:h-14 md:w-14"
                    />
                  )}
                </>
              );
              const rowClass = "flex items-center justify-between gap-6 py-6";

              return (
                <li key={item.title} className="border-t-2 border-foreground">
                  {item.href !== undefined ? (
                    <Link href={item.href} className={`group ${rowClass}`}>
                      {row}
                    </Link>
                  ) : (
                    <div className={rowClass}>{row}</div>
                  )}
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* Frase */}
      <figure className="bg-foreground text-background">
        <div className="mx-auto max-w-[1400px] px-4 pt-20 sm:px-8 md:pt-28">
          <blockquote className="max-w-5xl font-display text-4xl font-extrabold leading-[1.05] [font-stretch:75%] md:text-6xl">
            «{randomQuote.text}»
          </blockquote>
          <figcaption className="mt-5 text-lg text-background/70">{randomQuote.author}</figcaption>
        </div>
      </figure>
    </main>
  );
}

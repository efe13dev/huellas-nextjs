import type { Metadata } from "next";

import Image from "next/image";
import { type JSX } from "react";

import HelpUs from "@/components/HelpUs";
import KnowUs from "@/components/KnowUs";

export const metadata: Metadata = {
  title: "Quiénes somos",
};

export default function Component(): JSX.Element {
  return (
    <main>
      <div className="relative isolate overflow-clip bg-mint">
        <Image
          src="/hocico-trama.png"
          alt=""
          width={1500}
          height={1000}
          unoptimized
          priority
          className="animate-fade-in absolute -right-[10%] bottom-0 -z-10 w-[120%] max-w-none md:right-0 md:w-[56%]"
        />
        <div className="mx-auto max-w-[1400px] px-4 pb-[84vw] pt-10 sm:px-8 md:pb-28 md:pt-16">
          <h1 className="poster text-[27vw] md:text-[min(16vw,15rem)]">
            Quiénes
            <br />
            somos
          </h1>
          <p className="mt-6 max-w-xs text-xl font-semibold leading-snug">
            Conoce nuestra historia, misión y cómo puedes ser parte del cambio.
          </p>
        </div>
      </div>
      <KnowUs />
      <HelpUs />
    </main>
  );
}

import type { Metadata } from "next";

import { Suspense, type JSX } from "react";

import ContactForm from "@/components/ContactForm";
import { Skeleton } from "@/components/ui/skeleton";

export const metadata: Metadata = {
  title: "Contacto",
};

export default function Component(): JSX.Element {
  return (
    <main className="flex-1 bg-sky">
      <div className="mx-auto grid max-w-[1400px] gap-x-12 gap-y-10 px-4 pb-20 pt-10 sm:px-8 md:pb-28 md:pt-16 lg:grid-cols-2">
        <div>
          <h1 className="poster text-[21vw] md:text-[min(13vw,11.5rem)] lg:text-[min(11.5vw,10.5rem)]">
            Ponte en
            <br />
            contacto
          </h1>
          <p className="mt-6 max-w-md text-xl font-semibold leading-snug">
            ¿Tienes alguna pregunta o quieres adoptar uno de nuestros animales? Estamos aquí para
            ayudarte.
          </p>
        </div>

        <Suspense fallback={<Skeleton className="h-[640px] w-full rounded-none bg-background" />}>
          <ContactForm />
        </Suspense>
      </div>
    </main>
  );
}

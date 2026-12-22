import Link from "next/link";

import { Button } from "@/components/ui/button";

export default function NotFound(): React.JSX.Element {
  return (
    <main className="flex flex-1 flex-col bg-yellow">
      <div className="mx-auto w-full max-w-[1400px] px-4 py-16 sm:px-8 md:py-24">
        <h1 className="poster text-[17.5vw] md:text-[min(13vw,12rem)]">
          Animal no
          <br />
          encontrado
        </h1>
        <p className="mt-6 max-w-md text-xl font-medium leading-snug">
          Lo sentimos, no pudimos encontrar la información de este animal.
        </p>
        <Button asChild size="lg" className="mt-8">
          <Link href="/adoptions">Volver a adopciones</Link>
        </Button>
      </div>
    </main>
  );
}

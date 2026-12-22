"use client";

import { Button } from "@/components/ui/button";

function ErrorPage({ error, reset }: { error: Error; reset: () => void }): React.JSX.Element {
  console.error(error);

  return (
    <main className="flex flex-1 flex-col bg-yellow">
      <div className="mx-auto w-full max-w-[1400px] px-4 py-16 sm:px-8 md:py-24">
        <h1 className="poster text-[19vw] md:text-[min(13vw,12rem)]">Algo ha salido mal</h1>
        <p className="mt-6 max-w-md text-xl font-medium leading-snug">
          Ha ocurrido un error inesperado. Por favor, inténtalo de nuevo.
        </p>
        <Button onClick={reset} size="lg" className="mt-8">
          Reintentar
        </Button>
      </div>
    </main>
  );
}

export default ErrorPage;

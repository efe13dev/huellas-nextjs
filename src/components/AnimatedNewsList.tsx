"use client";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";

import type { NewsItem } from "@/types";

import NewsTypeTag from "@/components/NewsTypeTag";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn, formatDate, sizedImage } from "@/lib/utils";

// Función para formatear el contenido separando párrafos con líneas en blanco
const formatNewsContent = (content: string): string[] =>
  content
    .split(/\. /)
    .map((sentence) => sentence.trim())
    .filter((sentence) => sentence.length > 0)
    .map((sentence, index, array) => {
      // Agregar el punto de vuelta excepto en la última oración si ya lo tiene
      const needsPeriod =
        !sentence.endsWith(".") && !sentence.endsWith("!") && !sentence.endsWith("?");

      return needsPeriod && index < array.length - 1 ? sentence + "." : sentence;
    });

export default function AnimatedNewsList({ news }: { news: NewsItem[] }): JSX.Element {
  const INITIAL_COUNT = 5;
  const LOAD_MORE_COUNT = 5;
  const [visibleCount, setVisibleCount] = useState(INITIAL_COUNT);

  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  // Estado para mostrar el botón de scroll to top
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Detectar scroll para mostrar/ocultar el botón
  useEffect(() => {
    const handleScroll = (): void => {
      setShowScrollTop(window.scrollY > 300);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleScrollToTop = (): void => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    window.scrollTo({ top: 0, behavior: reduced ? "auto" : "smooth" });
  };

  const toggleExpanded = (itemId: string): void => {
    setExpandedItems((prev) => {
      const newSet = new Set(prev);

      if (newSet.has(itemId)) {
        newSet.delete(itemId);
      } else {
        newSet.add(itemId);
      }

      return newSet;
    });
  };

  const handleLoadMore = (): void => {
    setVisibleCount((prev) => Math.min(prev + LOAD_MORE_COUNT, news.length));
  };

  // Calcular qué noticias mostrar
  const visibleNews = news.slice(0, visibleCount);
  const hasMoreNews = visibleCount < news.length;

  return (
    <>
      <div className="grid gap-x-8 gap-y-12 md:grid-cols-2 md:gap-y-16">
        {visibleNews.map((item, index) => {
          const lead = index === 0;
          const expanded = expandedItems.has(item.id.toString());
          const isLongContent = item.content.length > 175;
          const image = item.image?.trim() ?? "";

          return (
            <article
              key={item.id}
              className={cn(
                "flex flex-col gap-5 border-t-2 border-foreground pt-5",
                lead && "md:col-span-2 lg:grid lg:grid-cols-[1.4fr_1fr] lg:gap-10",
              )}
            >
              {image !== "" && (
                <Dialog>
                  <DialogTrigger
                    aria-label={`Ampliar imagen: ${item.title}`}
                    className="group relative block aspect-[3/2] w-full cursor-zoom-in overflow-hidden bg-muted"
                  >
                    <img
                      src={sizedImage(image, 800)}
                      srcSet={[480, 800, 1200]
                        .map((w) => `${sizedImage(image, w)} ${w}w`)
                        .join(", ")}
                      sizes={
                        lead
                          ? "(min-width: 1024px) 780px, 100vw"
                          : "(min-width: 768px) 660px, 100vw"
                      }
                      alt=""
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                  </DialogTrigger>
                  <DialogContent
                    aria-describedby={undefined}
                    className="max-w-4xl border-none bg-transparent p-0 shadow-none"
                  >
                    <DialogTitle className="sr-only">{item.title}</DialogTitle>
                    <img
                      src={sizedImage(image, 1600)}
                      alt={item.title}
                      className="max-h-[90vh] w-full object-contain"
                    />
                  </DialogContent>
                </Dialog>
              )}

              <div className="flex flex-col items-start gap-3">
                <div className="flex flex-wrap items-center gap-3">
                  {item.type != null && item.type.trim() !== "" && <NewsTypeTag type={item.type} />}
                  <time dateTime={item.date} className="font-medium text-muted-foreground">
                    {formatDate(item.date)}
                  </time>
                </div>

                <h3 className={cn("text-3xl", lead ? "md:text-6xl" : "md:text-4xl")}>
                  {item.title}
                </h3>

                {expanded ? (
                  <div className="max-w-prose space-y-4 text-lg">
                    {formatNewsContent(item.content).map((paragraph, i) => (
                      <p key={i}>{paragraph}</p>
                    ))}
                  </div>
                ) : (
                  <p className="line-clamp-3 max-w-prose text-lg">{item.content}</p>
                )}

                {isLongContent && (
                  <button
                    type="button"
                    aria-expanded={expanded}
                    onClick={() => {
                      toggleExpanded(item.id.toString());
                    }}
                    className="py-1 font-semibold underline decoration-2 underline-offset-4 hover:text-primary"
                  >
                    {expanded ? "Leer menos" : "Leer más"}
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Botón Cargar más */}
      {hasMoreNews && (
        <Button
          type="button"
          size="lg"
          variant="outline"
          onClick={handleLoadMore}
          className="mt-14 w-full md:w-auto"
        >
          Cargar más noticias
        </Button>
      )}

      {/* Botón flotante scroll to top */}
      {showScrollTop && (
        <button
          type="button"
          aria-label="Volver arriba"
          onClick={handleScrollToTop}
          className="fixed bottom-6 right-6 z-40 rounded-full bg-foreground p-3.5 text-background ring-2 ring-background transition-colors hover:bg-primary"
        >
          <ArrowUp className="h-6 w-6" />
        </button>
      )}
    </>
  );
}

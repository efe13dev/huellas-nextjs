"use client";

import { ChevronLeft, ChevronRight } from "lucide-react";
import React, { useCallback, useEffect, useRef, useState } from "react";

import { sizedImage } from "@/lib/utils";

interface ImageSliderProps {
  images: string[];
  fallbackImage: string;
  name: string;
}

const DogLoader = (): React.JSX.Element => (
  <div
    aria-hidden="true"
    className="absolute inset-0 z-0 flex flex-col items-center justify-center gap-3"
  >
    <svg
      className="animate-pulse"
      width="56"
      height="56"
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <ellipse
        cx="28"
        cy="22"
        rx="10"
        ry="14"
        fill="hsl(25 65% 48%)"
        transform="rotate(-15 28 22)"
      />
      <ellipse
        cx="72"
        cy="22"
        rx="10"
        ry="14"
        fill="hsl(25 65% 48%)"
        transform="rotate(15 72 22)"
      />
      <circle cx="50" cy="52" r="28" fill="hsl(25 65% 48%)" />
      <circle cx="40" cy="46" r="5" fill="white" />
      <circle cx="60" cy="46" r="5" fill="white" />
      <circle cx="41.5" cy="47" r="2.5" fill="hsl(20 25% 10%)" />
      <circle cx="61.5" cy="47" r="2.5" fill="hsl(20 25% 10%)" />
      <ellipse cx="50" cy="58" rx="5" ry="3.5" fill="hsl(20 25% 10%)" />
      <ellipse cx="50" cy="61" rx="6" ry="4" fill="hsl(0 72% 51% / 0.6)" />
      <ellipse cx="33" cy="56" rx="6" ry="4" fill="hsl(25 55% 58%)" opacity="0.5" />
      <ellipse cx="67" cy="56" rx="6" ry="4" fill="hsl(25 55% 58%)" opacity="0.5" />
    </svg>
    <p className="animate-pulse text-sm font-medium text-muted-foreground">Cargando…</p>
  </div>
);

const SliderImage = ({
  src,
  fallbackImage,
  name,
  index,
  priority,
}: {
  src: string;
  fallbackImage: string;
  name: string;
  index: number;
  priority: boolean;
}): React.JSX.Element => {
  const [error, setError] = useState(false);
  const imgRef = useRef<HTMLImageElement>(null);

  // El error puede dispararse antes de la hidratación; comprobar el estado real del <img>
  const checkLoaded = useCallback((): void => {
    const el = imgRef.current;

    if (el !== null && el.complete && el.naturalWidth === 0) {
      setError(true);
    }
  }, []);

  useEffect(() => {
    checkLoaded();
  }, [checkLoaded]);

  const shown = error ? fallbackImage : src;

  return (
    <>
      <img
        aria-hidden="true"
        src={sizedImage(shown, 160)}
        alt=""
        className="absolute inset-0 h-full w-full scale-110 object-cover blur-2xl"
        loading="lazy"
        decoding="async"
      />
      <img
        ref={imgRef}
        src={sizedImage(shown, 1200)}
        alt={`Foto ${index + 1} de ${name}`}
        className="relative h-full w-full object-contain"
        fetchPriority={priority ? "high" : "auto"}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        onLoad={checkLoaded}
        onError={() => {
          setError(true);
        }}
      />
    </>
  );
};

const ImageSlider: React.FC<ImageSliderProps> = ({ images, fallbackImage, name }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const goToPrevious = useCallback(() => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  }, [images.length]);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  }, [images.length]);

  // Keyboard navigation
  useEffect(() => {
    function handleKeyPress(event: KeyboardEvent): void {
      if (event.key === "ArrowLeft") {
        goToPrevious();
      } else if (event.key === "ArrowRight") {
        goToNext();
      }
    }

    window.addEventListener("keydown", handleKeyPress);

    return function cleanup() {
      window.removeEventListener("keydown", handleKeyPress);
    };
  }, [goToPrevious, goToNext]);

  return (
    <div className="relative h-full w-full">
      <div className="relative aspect-square overflow-hidden bg-foreground/10 lg:aspect-[4/5] lg:max-h-[80vh] lg:w-full">
        <DogLoader />

        <div key={currentIndex} className="animate-fade-in absolute inset-0">
          <SliderImage
            src={images[currentIndex] ?? fallbackImage}
            fallbackImage={fallbackImage}
            name={name}
            index={currentIndex}
            priority={currentIndex === 0}
          />
        </div>

        {/* Navigation buttons */}
        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={goToPrevious}
              className="absolute bottom-0 right-14 z-10 bg-foreground p-4 text-background transition-colors hover:bg-primary"
              aria-label="Imagen anterior"
            >
              <ChevronLeft className="h-6 w-6" />
            </button>
            <button
              type="button"
              onClick={goToNext}
              className="absolute bottom-0 right-0 z-10 bg-foreground p-4 text-background transition-colors hover:bg-primary"
              aria-label="Siguiente imagen"
            >
              <ChevronRight className="h-6 w-6" />
            </button>
          </>
        )}

        {/* Image counter */}
        {images.length > 1 && (
          <div className="absolute bottom-0 right-28 z-10 flex h-14 items-center bg-foreground px-4 font-semibold tabular-nums text-background">
            {currentIndex + 1} / {images.length}
          </div>
        )}
      </div>

      {/* Thumbnails */}
      {images.length > 1 && (
        <div className="mt-3 flex gap-3 overflow-x-auto p-1">
          {images.map((src, index) => (
            <button
              key={index}
              type="button"
              aria-label={`Ver foto ${index + 1}`}
              aria-current={index === currentIndex}
              onClick={() => {
                setCurrentIndex(index);
              }}
              className={`h-16 w-16 flex-shrink-0 overflow-hidden sm:h-20 sm:w-20 ${
                index === currentIndex
                  ? "outline outline-[3px] outline-foreground"
                  : "opacity-70 hover:opacity-100"
              }`}
            >
              <img
                src={sizedImage(src, 160)}
                alt=""
                className="h-full w-full object-cover"
                loading="lazy"
                decoding="async"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default ImageSlider;

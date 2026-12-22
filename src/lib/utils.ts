import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

import type { AnimalType } from "@/types";

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

// Función auxiliar para traducir la edad
export const translateAge = (age: string): string => {
  switch (age.toLowerCase()) {
    case "puppy":
      return "Cachorro";
    case "young":
      return "Adulto Joven";
    case "adult":
      return "Adulto";
    case "senior":
      return "Anciano";
    default:
      return age; // Devuelve el valor original si no coincide con ningún caso
  }
};

// Función auxiliar para traducir el tamaño
export const translateSize = (size: string): string => {
  switch (size.toLowerCase()) {
    case "small":
      return "Pequeño";
    case "medium":
      return "Mediano";
    case "big":
      return "Grande";
    default:
      return size;
  }
};

// Función auxiliar para traducir el género
export const translateGenre = (genre: string): string => {
  switch (genre.toLowerCase()) {
    case "male":
      return "Macho";
    case "female":
      return "Hembra";
    default:
      return "Desconocido";
  }
};

// Función auxiliar para traducir el tipo de mascota
export const traducirTipo = (type: string): string => {
  switch (type.toLowerCase()) {
    case "dog":
      return "Perro";
    case "cat":
      return "Gato";
    default:
      return "Otro";
  }
};

// Determinar la imagen de respaldo según el tipo de mascota
export const getFallbackImage = (type: string): string => {
  switch (type.toLowerCase()) {
    case "dog":
      return "/card-image-dog.jpg";
    case "cat":
      return "/card-image-cat.jpg";
    default:
      return "/card-image.jpg";
  }
};

// Función auxiliar para formatear la fecha
export function formatDate(dateString: string): string {
  const date = new Date(dateString);

  return date.toLocaleDateString("es-ES", {
    day: "numeric",
    month: "long",
    timeZone: "Europe/Madrid",
  });
}

// Parsea la columna photos (JSON en texto) sin lanzar en datos malformados
export function parsePhotos(photos: string): string[] {
  try {
    const parsed: unknown = JSON.parse(photos);

    return Array.isArray(parsed) ? parsed.filter((p): p is string => typeof p === "string") : [];
  } catch {
    return [];
  }
}

// Reescribe URLs de CDNs conocidos para pedir el tamaño justo; el resto pasa intacto
export function sizedImage(url: string, width: number): string {
  try {
    const { host } = new URL(url, "http://local");

    if (host === "res.cloudinary.com") {
      return url.replace("/image/upload/", `/image/upload/f_auto,q_auto,c_limit,w_${width}/`);
    }

    if (host === "images.unsplash.com") {
      return url.replace(/w=\d+(&h=\d+)?/, `w=${width}`);
    }
  } catch {
    // URL relativa o malformada: se devuelve sin tocar
  }

  return url;
}

const PAPERS = [
  "[--paper:var(--yellow)]",
  "[--paper:var(--sky)]",
  "[--paper:var(--pink)]",
  "[--paper:var(--mint)]",
];

// Cada animal conserva su color de cartel en el listado y en su ficha
export function paperFor(id: string): string {
  const hash = [...id].reduce((total, char) => (total * 8 + char.charCodeAt(0)) % 9973, 0);

  return PAPERS[hash % PAPERS.length];
}

// Tamaño para que el nombre llene el ancho del cartel; en Archivo condensada cada letra ocupa ~0,47em
export function posterSize(name: string): string {
  return `${Math.min(48, 190 / name.length).toFixed(1)}cqw`;
}

// "Gata adulta, pequeña"
export function describeAnimal({
  type,
  genre,
  age,
  size,
}: Pick<AnimalType, "type" | "genre" | "age" | "size">): string {
  const known = ["dog", "cat"].includes(type.toLowerCase());
  const text = `${known ? traducirTipo(type) : "Animal"} ${translateAge(age).toLowerCase()}, ${translateSize(size).toLowerCase()}`;

  return known && genre.toLowerCase() === "female" ? text.replace(/o(?=[\s,]|$)/g, "a") : text;
}

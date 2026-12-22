import Link from "next/link";
import { type JSX } from "react";

import { Button } from "@/components/ui/button";

const links = [
  { href: "/", label: "Noticias" },
  { href: "/adoptions", label: "Adopciones" },
  { href: "/about", label: "Quiénes somos" },
  { href: "/contact", label: "Contacto" },
];

function Footer(): JSX.Element {
  return (
    <footer className="mt-auto bg-foreground text-background [--ring:var(--yellow)]">
      <div className="mx-auto max-w-[1400px] px-4 pb-8 pt-16 [container-type:inline-size] sm:px-8 md:pt-24">
        <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="max-w-md text-lg">
              Rescatamos, cuidamos y encontramos hogares amorosos para animales abandonados en
              Murcia.
            </p>
            <Button
              asChild
              size="lg"
              className="mt-6 bg-yellow text-foreground hover:bg-background hover:text-foreground"
            >
              <Link href="#" target="_blank" rel="noopener noreferrer">
                Hacer una donación
              </Link>
            </Button>
          </div>
          <nav aria-label="Pie de página" className="grid grid-cols-2 gap-x-10 gap-y-3">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-lg font-semibold decoration-2 underline-offset-4 hover:underline"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <p
          aria-hidden="true"
          className="poster mt-16 whitespace-nowrap text-[12cqw] text-yellow md:mt-24"
        >
          Protectora Huellas
        </p>
        <p className="mt-6 text-sm text-background/70">
          &copy; {new Date().getFullYear()} Protectora Huellas. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}

export default Footer;

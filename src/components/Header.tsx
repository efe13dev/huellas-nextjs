"use client";
import { Menu, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type JSX, useState } from "react";

import { Button } from "@/components/ui/button";

const navLinks = [
  { href: "/", label: "Noticias" },
  { href: "/adoptions", label: "Adopciones" },
  { href: "/about", label: "Quiénes somos" },
  { href: "/contact", label: "Contacto" },
];

const linkClass = (active: boolean): string =>
  `font-semibold underline-offset-8 decoration-[3px] hover:underline ${active ? "underline" : ""}`;

function Header(): JSX.Element {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-yellow">
      <div className="mx-auto max-w-[1400px] px-4 sm:px-8">
        <div className="flex h-16 items-center justify-between gap-4 md:h-20">
          <Link
            href="/"
            className="flex items-center gap-2.5"
            aria-label="Protectora Huellas, inicio"
          >
            <Image
              src="/logo-huellas-opt.png"
              alt=""
              width={44}
              height={44}
              className="h-9 w-9 -rotate-12 brightness-0 md:h-11 md:w-11"
              priority
            />
            <span className="poster text-[1.7rem] md:text-4xl">Protectora Huellas</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-7 lg:flex">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                className={linkClass(pathname === link.href)}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild>
              <Link href="#" target="_blank" rel="noopener noreferrer">
                Donar
              </Link>
            </Button>
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => {
              setMobileMenuOpen(!mobileMenuOpen);
            }}
            className="-mr-2 flex h-11 w-11 items-center justify-center lg:hidden"
            aria-label="Menú de navegación"
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
          >
            {mobileMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <nav id="mobile-nav" className="flex flex-col pb-6 lg:hidden">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={pathname === link.href ? "page" : undefined}
                onClick={() => {
                  setMobileMenuOpen(false);
                }}
                className="poster border-t-2 border-foreground py-3 text-5xl aria-[current=page]:text-primary"
              >
                {link.label}
              </Link>
            ))}
            <Button asChild size="lg" className="mt-3">
              <Link
                href="#"
                onClick={() => {
                  setMobileMenuOpen(false);
                }}
                target="_blank"
                rel="noopener noreferrer"
              >
                Donar
              </Link>
            </Button>
          </nav>
        )}
      </div>
    </header>
  );
}

export default Header;

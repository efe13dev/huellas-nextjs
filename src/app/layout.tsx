import type { Metadata } from "next";

import { Archivo, Onest } from "next/font/google";

import Footer from "@/components/Footer";
import Header from "@/components/Header";
import "./globals.css";

const onest = Onest({
  subsets: ["latin"],
  variable: "--font-sans",
});

const archivo = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://huellas-protectora.vercel.app"),
  title: {
    default: "Protectora Huellas",
    template: "%s | Protectora Huellas",
  },
  description:
    "Protectora de animales Huellas en Murcia. Adopción, voluntariado y cuidado de mascotas abandonadas.",
  keywords: "protectora de animales, adopción, Murcia, perros, gatos, mascotas, refugio",
  authors: [
    {
      name: "Protectora Huellas",
      url: "https://huellas-protectora.vercel.app/",
    },
  ],
  openGraph: {
    title: "Protectora Huellas - Refugio de Animales en  Murcia",
    description:
      "Ayuda a animales necesitados. Adopta, apadrina o hazte voluntario en nuestra protectora, en Murcia.",
    url: "https://huellas-protectora.vercel.app/", // Asegúrate de cambiar esto a tu URL real
    siteName: "Protectora Huellas",
    locale: "es_ES",
    type: "website",
  },
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>): React.JSX.Element {
  return (
    <html lang="es" className={`${onest.variable} ${archivo.variable}`}>
      <body className="flex min-h-screen flex-col">
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

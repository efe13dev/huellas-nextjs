"use client";
import { Loader2, Send } from "lucide-react";
import { useSearchParams } from "next/navigation";
import React, { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { ASUNTOS, LIMITS } from "@/lib/contact";

function ContactForm(): React.JSX.Element {
  const searchParams = useSearchParams();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [formData, setFormData] = useState({
    nombre: "",
    email: "",
    asunto: "",
    mensaje: "",
  });
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const adoptionParam = searchParams.get("adoption");

    const isValidAdoption = typeof adoptionParam === "string" && adoptionParam.trim() !== "";

    setFormData((prevData) => ({
      ...prevData,
      asunto: isValidAdoption ? "adopcion" : "",
      mensaje: isValidAdoption ? `Estoy interesad@ en adoptar a ${adoptionParam}. ` : "",
    }));
  }, [searchParams]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>): void => {
    setFormData({ ...formData, [e.target.id]: e.target.value });
  };

  const handleSelectChange = (value: string): void => {
    // El select oculto de radix puede disparar un onChange con "" al autocompletar el navegador
    if (value === "") return;

    setFormData({ ...formData, asunto: value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>): void => {
    e.preventDefault();

    if (formData.asunto === "") {
      setError("Selecciona un asunto.");

      return;
    }

    setIsLoading(true);
    setError(null);
    fetch("/api/send-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(formData),
    })
      .then(async (response) => {
        setIsLoading(false);
        if (response.ok) {
          setIsModalOpen(true);
          setFormData({ nombre: "", email: "", asunto: "", mensaje: "" });
        } else {
          const data = (await response.json().catch(() => null)) as { error?: string } | null;

          setError(data?.error ?? "No hemos podido enviar el mensaje. Inténtalo de nuevo.");
        }
      })
      .catch((err) => {
        setIsLoading(false);

        console.error("Error:", err);
        setError("No hemos podido enviar el mensaje. Inténtalo de nuevo.");
      });
  };

  return (
    <div>
      <div className="bg-background p-5 sm:p-10">
        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            <div className="space-y-3">
              <label htmlFor="nombre" className="font-semibold">
                Nombre completo
              </label>
              <Input
                id="nombre"
                name="nombre"
                type="text"
                autoComplete="name"
                maxLength={LIMITS.nombre}
                value={formData.nombre}
                onChange={handleChange}
                required
                className="h-12"
                placeholder="Tu nombre completo"
              />
            </div>

            <div className="space-y-3">
              <label htmlFor="email" className="font-semibold">
                Correo electrónico
              </label>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                maxLength={LIMITS.email}
                value={formData.email}
                onChange={handleChange}
                required
                className="h-12"
                placeholder="tu@email.com"
              />
            </div>
          </div>

          <div className="space-y-3">
            <label htmlFor="asunto" className="font-semibold">
              Asunto
            </label>
            <Select value={formData.asunto} onValueChange={handleSelectChange}>
              <SelectTrigger id="asunto" className="h-12">
                {/* children explícitos: radix solo inyecta el texto del item cuando el contenido está montado */}
                <SelectValue placeholder="Selecciona un asunto">
                  {ASUNTOS[formData.asunto as keyof typeof ASUNTOS]}
                </SelectValue>
              </SelectTrigger>
              <SelectContent>
                {Object.entries(ASUNTOS).map(([value, label]) => (
                  <SelectItem key={value} value={value}>
                    {label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-3">
            <label htmlFor="mensaje" className="font-semibold">
              Mensaje
            </label>
            <Textarea
              id="mensaje"
              name="mensaje"
              value={formData.mensaje}
              onChange={handleChange}
              required
              maxLength={LIMITS.mensaje}
              rows={5}
              className="min-h-[120px] resize-y"
              placeholder="Cuéntanos en qué podemos ayudarte"
            />
          </div>

          {error !== null && (
            <p role="alert" className="font-semibold text-destructive">
              {error}
            </p>
          )}

          <div className="pt-4">
            <Button type="submit" size="lg" disabled={isLoading} className="w-full text-xl">
              {isLoading ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Enviando mensaje…
                </>
              ) : (
                <>
                  <Send className="h-5 w-5" />
                  Enviar mensaje
                </>
              )}
            </Button>
          </div>
        </form>
      </div>

      <Dialog open={isModalOpen} onOpenChange={setIsModalOpen}>
        <DialogContent>
          <DialogHeader className="space-y-4">
            <DialogTitle className="poster text-5xl">¡Mensaje enviado!</DialogTitle>
            <DialogDescription className="leading-relaxed text-muted-foreground">
              Gracias por contactarnos. Hemos recibido tu mensaje y te responderemos lo antes
              posible. Mientras tanto, puedes seguir explorando nuestros animales disponibles para
              adopción.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button
              onClick={() => {
                setIsModalOpen(false);
              }}
              className="w-full"
            >
              Entendido
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default ContactForm;

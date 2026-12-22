export const LIMITS = { nombre: 100, email: 254, mensaje: 5000 } as const;

export const ASUNTOS = {
  adopcion: "Adopción",
  voluntariado: "Voluntariado",
  donacion: "Donación",
  informacion: "Información general",
  otro: "Otro",
} as const;

export interface Contact {
  nombre: string;
  email: string;
  asunto: keyof typeof ASUNTOS;
  mensaje: string;
}

// Conservador: sin espacios ni caracteres que rompan cabeceras de correo
const EMAIL_RE = /^[^\s<>(),;:"[\]\\@]+@[^\s<>(),;:"[\]\\@]+\.[^\s<>(),;:"[\]\\@.]{2,}$/;

export function parseContact(body: unknown): Contact | null {
  if (typeof body !== "object" || body === null) return null;

  const b = body as Record<string, unknown>;
  const fields = ["nombre", "email", "asunto", "mensaje"] as const;

  if (!fields.every((f) => typeof b[f] === "string")) return null;

  const nombre = (b.nombre as string).trim();
  const email = (b.email as string).trim();
  const asunto = (b.asunto as string).trim();
  const mensaje = (b.mensaje as string).trim();

  if (nombre === "" || nombre.length > LIMITS.nombre || /[\r\n]/.test(nombre)) return null;
  if (email === "" || email.length > LIMITS.email || !EMAIL_RE.test(email)) return null;
  if (mensaje === "" || mensaje.length > LIMITS.mensaje) return null;
  if (!Object.hasOwn(ASUNTOS, asunto)) return null;

  return { nombre, email, asunto: asunto as keyof typeof ASUNTOS, mensaje };
}

const WINDOW_MS = 10 * 60 * 1000;
const MAX_HITS = 5;
const hits = new Map<string, number[]>();

// shortcut: el límite vive en la memoria de cada instancia, pasar a una regla de Vercel Firewall si llega spam
export function overLimit(ip: string, now = Date.now()): boolean {
  const cutoff = now - WINDOW_MS;

  for (const [key, stamps] of hits) {
    const live = stamps.filter((t) => t > cutoff);

    if (live.length === 0) {
      hits.delete(key);
    } else {
      hits.set(key, live);
    }
  }

  const mine = hits.get(ip) ?? [];

  if (mine.length >= MAX_HITS) return true;

  mine.push(now);
  hits.set(ip, mine);

  return false;
}

import { NextResponse } from "next/server";
import nodemailer, { type Transporter } from "nodemailer";

import { ASUNTOS, overLimit, parseContact } from "@/lib/contact";

const createTransporter = (): Transporter =>
  nodemailer.createTransport({
    service: "gmail",
    auth: {
      type: "OAuth2",
      user: process.env.EMAIL_USER,
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      refreshToken: process.env.GOOGLE_REFRESH_TOKEN,
    },
  });

export async function POST(request: Request): Promise<NextResponse> {
  try {
    const body: unknown = await request.json().catch(() => null);
    const contact = parseContact(body);

    if (contact === null) {
      return NextResponse.json({ error: "Revisa los datos del formulario." }, { status: 400 });
    }

    const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "desconocida";

    if (overLimit(ip)) {
      return NextResponse.json(
        { error: "Has enviado varios mensajes seguidos. Inténtalo de nuevo en unos minutos." },
        { status: 429 },
      );
    }

    const { nombre, email, asunto, mensaje } = contact;

    await createTransporter().sendMail({
      from: `"Formulario de Contacto" <${process.env.EMAIL_USER}>`,
      to: process.env.EMAIL_USER, // Tu dirección de correo
      replyTo: { name: nombre, address: email },
      subject: `Web: ${nombre} - Asunto:${asunto}`,
      text: `Nombre: ${nombre}\nEmail: ${email}\nAsunto: ${ASUNTOS[asunto]}\n\nMensaje:\n${mensaje}`,
    });

    return NextResponse.json({ message: "Correo enviado con éxito" }, { status: 200 });
  } catch (error) {
    console.error("Error al enviar el correo:", error);

    return NextResponse.json({ error: "Error al enviar el correo" }, { status: 500 });
  }
}

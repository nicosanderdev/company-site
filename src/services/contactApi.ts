import { CONTACT_HONEYPOT } from "../data/contact"

export type ContactSubmission = {
  identificador: string
  nombre: string
  email: string
  servicioId: string
  mensaje: string
  [CONTACT_HONEYPOT]?: string
}

export async function submitContact(payload: ContactSubmission): Promise<void> {
  const response = await fetch("/api/contact", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error("No se pudo enviar el mensaje.")
  }
}

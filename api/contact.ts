import { CONTACT_HONEYPOT, CONTACT_LIMITS } from "../src/data/contact"
import { services } from "../src/data/services"

const ORIGEN = "sitio_compania"
const WEBHOOK_TIMEOUT_MS = 10_000
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const UUID_PATTERN =
  /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

type ContactPayload = {
  identificador: string
  nombre: string
  email: string
  servicioId: string
  mensaje: string
}

function json(status: number, body: unknown): Response {
  return Response.json(body, { status })
}

function readText(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null
  const trimmed = value.trim()
  if (!trimmed || trimmed.length > max) return null
  return trimmed
}

function parsePayload(body: unknown): ContactPayload | "honeypot" | null {
  if (!body || typeof body !== "object") return null
  const row = body as Record<string, unknown>

  if (typeof row[CONTACT_HONEYPOT] === "string" && row[CONTACT_HONEYPOT].trim() !== "") {
    return "honeypot"
  }

  const identificador = typeof row.identificador === "string" ? row.identificador.trim() : ""
  const nombre = readText(row.nombre, CONTACT_LIMITS.nombre)
  const email = readText(row.email, CONTACT_LIMITS.email)?.toLowerCase() ?? null
  const servicioId = typeof row.servicioId === "string" ? row.servicioId.trim() : ""
  const mensaje = readText(row.mensaje, CONTACT_LIMITS.mensaje)

  if (!UUID_PATTERN.test(identificador) || !nombre || !email || !mensaje) return null
  if (!EMAIL_PATTERN.test(email)) return null
  if (!services.some((service) => service.id === servicioId)) return null

  return { identificador, nombre, email, servicioId, mensaje }
}

export async function POST(request: Request): Promise<Response> {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return json(400, { error: "No se pudo enviar el mensaje." })
  }

  const parsed = parsePayload(body)
  if (parsed === "honeypot") return json(200, { ok: true })
  if (!parsed) return json(400, { error: "No se pudo enviar el mensaje." })

  const webhookUrl = process.env.ACTIVEPIECES_WEBHOOK_URL?.trim()
  if (!webhookUrl) {
    console.error("ACTIVEPIECES_WEBHOOK_URL is not set")
    return json(500, { error: "No se pudo enviar el mensaje." })
  }

  const service = services.find((item) => item.id === parsed.servicioId)
  if (!service) return json(400, { error: "No se pudo enviar el mensaje." })

  const headers: Record<string, string> = {
    "Content-Type": "application/json",
  }
  const secret = process.env.ACTIVEPIECES_WEBHOOK_SECRET?.trim()
  if (secret) headers["x-webhook-secret"] = secret

  try {
    const response = await fetch(webhookUrl, {
      method: "POST",
      headers,
      body: JSON.stringify({
        identificador: parsed.identificador,
        nombre: parsed.nombre,
        email: parsed.email,
        servicio: service.name,
        servicioId: service.id,
        mensaje: parsed.mensaje,
        origen: ORIGEN,
        fecha: new Date().toISOString(),
      }),
      signal: AbortSignal.timeout(WEBHOOK_TIMEOUT_MS),
    })

    if (!response.ok) {
      console.error("Activepieces webhook failed", response.status)
      return json(502, { error: "No se pudo enviar el mensaje." })
    }
  } catch (error) {
    console.error("Activepieces webhook error", error)
    return json(502, { error: "No se pudo enviar el mensaje." })
  }

  return json(200, { ok: true })
}

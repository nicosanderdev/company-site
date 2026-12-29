import { useEffect, useRef, useState, type FormEvent } from "react"
import { useSearchParams } from "react-router"
import { primaryActionClass } from "../components/ui/buttonStyles"
import { CONTACT_HONEYPOT, CONTACT_LIMITS } from "../data/contact"
import { serviceFromParam, services } from "../data/services"
import { submitContact } from "../services/contactApi"

const fieldClass =
  "mt-2 w-full border border-line bg-white px-3 py-3 text-base text-ink outline-none focus:border-accent"

type SubmitStatus = "idle" | "submitting" | "success" | "error"

export function ContactPage() {
  const [params] = useSearchParams()
  const servicioParam = params.get("servicio")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [serviceId, setServiceId] = useState(() => serviceFromParam(servicioParam)?.id ?? "")
  const [honeypot, setHoneypot] = useState("")
  const [status, setStatus] = useState<SubmitStatus>("idle")
  const identifierRef = useRef<string | null>(null)
  const lastPayloadRef = useRef("")

  useEffect(() => {
    const match = serviceFromParam(servicioParam)
    setServiceId(match?.id ?? "")
  }, [servicioParam])

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (status === "submitting") return

    const payloadKey = JSON.stringify({ name, email, serviceId, message })
    if (!identifierRef.current || lastPayloadRef.current !== payloadKey) {
      identifierRef.current = crypto.randomUUID()
      lastPayloadRef.current = payloadKey
    }

    setStatus("submitting")
    try {
      await submitContact({
        identificador: identifierRef.current,
        nombre: name,
        email,
        servicioId: serviceId,
        mensaje: message,
        [CONTACT_HONEYPOT]: honeypot,
      })
      setStatus("success")
      setName("")
      setEmail("")
      setMessage("")
      setHoneypot("")
      identifierRef.current = null
      lastPayloadRef.current = ""
    } catch {
      setStatus("error")
    }
  }

  const isSubmitting = status === "submitting"

  return (
    <section className="px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-xl">
        <h1 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">
          Contacto
        </h1>
        <p className="mt-6 text-xl leading-relaxed text-ink/80">
          Escribinos para sacar dudas. Contanos qué servicio estás mirando y qué necesitás resolver.
        </p>

        <form onSubmit={handleSubmit} className="mt-12 space-y-6">
          <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
            <label htmlFor={CONTACT_HONEYPOT}>Sitio web</label>
            <input
              id={CONTACT_HONEYPOT}
              name={CONTACT_HONEYPOT}
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={honeypot}
              onChange={(event) => setHoneypot(event.target.value)}
            />
          </div>
          <div>
            <label htmlFor="name" className="text-sm font-medium">
              Nombre
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              maxLength={CONTACT_LIMITS.nombre}
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={fieldClass}
              disabled={isSubmitting}
            />
          </div>
          <div>
            <label htmlFor="email" className="text-sm font-medium">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              maxLength={CONTACT_LIMITS.email}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={fieldClass}
              disabled={isSubmitting}
            />
          </div>
          <div>
            <label htmlFor="service" className="text-sm font-medium">
              Servicio
            </label>
            <select
              id="service"
              name="service"
              required
              value={serviceId}
              onChange={(event) => setServiceId(event.target.value)}
              className={fieldClass}
              disabled={isSubmitting}
            >
              <option value="">Elegí un servicio</option>
              {services.map((service) => (
                <option key={service.id} value={service.id}>
                  {service.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="message" className="text-sm font-medium">
              Mensaje
            </label>
            <textarea
              id="message"
              name="message"
              required
              rows={6}
              maxLength={CONTACT_LIMITS.mensaje}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className={fieldClass}
              disabled={isSubmitting}
            />
          </div>

          {status === "success" && (
            <p role="status" className="border border-line bg-white px-4 py-3 text-base leading-relaxed">
              Recibimos tu mensaje. Te vamos a contactar pronto.
            </p>
          )}

          {status === "error" && (
            <p role="alert" className="border border-line bg-white px-4 py-3 text-base leading-relaxed">
              No pudimos enviar el mensaje. Probá de nuevo.
            </p>
          )}

          <button type="submit" className={primaryActionClass} disabled={isSubmitting}>
            {isSubmitting ? "Enviando..." : "Enviar"}
          </button>
        </form>
      </div>
    </section>
  )
}

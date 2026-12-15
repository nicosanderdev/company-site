import { useEffect, useState, type FormEvent } from "react"
import { useSearchParams } from "react-router"
import { primaryActionClass } from "../components/ui/buttonStyles"
import { serviceFromParam, services } from "../data/services"

const fieldClass =
  "mt-2 w-full border border-line bg-white px-3 py-3 text-base text-ink outline-none focus:border-accent"

export function ContactPage() {
  const [params] = useSearchParams()
  const servicioParam = params.get("servicio")
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [message, setMessage] = useState("")
  const [serviceId, setServiceId] = useState(() => serviceFromParam(servicioParam)?.id ?? "")
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    const match = serviceFromParam(servicioParam)
    setServiceId(match?.id ?? "")
  }, [servicioParam])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setSubmitted(true)
  }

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
              value={name}
              onChange={(event) => setName(event.target.value)}
              className={fieldClass}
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
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className={fieldClass}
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
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className={fieldClass}
            />
          </div>

          {submitted && (
            <p role="status" className="border border-line bg-white px-4 py-3 text-base leading-relaxed">
              Tus datos quedaron en esta pantalla. El mensaje todavía no se envía.
            </p>
          )}

          <button type="submit" className={primaryActionClass}>
            Enviar
          </button>
        </form>
      </div>
    </section>
  )
}

import { useEffect, useState } from "react"
import { Link, useLocation } from "react-router"
import { primaryActionClass, secondaryActionClass } from "../components/ui/buttonStyles"
import { services } from "../data/services"
import { technologies, type Technology } from "../data/technologies"

function TechnologyList({ technologies: items, hidden = false }: { technologies: Technology[]; hidden?: boolean }) {
  return (
    <ul className={hidden ? "tech-marquee-set tech-marquee-clone" : "tech-marquee-set"} aria-hidden={hidden || undefined}>
      {items.map((technology) => (
        <li key={technology.icon.slug} className="flex items-center gap-3 whitespace-nowrap text-ink transition-colors hover:text-accent">
          <svg viewBox="0 0 24 24" className="size-7 shrink-0" aria-hidden="true">
            <path fill="currentColor" d={technology.icon.path} />
          </svg>
          <span className="font-display text-lg font-semibold">{technology.name}</span>
        </li>
      ))}
    </ul>
  )
}

export function Homepage() {
  const { hash } = useLocation()
  const [activeId, setActiveId] = useState(services[0].id)
  const active = services.find((service) => service.id === activeId) ?? services[0]

  useEffect(() => {
    if (hash !== "#servicios") return
    document.getElementById("servicios")?.scrollIntoView()
  }, [hash])

  return (
    <>
      <section className="px-5 pt-20 pb-16 sm:px-8 sm:pt-28 sm:pb-24">
        <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <h1 className="max-w-4xl font-display text-5xl font-bold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl">
              Software a medida para PyMEs
            </h1>
            <p className="mt-6 max-w-2xl text-xl leading-relaxed text-ink/80 sm:text-2xl">
              Diseñamos y construimos herramientas para vender, organizar y automatizar el trabajo.
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link to="/contacto" className={primaryActionClass}>
                Escribinos
              </Link>
              <Link to="/#servicios" className={secondaryActionClass}>
                Ver servicios
              </Link>
            </div>
          </div>
          <img
            src="/portatil-descarga.png"
            alt="Computadora portátil dibujada a línea"
            className="w-full max-w-sm justify-self-center lg:col-span-5 lg:max-w-none"
          />
        </div>
      </section>

      <section id="servicios" className="scroll-mt-28 px-5 pb-8 sm:px-8">
        <div className="mx-auto grid max-w-6xl gap-10 border-t border-line pt-16 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="flex flex-col" role="group" aria-label="Servicios">
              {services.map((service) => {
                const selected = service.id === active.id
                return (
                  <button
                    key={service.id}
                    type="button"
                    aria-pressed={selected}
                    aria-controls="service-detail"
                    onClick={() => setActiveId(service.id)}
                    className={`w-full cursor-pointer border-l-2 py-3 pl-4 text-left font-display text-3xl font-semibold leading-tight md:text-4xl ${
                      selected
                        ? "border-accent text-accent"
                        : "border-transparent text-ink hover:opacity-60"
                    }`}
                  >
                    {service.name}
                  </button>
                )
              })}
            </div>
          </div>
          <div id="service-detail" aria-live="polite" className="lg:col-span-7 lg:pt-3">
            <div key={active.id} className="service-in">
              <h2 className="font-display text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
                {active.result}
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/80 sm:text-xl">
                {active.build}
              </p>
              <Link
                to={`/contacto?servicio=${active.id}`}
                className={`${primaryActionClass} mt-10`}
              >
                Consultar por {active.name}
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="tecnologias-heading" className="px-5 pt-16 sm:px-8">
        <div className="mx-auto max-w-6xl border-t border-line pt-16">
          <h2 id="tecnologias-heading" className="font-display text-2xl font-semibold tracking-tight sm:text-3xl">
            Tecnologías con las que trabajamos
          </h2>
          <div className="tech-marquee mt-8">
            <div className="tech-marquee-track">
              <TechnologyList technologies={technologies} />
              <TechnologyList technologies={technologies} hidden />
            </div>
          </div>
        </div>
      </section>

      <section className="px-5 pt-16 pb-24 sm:px-8 sm:pt-20 sm:pb-32">
        <div className="mx-auto max-w-6xl border-t border-line pt-16">
          <p className="max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight sm:text-5xl">
            ¿No sabés por dónde empezar? Escribinos y lo vemos con una duda concreta.
          </p>
          <Link to="/contacto" className={`${primaryActionClass} mt-10`}>
            Escribinos
          </Link>
        </div>
      </section>
    </>
  )
}

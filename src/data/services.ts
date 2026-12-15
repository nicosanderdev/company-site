export type Service = {
  id: string
  name: string
  result: string
  build: string
}

export const services: Service[] = [
  {
    id: "landings",
    name: "Landings",
    result: "Una página que presenta la oferta y convierte visitas en consultas.",
    build: "Un sitio de una pantalla para que un cliente entienda el servicio y escriba.",
  },
  {
    id: "paneles",
    name: "Paneles",
    result: "Los números del negocio en una sola vista, sin armar el reporte a mano.",
    build: "Un panel con los datos que la empresa mira cada día.",
  },
  {
    id: "calendarios",
    name: "Gestión de calendarios",
    result: "Turnos y reservas ordenados, sin coordinar por mensajes.",
    build: "Una agenda para que los clientes reserven y el equipo vea el día.",
  },
  {
    id: "automatizaciones",
    name: "Automatizaciones y bots",
    result: "Las tareas repetidas y las consultas de siempre dejan de caer en el equipo.",
    build: "Flujos automáticos y un bot con IA para las preguntas frecuentes, que deriva lo que tiene que ver una persona.",
  },
]

export function serviceFromParam(value: string | null): Service | undefined {
  if (!value) return undefined
  return services.find((service) => service.id === value)
}

import { Link } from "react-router"

export default function MainFooter() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:px-8 md:flex-row md:items-center md:justify-between">
        <Link to="/" className="font-display text-lg font-semibold tracking-tight">
          Software para PyMEs
        </Link>
        <nav aria-label="Pie de página">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
            <li>
              <Link to="/" className="hover:text-accent">Inicio</Link>
            </li>
            <li>
              <Link to="/#servicios" className="hover:text-accent">Servicios</Link>
            </li>
            <li>
              <Link to="/contacto" className="hover:text-accent">Contacto</Link>
            </li>
          </ul>
        </nav>
        <p className="text-sm text-ink/70">© 2026 Software para PyMEs</p>
      </div>
    </footer>
  )
}

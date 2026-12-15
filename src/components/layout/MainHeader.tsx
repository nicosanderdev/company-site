import { useEffect, useState } from "react"
import { Link, NavLink, useLocation } from "react-router"

const navLinkClass = ({ isActive }: { isActive: boolean }) =>
  isActive ? "text-accent" : "text-ink hover:text-accent"

export default function MainHeader() {
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname, location.hash])

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-bone">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 px-5 sm:px-8">
        <Link to="/" className="py-4 font-display text-lg font-semibold leading-tight tracking-tight">
          Software para PyMEs
        </Link>
        <button
          type="button"
          className="cursor-pointer py-4 text-sm font-medium md:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Cerrar" : "Menú"}
        </button>
        <nav
          id="site-nav"
          className={`${open ? "block" : "hidden"} w-full border-t border-line py-4 md:block md:w-auto md:border-0 md:py-4`}
        >
          <ul className="flex flex-col gap-4 text-base font-medium md:flex-row md:items-center md:gap-8">
            <li>
              <NavLink to="/" end className={navLinkClass}>
                Inicio
              </NavLink>
            </li>
            <li>
              <Link to="/#servicios" className="text-ink hover:text-accent">
                Servicios
              </Link>
            </li>
            <li>
              <NavLink to="/contacto" className={navLinkClass}>
                Contacto
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  )
}

import { NavLink } from 'react-router'
import Logo from '../assets/logoUnivaq.png'
import { BellIcon } from '@heroicons/react/24/outline'

function TopBar({ sections }) {
  const links = sections.map(({ label, Icon, location }) => (
    <NavLink
      key={location}
      to={location}
      // end={location === '/'} it can be used to avoid problems with the other routes
      className={({ isActive }) =>
        `m-0 inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-full px-3 text-sm font-semibold whitespace-nowrap transition-colors duration-200 hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300 sm:flex-none sm:px-4 ${
          isActive
            ? 'bg-amber-300 text-neutral-950 hover:bg-amber-200'
            : 'text-neutral-300'
        }`
      }
    >
      {label}
      <Icon className="hidden h-4 w-4 sm:block" aria-hidden="true" />
    </NavLink>
  ))

  return (
    <header className="w-full bg-neutral-950 text-white shadow-lg">
      <div className="mx-auto flex min-h-20 max-w-screen-2xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-10 md:flex-nowrap md:gap-8">
        <div className="flex shrink-0 items-center gap-3">
          <span className="h-14 w-12 overflow-hidden">
            <img
              className="h-14 w-auto max-w-none object-cover object-left"
              src={Logo}
              alt="Spotted L'Aquila"
            />
          </span>
          <span className="flex flex-col text-sm leading-tight">
            <strong>UNIVAQ</strong>
            <span>Spotted</span>
          </span>
        </div>

        <nav className="order-1 flex w-full items-center justify-between gap-2 md:order-0 md:w-auto md:flex-1 md:justify-center">
          {links}
        </nav>

        <div className="flex shrink-0 items-center gap-3 sm:gap-5">
          <NavLink
            to="/profile"
            className="rounded-full p-1.5 transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-amber-300"
          >
            <div className="flex items-center gap-2 text-base">
              <span
                className="grid h-10 w-10 place-items-center rounded-full bg-stone-700 text-sm font-semibold"
                aria-hidden="true"
              >
                F
              </span>
              <span className="hidden sm:inline">Fiona</span>
            </div>
          </NavLink>
          <span className="relative grid h-10 w-10 place-items-center" aria-hidden="true">
            <BellIcon className="h-5 w-5" />
            <span className="absolute right-1 top-1.5 h-2 w-2 rounded-full bg-red-500" />
          </span>
        </div>
      </div>
    </header>
  )
}

export default TopBar

// TO DO: edit the profile, it's hardcoded

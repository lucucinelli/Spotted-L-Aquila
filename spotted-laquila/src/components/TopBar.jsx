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
        `m-0 inline-flex min-h-9 flex-1 items-center justify-center gap-1 rounded-full px-2 text-xs font-medium whitespace-nowrap sm:flex-none sm:px-3 ${
          isActive ? 'bg-amber-300 text-neutral-950' : ''
        }`
      }
    >
      {label}
      <Icon className="hidden h-4 w-4 sm:block" aria-hidden="true" />
    </NavLink>
  ))

  return (
    <header className="w-full bg-neutral-950 text-white">
      <div className="mx-auto flex min-h-16 max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-2 sm:flex-nowrap sm:gap-6 sm:px-6">
        <div className="flex shrink-0 items-center gap-2">
          <span className="h-9 w-8 overflow-hidden">
            <img
              className="h-9 w-auto max-w-none object-cover object-left"
              src={Logo}
              alt="Spotted L'Aquila"
            />
          </span>
          <span className="flex flex-col text-xs leading-tight">
            <strong>UNIVAQ</strong>
            <span>Spotted</span>
          </span>
        </div>

        <nav className="order-1 flex w-full items-center justify-between gap-1 sm:order-0 sm:w-auto">
          {links}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <NavLink to={'/profile'} >
            <div className="flex items-center gap-2 text-sm">
              <span
                className="grid h-8 w-8 place-items-center rounded-full bg-stone-700 text-xs font-semibold" aria-hidden="true" >  F </span>
              <span className="hidden sm:inline">Fiona</span> 
           </div>
          </NavLink>
          <span className="relative grid h-8 w-6 place-items-center" aria-hidden="true">
            <BellIcon className="h-4 w-4" />
            <span className="absolute right-0.5 top-1 h-1.5 w-1.5 rounded-full bg-red-500" />
          </span>
        </div>
      </div>
    </header>
  )
}

export default TopBar

// TO DO: edit the profile, it's hardcoded

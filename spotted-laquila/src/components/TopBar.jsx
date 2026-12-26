import Logo from '../assets/logo.png'
import {
  BellIcon,
  HomeIcon,
  MapIcon,
  PencilSquareIcon,
} from '@heroicons/react/24/outline'

const navigation = [
  { label: 'Home', Icon: HomeIcon, active: true },
  { label: 'New post', Icon: PencilSquareIcon },
  { label: 'Lost and Found', Icon: MapIcon },
]

function TopBar() {
  return (
    <header className="w-full bg-[#080808] text-left text-white">
      <div className="mx-auto flex min-h-16 max-w-[1160px] items-center justify-between gap-6 px-6 max-[540px]:flex-wrap max-[540px]:gap-2 max-[540px]:px-3">
        <div className="flex shrink-0 items-center gap-2">
          <span className="h-9 w-8 overflow-hidden">
            <img
              className="h-9 w-auto max-w-none object-cover object-left"
              src={Logo}
              alt=""
            />
          </span>
          <span className="flex flex-col text-xs leading-tight">
            <strong className="font-bold">UNIVAQ</strong>
            <span>Spotted</span>
          </span>
        </div>

        <nav className="flex items-center gap-1 max-[540px]:order-1 max-[540px]:w-full max-[540px]:justify-between">
          {navigation.map(({ label, Icon, active }) => (
            <p
              className={`m-0 inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 text-[13px] font-medium whitespace-nowrap max-[540px]:flex-1 max-[540px]:justify-center max-[540px]:text-[11px] ${
                active ? 'bg-[#ffd52e] text-[#17130a]' : ''
              }`}
              key={label}
            >
              {label}
              <Icon className="h-4 w-4" aria-hidden="true" />
            </p>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <div className="flex items-center gap-2 text-[13px]">
            <span
              className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#72594f] text-xs font-semibold"
              aria-hidden="true"
            >
              F
            </span>
            <span className="max-[540px]:hidden">Fiona</span>
          </div>
          <span className="relative grid h-[30px] w-6 place-items-center" aria-hidden="true">
            <BellIcon className="h-4 w-4" />
            <span className="absolute right-px top-[3px] h-1.5 w-1.5 rounded-full bg-red-500" />
          </span>
        </div>
      </div>
    </header>
  )
}

export default TopBar

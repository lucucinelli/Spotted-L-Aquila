import Logo from '../assets/logo.png'
import { BellIcon, HomeIcon, MapIcon, PencilSquareIcon,} from '@heroicons/react/24/outline'

const navigation = [
  { label: 'Home', Icon: HomeIcon, active: true },
  { label: 'New post', Icon: PencilSquareIcon },
  { label: 'Lost and Found', Icon: MapIcon },
]

function NavLink({ children, active = false }) {
  return (
    <span
      className={`inline-flex min-h-[34px] items-center gap-1.5 rounded-full px-3 text-[13px] font-medium whitespace-nowrap transition-colors duration-150 max-[700px]:gap-[5px] max-[700px]:px-2 max-[700px]:text-xs max-[540px]:flex-1 max-[540px]:justify-center max-[540px]:px-1.5 max-[540px]:text-[11px] ${
        active ? 'bg-[#ffd52e] text-[#17130a]' : 'text-inherit'
      }`}
    >
      {children}
    </span>
  )
}

function TopBar() {
  return (
    <header className="min-h-16 w-full bg-[#080808] text-left text-[#f8f7f4]">
      <div className="mx-auto flex min-h-16 w-full max-w-[1160px] items-center justify-between gap-6 px-6 max-[700px]:gap-2 max-[700px]:px-3 max-[540px]:flex-wrap max-[540px]:justify-between max-[540px]:gap-x-2 max-[540px]:gap-y-2 max-[540px]:py-2">
        <div className="inline-flex shrink-0 items-center gap-2 text-inherit">
          <span className="relative block h-[38px] w-[31px] shrink-0 overflow-hidden [clip-path:polygon(50%_0,100%_15%,92%_68%,50%_100%,8%_68%,0_15%)]">
            <img
              className="absolute left-0 top-0 h-[38px] w-[66px] max-w-none object-cover object-left"
              src={Logo}
              alt=""
            />
          </span>
          <span className="flex flex-col text-xs leading-[1.1]">
            <strong className="text-xs font-bold">UNIVAQ</strong>
            <span>Spotted</span>
          </span>
        </div>

        <nav
          className="flex items-center justify-center gap-1 max-[540px]:order-1 max-[540px]:w-full max-[540px]:justify-between"
          aria-label="Main navigation"
        >
          {navigation.map(({ label, Icon, active }) => {
            return (
              <NavLink active={active} key={label}>
                {label}
                <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
              </NavLink>
            )
          })}
        </nav>

        <div className="flex shrink-0 items-center gap-4 max-[700px]:gap-2">
          <div className="inline-flex items-center gap-2 text-[13px] text-inherit">
            <span
              className="grid h-[30px] w-[30px] place-items-center rounded-full border border-[#77726d] bg-[linear-gradient(145deg,#d4b59e,#55413c_58%,#292529)] text-xs font-semibold text-[#fff8ee]"
              aria-hidden="true"
            >
              F
            </span>
            <span className="max-[540px]:hidden">Fiona</span>
          </div>
          <span className="relative grid h-[30px] w-6 shrink-0 place-items-center" aria-hidden="true">
            <BellIcon className="h-4 w-4" />
            <span className="absolute right-px top-[3px] h-1.5 w-1.5 rounded-full border border-[#080808] bg-[#f05252]" />
          </span>
            </div>
      </div>
    </header>
  )
}

export default TopBar

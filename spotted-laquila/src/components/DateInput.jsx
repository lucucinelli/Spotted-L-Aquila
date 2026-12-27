import { CalendarDaysIcon } from '@heroicons/react/24/outline'

function DateInput({ label, value, onChange }) {
    const handleOnChange = (event) => {
        onChange(event.target.value);
    }   
    return (
        <>
        <label className="flex flex-col gap-1.5">
            <span className="text-xs font-semibold text-slate-700">
            {label}
            </span>
            <span className="flex min-h-11 items-center gap-2 rounded-2xl border border-white/80 bg-white/45 px-3 shadow-inner backdrop-blur-2xl transition focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-200/70">
            <CalendarDaysIcon className="h-4 w-4 shrink-0 text-slate-500"  aria-hidden="true"/>
            <input
                type="date"
                value={value}
                onChange={handleOnChange}
                className="min-w-0 flex-1 bg-transparent text-sm text-slate-700 outline-none"
                aria-label={label}
            />
            </span>
        </label>
        </>)
}

export default DateInput
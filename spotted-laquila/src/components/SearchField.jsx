import { MagnifyingGlassIcon } from '@heroicons/react/24/outline'

function SearchField({ value, onChange }) {
    const handleOnChange = (event) => {
        onChange(event.target.value);
    }
    return (
        <>
        <span className="flex min-h-11 items-center gap-2 rounded-2xl border border-white/80 bg-white/45 px-3 shadow-inner backdrop-blur-2xl transition focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-200/70">
            <MagnifyingGlassIcon className="h-4 w-4 shrink-0 text-slate-500"
                aria-hidden="true"
            />
            <input
                type="search"
                value={value}
                onChange={handleOnChange}
                placeholder="Titolo, descrizione o autore"
                className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
            />
        </span>
        </>
    )
}

export default SearchField
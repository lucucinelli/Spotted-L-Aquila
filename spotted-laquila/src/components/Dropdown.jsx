// ---------- version 4
// closing on a click outside: a listener on the whole document, added once (useEffect with []),
// removed by the cleanup. useRef gives us the <div> of THIS dropdown: a click is "outside"
// when that div does not contain the element that was clicked
import { useEffect, useRef, useState } from "react";
import { ChevronDownIcon } from "@heroicons/react/24/outline";

function Dropdown({ options, value, onChange }) {
  const [isOpen, setIsOpen] = useState(false);
  const divEl = useRef(null);

  useEffect(() => {
    const handler = (event) => {
      if (!divEl.current) return; // the dropdown is no longer on the screen
      if (!divEl.current.contains(event.target)) setIsOpen(false);
    };

    // true = capture phase: our handler runs before React's onClick handlers,
    // while the element that was clicked is surely still in the page
    document.addEventListener("click", handler, true);

    // the cleanup must remove exactly what the setup added: same type, same function, same `true`
    return () => document.removeEventListener("click", handler, true);
  }, []);

  const handleClick = () => {
    setIsOpen((current) => !current);
  };

  const handleOptionClick = (option) => {
    setIsOpen(false);
    onChange(option);
  };

  return (
    <div ref={divEl} className="relative w-48">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-label={value?.label || "Ordina i post"}
        onClick={handleClick}
        className="flex min-h-11 w-full items-center justify-between gap-2 rounded-2xl border border-white/80 bg-white/45 px-3 text-sm font-semibold text-slate-700 shadow-inner backdrop-blur-2xl transition hover:bg-white/65 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-400"
      >
        <span className="truncate">{value?.label || "Ordina per"}</span>
        <ChevronDownIcon
          className={`h-4 w-4 shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`}
          aria-hidden="true"
        />
      </button>
      {isOpen && (
        <div className="absolute left-0 top-full z-50 mt-2 max-h-60 w-full overflow-y-auto rounded-2xl border border-white/80 bg-white/85 p-2 text-sm text-slate-700 shadow-xl backdrop-blur-2xl">
          {options.map((option) => (
            <button
              type="button"
              className="block w-full rounded-xl px-3 py-2 text-left transition hover:bg-indigo-100/70 focus-visible:bg-indigo-500/70 focus-visible:outline-none"
              onClick={() => handleOptionClick(option)}
              key={option.value}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default Dropdown;


import { useState } from "react";
import { CheckCircleIcon, MapPinIcon } from "@heroicons/react/24/outline";

function Slider({ filterLostFound }) {
    const [lostOrFound, setLostOrFound] = useState("lost");

    const handleFilterChange = (type) => {
        setLostOrFound(type);
        filterLostFound(type);
    };
    
    const filters = [
        { type: "lost", label: "Lost", Icon: MapPinIcon },
        { type: "found", label: "Found", Icon: CheckCircleIcon },
    ];

    return (
        <div
            role="group"
            aria-label="Filtra gli oggetti smarriti o ritrovati"
            className="grid w-full grid-cols-2 gap-2 rounded-2xl border border-white/80 bg-white/55 p-2 shadow-lg ring-1 ring-white/30 backdrop-blur-2xl"
        >
            {filters.map(({ type, label, Icon }) => (
                <button
                    key={type}
                    type="button"
                    aria-pressed={lostOrFound === type}
                    onClick={() => handleFilterChange(type)}
                    className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border px-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-slate-500 ${
                        lostOrFound === type
                            ? type === "lost"
                                ? "border-rose-400/80 bg-rose-500 text-white shadow-md shadow-rose-900/15"
                                : "border-blue-500/80 bg-blue-600 text-white shadow-md shadow-blue-900/15"
                            : "border-transparent bg-white/30 text-slate-700 hover:bg-white/75 hover:text-slate-950"
                    }`}
                >
                    <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    {label}
                </button>
            ))}
        </div>
    );
}

export default Slider;
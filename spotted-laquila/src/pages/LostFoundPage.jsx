import Map from "../components/Map"
import { fecthLostAndFoundObjects } from "../api/api";
import { useEffect, useState } from "react";
import Slider from "../components/Slider";

function LostFoundPage(){
    const [lostAndFoundObjects, setLostAndFoundObjects] = useState([]);
    const [lostOrFound, setLostOrFound] = useState([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const data = await fecthLostAndFoundObjects();
                setLostAndFoundObjects(data);
                setLostOrFound(data.filter(obj => obj.type === "lost"));
            } catch (error) {
                console.error("Error fetching lost and found objects:", error);
            }
        };
        fetchData();
    }, []);

    const filterLostFound = (type) => {
        setLostOrFound(lostAndFoundObjects.filter(obj => obj.type === type));
    };

    return(
    <main className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden bg-linear-to-r from-indigo-200 via-violet-50 to-sky-200 text-left">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full bg-sky-400/45 blur-3xl" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-24 h-96 w-96 rounded-full bg-violet-400/40 blur-3xl" />
        <div className="relative mx-auto flex w-full flex-col gap-4 px-4 py-8 sm:px-6 sm:py-10 md:flex-row md:items-stretch lg:px-8">
            <aside className="flex flex-col items-center gap-4 rounded-3xl border border-white/80 bg-white/35 p-5 shadow-[0_12px_40px_rgba(30,41,59,0.07)] backdrop-blur-2xl md:w-56 md:shrink-0">
                <h2 className="m-0 text-base font-bold text-slate-950">Filtra per stato</h2>
                <Slider filterLostFound={filterLostFound} />
            </aside>
            <div className="min-w-0 flex-1 overflow-hidden rounded-3xl shadow-[0_12px_40px_rgba(30,41,59,0.07)]">
                <Map markers={lostOrFound} />
            </div>
        </div>
    </main>)
}
export default LostFoundPage



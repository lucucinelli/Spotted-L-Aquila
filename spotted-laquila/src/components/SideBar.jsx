import {
    BookmarkIcon,
    HeartIcon,
    ShareIcon,
} from '@heroicons/react/24/outline';

function SideBar({ numberOfLikes = 0 }) {
    return (
        <aside
            aria-label="Azioni del post"
            className="order-2 flex h-fit w-full shrink-0 self-start flex-row overflow-hidden rounded-2xl border border-white/80 bg-white/85 shadow-sm backdrop-blur md:order-none md:col-start-1 md:row-start-1 md:w-14 md:flex-col"
        >
            <div
                aria-label={`${numberOfLikes} mi piace`}
                className="flex h-12 flex-1 flex-row items-center justify-center gap-2 text-slate-800 md:h-20 md:flex-none md:flex-col md:gap-1"
            >
                <HeartIcon className="h-5 w-5" aria-hidden="true" />
                <span className="text-xs font-semibold leading-none">{numberOfLikes}</span>
            </div>
            <div
                aria-label="Salva post"
                className="flex h-12 flex-1 items-center justify-center border-l border-slate-200 text-slate-800 md:h-14 md:flex-none md:border-l-0 md:border-t"
            >
                <BookmarkIcon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div
                aria-label="Condividi post"
                className="flex h-12 flex-1 items-center justify-center border-l border-slate-200 text-slate-800 md:h-14 md:flex-none md:border-l-0 md:border-t"
            >
                <ShareIcon className="h-5 w-5" aria-hidden="true" />
            </div>
        </aside>
    );
}

export default SideBar;
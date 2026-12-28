import {
    BookmarkIcon,
    HeartIcon,
    ShareIcon,
} from '@heroicons/react/24/outline';

function SideBar({ numberOfLikes = 0 }) {
    return (
        <aside
            aria-label="Azioni del post"
            className="order-2 flex h-fit w-full shrink-0 self-start flex-row overflow-hidden rounded-2xl border border-orange-100/80 bg-white/80 shadow-sm backdrop-blur-xl sm:order-1 sm:w-16 sm:flex-col"
        >
            <div
                aria-label={`${numberOfLikes} mi piace`}
                className="flex h-14 flex-1 flex-row items-center justify-center gap-2 bg-gradient-to-b from-orange-100 to-orange-50 text-slate-800 sm:h-24 sm:flex-none sm:flex-col sm:gap-1"
            >
                <HeartIcon className="h-7 w-7" aria-hidden="true" />
                <span className="text-sm font-semibold leading-none">{numberOfLikes}</span>
            </div>
            <div
                aria-label="Salva post"
                className="flex h-14 flex-1 items-center justify-center border-l border-slate-200/70 text-slate-800 sm:h-16 sm:flex-none sm:border-l-0 sm:border-t"
            >
                <BookmarkIcon className="h-7 w-7" aria-hidden="true" />
            </div>
            <div
                aria-label="Condividi post"
                className="flex h-14 flex-1 items-center justify-center border-l border-slate-200/70 text-slate-800 sm:h-16 sm:flex-none sm:border-l-0 sm:border-t"
            >
                <ShareIcon className="h-7 w-7" aria-hidden="true" />
            </div>
        </aside>
    );
}

export default SideBar;
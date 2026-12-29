import {
    BookmarkIcon,
    HeartIcon,
    ShareIcon,
} from '@heroicons/react/24/outline';

function SideBar({ numberOfLikes = 0 }) {
    return (
        <aside
            aria-label="Azioni del post"
            className="flex h-fit w-full flex-row overflow-hidden rounded-2xl border border-slate-200 bg-white/90 shadow-sm backdrop-blur lg:h-44 lg:w-12 lg:flex-col"
        >
            <div
                aria-label={`${numberOfLikes} mi piace`}
                className="flex h-12 flex-1 flex-row items-center justify-center gap-2 bg-orange-50 text-slate-800 lg:h-16 lg:flex-none lg:flex-col lg:gap-1"
            >
                <HeartIcon className="h-5 w-5" aria-hidden="true" />
                <span className="text-sm font-semibold leading-none">{numberOfLikes}</span>
            </div>
            <div
                aria-label="Salva post"
                className="flex h-12 flex-1 items-center justify-center border-l border-slate-200 text-slate-800 lg:h-12 lg:flex-none lg:border-l-0 lg:border-t"
            >
                <BookmarkIcon className="h-5 w-5" aria-hidden="true" />
            </div>
            <div
                aria-label="Condividi post"
                className="flex h-12 flex-1 items-center justify-center border-l border-slate-200 text-slate-800 lg:h-12 lg:flex-none lg:border-l-0 lg:border-t"
            >
                <ShareIcon className="h-7 w-7" aria-hidden="true" />
            </div>
        </aside>
    );
}

export default SideBar;
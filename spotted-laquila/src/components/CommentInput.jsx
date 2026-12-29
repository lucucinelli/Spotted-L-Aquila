import { ArrowRightIcon } from "@heroicons/react/24/outline";

function CommentInput({ theme }) {
    return (
        <div className={`flex items-center gap-2 rounded-xl border p-1 ${theme.input}`}>
            <input
                type="text"
                aria-label="Scrivi un commento"
                placeholder="Scrivi un commento..."
                className="min-w-0 flex-1 bg-transparent px-2 py-2 text-sm text-slate-800 outline-none placeholder:text-slate-500"
            />
            <button
                type="button"
                className={`inline-flex shrink-0 items-center gap-1 rounded-lg px-3 py-2 text-sm font-medium ${theme.action}`}
            >
                Invia
                <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
            </button>
        </div>
    );
}

export default CommentInput;
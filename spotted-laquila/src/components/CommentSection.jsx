import { useState, useEffect } from "react";
import { fetchCommentsByPostId } from "../api/api";
import CommentList from "./CommentList";

function CommentSection({ postId }) {
    const [comments, setComments] = useState([])
    const [error, setError] = useState('')
    const [isLoading, setIsLoading] = useState(true)

    useEffect(() => {
        const initialLoading = async () => {
            setIsLoading(true);
            try {
                const fetchedComments = await fetchCommentsByPostId(postId);
                setComments(() => fetchedComments)
            } catch (error){
                console.error('Errore nel caricamento dei commenti:', error)
                setError('Impossibile caricare i commenti. Controlla che json-server sia attivo.')
            } finally {
                setIsLoading(false)
            }
        }
        initialLoading()
    }, [postId])

    return (
        <section className="order-3 min-w-0 rounded-2xl border border-white/80 bg-white/85 p-4 text-left shadow-lg backdrop-blur md:order-none md:col-start-3 md:row-start-1">
            <h2 className="mb-3 text-base font-semibold text-slate-900">
                Commenti ({comments.length})
            </h2>
            <div className="max-h-80 space-y-3 overflow-y-auto">
                {isLoading && <p className="text-sm text-slate-600">Caricamento in corso...</p>}
                {error && <p className="text-sm text-rose-700" role="alert">{error}</p>}
                {!isLoading && !error && comments.length === 0 && (
                    <p className="text-sm text-slate-600">Nessun commento disponibile.</p>
                )}
                {!isLoading && !error && comments.length > 0 && <CommentList comments={comments} />}
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-xl border border-amber-300 bg-amber-50 px-3 py-2">
                <input
                    type="text"
                    aria-label="Scrivi un commento"
                    placeholder="Scrivi un commento..."
                    className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-500"
                />
                <button type="button" className="shrink-0 text-sm font-medium text-slate-700">
                    Invia
                </button>
            </div>
        </section>
    );
}

export default CommentSection;
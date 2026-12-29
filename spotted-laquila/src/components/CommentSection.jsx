import { useState, useEffect } from "react";
import { fetchCommentsByPostId } from "../api/api";
import CommentList from "./CommentList";
import CommentInput from "./CommentInput";

function CommentSection({ postId, theme }) {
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
        <section className={`flex min-w-0 flex-col rounded-2xl border bg-white/55 p-4 shadow-lg backdrop-blur-2xl lg:min-h-[35rem] ${theme.panel}`}>
            <h2 className={`text-base font-semibold ${theme.accent}`}>
                Commenti ({comments.length})
            </h2>
            <div className="mt-3 min-h-0 overflow-y-auto pr-1 lg:flex-1">
                {isLoading && <p className="text-sm text-slate-500">Caricamento in corso...</p>}
                {error && <p className="text-sm text-rose-600" role="alert">{error}</p>}
                {!isLoading && !error && comments.length === 0 && (
                    <p className="text-sm text-slate-500">Nessun commento disponibile.</p>
                )}
                {!isLoading && !error && comments.length > 0 && (
                    <CommentList comments={comments} />
                )}
            </div>
            <div className="mt-4 border-t border-slate-200 pt-3">
                <CommentInput theme={theme} />
            </div>
        </section>
    );
}

export default CommentSection;
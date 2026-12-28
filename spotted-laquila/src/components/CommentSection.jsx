import { useState } from "react";


function CommentSection({ postId }) {
    // Per ora lo lascio cosi ma bisogna definire lo stato con context/redux
    const [comments, setComments] = useState([])

    useEffect(() => {
        const initialLoading = async () => {
            setIsLoading(true);
            try {
                const fetchedPost = await fetchCommentsByPostId(id);
                setPost(() => fetchedPost)
            } catch (error){
                console.error('Errore nel caricamento dei post:', error)
                setError('Impossibile caricare i post. Controlla che json-server sia attivo.')
            } finally {
                setIsLoading(false)
            }
        }
        initialLoading()
    }, [id])

    return (
        <div className="bg-white/55 p-4 rounded-2xl border border-white/70 shadow-sm backdrop-blur-xl">
            <h3 className="font-semibold text-slate-900 mb-2">Commenti</h3>
            <div className="space-y-2">
                // comment list
                // input field for new comment
            </div>
        </div>
    );
}

export default CommentSection;
import { useEffect, useState } from "react";
import { fetchPostById } from "../api/api";
import { Link, useParams } from "react-router";
import Button from "../components/Button";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import PostDetail from "../components/PostDetail";
import SideBar from "../components/SideBar";

function PostPage() {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const numberOfLikes = 0;

    useEffect(() => {
        const initialLoading = async () => {
            setIsLoading(true);
            try {
                const fetchedPost = await fetchPostById(id);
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
        <main className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden bg-slate-100/70 px-4 py-5 sm:px-6 sm:py-7">
            <div className="flex items-center justify-between mx-auto max-w-4xl">
                <Link to="/" className="inline-flex w-fit">
                    <Button outline nav className="text-sm font-semibold">
                        <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" /> Back
                    </Button>
                </Link>
            </div>

            <section className="mx-auto mt-6 max-w-4xl">
            {error ? (
                <p className="rounded-2xl border border-rose-200/80 bg-white/65 p-4 text-sm text-rose-700 shadow-sm backdrop-blur-xl" role="alert">
                {error}
                </p>
            ) : isLoading ? (
                <div className="rounded-2xl border border-white/70 bg-white/50 p-6 text-sm text-slate-600 shadow-sm backdrop-blur-xl">
                Caricamento del post…
                </div>
            ) : (<div className="flex flex-col gap-4 sm:flex-row sm:items-start">
                    <SideBar numberOfLikes={numberOfLikes || 0} />
                        <div className="order-1 min-w-0 flex-1 sm:order-2">
                            <PostDetail post={post} />
                        </div>
                </div>)}
            </section>
        </main>
    )
}

export default PostPage
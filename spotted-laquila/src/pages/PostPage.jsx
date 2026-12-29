import { useEffect, useLayoutEffect, useState } from "react";
import { fetchPostById } from "../api/api";
import { Link, useParams } from "react-router";
import Button from "../components/Button";
import {
    ArrowLeftIcon,
} from "@heroicons/react/24/outline";
import PostDetail from "../components/postDetail";
import SideBar from "../components/SideBar";
import CommentSection from "../components/CommentSection";

const POST_THEMES = {
    academic: {
        hero: "from-amber-100/70 via-orange-200/70 to-violet-200/70",
        accent: "text-blue-800",
        badge: "border-amber-200/70",
        card: "border-amber-100 ring-1 ring-amber-100/60",
        panel: "border-amber-100",
        subtle: "bg-amber-50/70",
        input: "border-amber-200 bg-amber-50/80",
        action: "text-amber-900 hover:bg-amber-100",
    },
    community: {
        hero: "from-pink-100/70 via-rose-200/70 to-violet-200/70",
        accent: "text-pink-700",
        badge: "border-pink-200/70",
        card: "border-pink-100 ring-1 ring-pink-100/60",
        panel: "border-pink-100",
        subtle: "bg-pink-50/70",
        input: "border-pink-200 bg-pink-50/80",
        action: "text-pink-900 hover:bg-pink-100",
    },
};

function PostPage() {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const numberOfLikes = 0;

    const academic = post?.category?.toLowerCase().includes("academic");
    const theme = academic ? POST_THEMES.academic : POST_THEMES.community;

    useLayoutEffect(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "auto" });
    }, [id]);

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
        <main className="relative isolate min-h-screen overflow-hidden bg-linear-to-br from-amber-100 via-orange-100 to-violet-200 text-left text-slate-900">
            <div className="relative mx-auto max-w-[92rem] px-4 py-6 pb-10 sm:px-6 lg:px-8">
                <div className="flex items-center gap-3">
                    <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800">
                        <Button outline nav size="sm" className="border-0 bg-transparent px-0 shadow-none">
                            <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" /> Back
                        </Button>
                    </Link>
                    {post && (
                        <span className="truncate text-sm text-slate-700">
                            Dettaglio post — {post.title}
                        </span>
                    )}
                </div>

                {error ? (
                    <p className="mt-8 rounded-2xl border border-rose-200 bg-white/80 p-4 text-sm text-rose-700" role="alert">
                        {error}
                    </p>
                ) : isLoading ? (
                    <div className="mt-8 rounded-2xl border border-white/80 bg-white/70 p-6 text-sm text-slate-600">
                        Caricamento del post…
                    </div>
                ) : (
                    <section className="mt-5 grid items-stretch gap-4 lg:grid-cols-[3rem_minmax(0,1.7fr)_minmax(18rem,0.8fr)] xl:gap-5">
                        <SideBar numberOfLikes={numberOfLikes} />
                        <PostDetail post={post} theme={theme} />
                        <CommentSection postId={post.id} theme={theme} />
                    </section>
                )}
            </div>
        </main>
    )
}

export default PostPage
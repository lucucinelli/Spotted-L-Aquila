import { useEffect, useState } from "react";
import { fetchPostById } from "../api/api";
import { Link, useParams } from "react-router";
import Button from "../components/Button";
import {
    AcademicCapIcon,
    ArrowLeftIcon,
    CalendarDaysIcon,
    MapPinIcon,
    UserCircleIcon,
    UserGroupIcon,
} from "@heroicons/react/24/outline";
import PostDetail from "../components/PostDetail";
import SideBar from "../components/SideBar";
import CommentSection from "../components/CommentSection";
import { getPostDate } from "../utils/postUtils";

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
    const CategoryIcon = academic ? AcademicCapIcon : UserGroupIcon;
    const theme = academic ? POST_THEMES.academic : POST_THEMES.community;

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
        <main className="relative isolate min-h-screen overflow-hidden bg-linear-to-r from-indigo-200 via-violet-50 to-sky-200 text-left text-slate-900">
            <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full bg-sky-400/45 blur-3xl" />
            <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-24 h-96 w-96 rounded-full bg-violet-400/40 blur-3xl" />
            <div
                aria-hidden="true"
                className={`absolute inset-x-0 top-0 h-64 bg-gradient-to-r ${theme.hero}`}
            />
            <div className="relative mx-auto max-w-7xl px-4 py-5 sm:px-6 lg:px-8">
                <Link to="/" className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800">
                    <Button outline nav size="sm" className="border-0 bg-transparent px-0 shadow-none">
                        <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" /> Back
                    </Button>
                </Link>

                {error ? (
                    <p className="mt-8 rounded-2xl border border-rose-200 bg-white/80 p-4 text-sm text-rose-700" role="alert">
                        {error}
                    </p>
                ) : isLoading ? (
                    <div className="mt-8 rounded-2xl border border-white/80 bg-white/70 p-6 text-sm text-slate-600">
                        Caricamento del post…
                    </div>
                ) : (
                    <>
                        <header className="mt-7">
                            <span className={`inline-flex items-center gap-2 text-sm font-semibold ${theme.accent}`}>
                                <CategoryIcon className="h-5 w-5" aria-hidden="true" />
                                {post.category}
                            </span>
                            <h1 className="mt-1 text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl">
                                {post.title}
                            </h1>
                            <div className="mt-4 flex flex-wrap gap-2">
                                <span className={`inline-flex items-center gap-1.5 rounded-full border bg-white/70 px-3 py-1 text-xs font-medium text-slate-700 ${theme.badge}`}>
                                    <CalendarDaysIcon className="h-3.5 w-3.5" aria-hidden="true" />
                                    {getPostDate(post)}
                                </span>
                                <span className={`inline-flex items-center gap-1.5 rounded-full border bg-white/70 px-3 py-1 text-xs font-medium text-slate-700 ${theme.badge}`}>
                                    <MapPinIcon className="h-3.5 w-3.5" aria-hidden="true" />
                                    {post.location || "L'Aquila"}
                                </span>
                                <span className={`inline-flex items-center gap-1.5 rounded-full border bg-white/70 px-3 py-1 text-xs font-medium text-slate-700 ${theme.badge}`}>
                                    <UserCircleIcon className="h-3.5 w-3.5" aria-hidden="true" />
                                    {post.author}
                                </span>
                            </div>
                        </header>

                        <section className="mt-6 grid gap-4 lg:grid-cols-[3rem_minmax(0,1.6fr)_minmax(18rem,1fr)]">
                            <SideBar numberOfLikes={numberOfLikes} />
                            <PostDetail post={post} theme={theme} />
                            <CommentSection postId={post.id} theme={theme} />
                        </section>
                    </>
                )}
            </div>
        </main>
    )
}

export default PostPage
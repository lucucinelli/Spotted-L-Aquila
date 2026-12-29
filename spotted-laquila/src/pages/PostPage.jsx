import { useEffect, useState } from "react";
import { fetchPostById, fetchPosts } from "../api/api";
import { Link, useParams } from "react-router";
import Button from "../components/Button";
import { ArrowLeftIcon } from "@heroicons/react/24/outline";
import PostDetail from "../components/PostDetail";
import SideBar from "../components/SideBar";
import CommentSection from "../components/CommentSection";
import PostList from "../components/PostList";

function PostPage() {
    const { id } = useParams();
    const [post, setPost] = useState(null);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState('');
    const [relatedPosts, setRelatedPosts] = useState([]);
    const [relatedError, setRelatedError] = useState('');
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

    useEffect(() => {
        if (!post) return;

        let isCurrent = true;
        const loadRelatedPosts = async () => {
            setRelatedPosts([]);
            setRelatedError('');
            try {
                const posts = await fetchPosts();
                if (isCurrent) {
                    setRelatedPosts(
                        posts
                            .filter((item) =>
                                String(item.id) !== String(post.id) &&
                                item.category?.toLowerCase() === post.category?.toLowerCase()
                            )
                            .slice(0, 4)
                    );
                }
            } catch (error) {
                console.error('Errore nel caricamento dei post correlati:', error);
                if (isCurrent) {
                    setRelatedError('Impossibile caricare i post correlati.');
                }
            }
        };
        loadRelatedPosts();

        return () => {
            isCurrent = false;
        };
    }, [post]);

    return (
        <main className="relative isolate min-h-[calc(100svh-5rem)] bg-transparent px-4 py-5 sm:px-6 sm:py-7">
            <div className="mx-auto flex w-full max-w-screen-2xl items-center justify-between">
                <Link to="/" className="inline-flex w-fit">
                    <Button outline nav className="text-sm font-semibold">
                        <ArrowLeftIcon className="h-4 w-4" aria-hidden="true" /> Back
                    </Button>
                </Link>
            </div>

            <section className="mx-auto mt-6 w-full max-w-screen-2xl">
            {error ? (
                <p className="rounded-2xl border border-rose-200/80 bg-white/65 p-4 text-sm text-rose-700 shadow-sm backdrop-blur-xl" role="alert">
                {error}
                </p>
            ) : isLoading ? (
                <div className="rounded-2xl border border-white/70 bg-white/50 p-6 text-sm text-slate-600 shadow-sm backdrop-blur-xl">
                Caricamento del post…
                </div>
            ) : (<div className="grid grid-cols-1 items-start gap-4 md:grid-cols-[3.5rem_minmax(0,1.7fr)_minmax(17rem,1fr)]">
                    <SideBar numberOfLikes={numberOfLikes} />
                    <PostDetail post={post} />
                    <CommentSection postId={post.id} />
                </div>)}
                {!isLoading && !error && relatedError && (
                    <p className="mt-6 text-sm text-rose-700" role="alert">{relatedError}</p>
                )}
                {!isLoading && !error && relatedPosts.length > 0 && (
                    <section className="mt-10 border-t border-slate-200 pt-8">
                        <PostList
                            posts={relatedPosts}
                            sectionLabel="Altri post della categoria"
                            sectionTitle="Post correlati"
                        />
                    </section>
                )}
            </section>
        </main>
    )
}

export default PostPage
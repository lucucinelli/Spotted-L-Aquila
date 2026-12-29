import { BanknotesIcon, TagIcon } from "@heroicons/react/24/outline";
import { getPostPrice } from "../utils/postUtils";

function PostDetail({ post, theme }) {
    const academic = post.category?.toLowerCase().includes("academic");
    const listingType = post.listing_type;
    const price = getPostPrice(post);
    const image = post.imageUrl || `https://picsum.photos/seed/${post.id}/900/520`;

    return (
        <article className={`min-w-0 rounded-2xl border bg-white/75 p-3 shadow-md backdrop-blur ${theme.card}`}>
            <img
                src={image}
                alt={post.title}
                className="aspect-video w-full rounded-xl object-cover"
            />
            <p className="px-1 py-4 text-sm leading-6 text-slate-700 sm:text-base">
                {post.content}
            </p>
            {!academic && (listingType || price !== null) && (
                <div className={`grid gap-3 border-t px-1 pt-4 sm:grid-cols-2 ${theme.panel}`}>
                    {listingType && (
                        <div className={`flex items-center gap-3 rounded-xl px-3 py-2 ${theme.subtle}`}>
                            <TagIcon className={`h-5 w-5 shrink-0 ${theme.accent}`} aria-hidden="true" />
                            <div>
                                <p className="text-xs font-medium text-slate-500">Tipo di annuncio</p>
                                <p className="text-sm font-semibold text-slate-800">{listingType}</p>
                            </div>
                        </div>
                    )}
                    {price !== null && (
                        <div className={`flex items-center gap-3 rounded-xl px-3 py-2 ${theme.subtle}`}>
                            <BanknotesIcon className={`h-5 w-5 shrink-0 ${theme.accent}`} aria-hidden="true" />
                            <div>
                                <p className="text-xs font-medium text-slate-500">Prezzo</p>
                                <p className="text-sm font-semibold text-slate-800">{price}</p>
                            </div>
                        </div>
                    )}
                </div>
            )}
        </article>
    );
}

export default PostDetail;

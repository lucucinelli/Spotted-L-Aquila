import {
    AcademicCapIcon,
    BanknotesIcon,
    CalendarDaysIcon,
    MapPinIcon,
    PaperClipIcon,
    TagIcon,
    UserGroupIcon,
} from "@heroicons/react/24/outline";
import { getDate } from "../utils/formatUtils";
import { getPostPrice } from "../utils/postUtils";
import Attachment from "./Attachment";

function PostDetail({ post, theme }) {
    const academic = post.category?.toLowerCase().includes("academic");
    const CategoryIcon = academic ? AcademicCapIcon : UserGroupIcon;
    const listingType = post.listing_type;
    const price = getPostPrice(post);
    const attachments = Array.isArray(post.attachments) ? post.attachments : [];
    const image = post.imageUrl || `https://picsum.photos/seed/${post.id}/900/520`;
    const author = post.author || "Utente";
    const authorImage = post.authorImageUrl || `https://picsum.photos/seed/${encodeURIComponent(author)}/80/80`;

    return (
        <article className={`min-w-0 overflow-hidden rounded-2xl border bg-white/55 shadow-lg backdrop-blur-2xl lg:min-h-[35rem] ${theme.card}`}>
            <header className="p-5 sm:p-6">
                <div className="flex items-start justify-between gap-3">
                    <span className={`inline-flex items-center gap-2 text-sm font-semibold ${theme.accent}`}>
                        <CategoryIcon className="h-5 w-5" aria-hidden="true" />
                        {post.category}
                    </span>
                    <span className="inline-flex shrink-0 items-center gap-2 text-sm font-medium text-slate-700">
                        <img
                            src={authorImage}
                            alt=""
                            className="h-8 w-8 rounded-full object-cover"
                        />
                        {author}
                    </span>
                </div>
                <h1 className="mt-2 text-2xl font-bold leading-tight tracking-tight text-slate-950 sm:text-3xl">
                    {post.title}
                </h1>
                <div className="mt-3 flex flex-wrap gap-2">
                    <span className={`inline-flex items-center gap-1.5 rounded-full border bg-white/70 px-3 py-1 text-xs font-medium text-slate-700 ${theme.badge}`}>
                        <CalendarDaysIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        {getDate(post.date)}
                    </span>
                    <span className={`inline-flex items-center gap-1.5 rounded-full border bg-white/70 px-3 py-1 text-xs font-medium text-slate-700 ${theme.badge}`}>
                        <MapPinIcon className="h-3.5 w-3.5" aria-hidden="true" />
                        {post.location || "L'Aquila"}
                    </span>
                </div>
            </header>
            <img
                src={image}
                alt={post.title}
                className="h-56 w-full object-cover sm:h-64 lg:h-60"
            />
            <div className="p-5 sm:p-6">
                <p className="text-sm leading-6 text-slate-700 sm:text-base">
                    {post.content}
                </p>
                <section className={`mt-4 rounded-xl border bg-white/35 p-3 backdrop-blur-xl ${theme.panel}`}>
                    <div className="flex items-center gap-2">
                        <PaperClipIcon className={`h-4 w-4 ${theme.accent}`} aria-hidden="true" />
                        <h2 className={`text-sm font-semibold ${theme.accent}`}>Allegati</h2>
                    </div>
                    {attachments.length > 0 ? (
                        <ul className="mt-2 space-y-2">
                            {attachments.map((attachment) => {
                                return (
                                    <Attachment key = {attachment.id} attachment={attachment} theme={theme}/>
                                );
                            })}
                        </ul>
                    ) : (
                        <p className="mt-2 text-xs text-slate-500">Nessun allegato disponibile.</p>
                    )}
                </section>
                {!academic && (listingType || price !== null) && (
                    <div className={`mt-4 grid gap-3 border-t pt-4 sm:grid-cols-2 ${theme.panel}`}>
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
            </div>
        </article>
    );
}

export default PostDetail;

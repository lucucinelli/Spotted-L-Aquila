import classNames from "classnames";
import {
  AcademicCapIcon,
  BanknotesIcon,
  CalendarDaysIcon,
  MapPinIcon,
  TagIcon,
  UserCircleIcon,
  UserGroupIcon,
} from "@heroicons/react/24/outline";
import { getPostDate } from "../utils/postUtils";

function PostDetail({ post }) {
  const academic = post.category?.toLowerCase().includes("academic");
  const CategoryIcon = academic ? AcademicCapIcon : UserGroupIcon;
  const categoryLabel = post.category;
  const title = post.title;
  const description = post.content;
  const author = post.author;
  const location = post.location || "L'Aquila";
  const image = post.imageUrl || `https://picsum.photos/seed/${post.id}/900/520`;
  const listingType = post.listing_type
    ?.replaceAll("_", " ")
    .replace(/\b\w/g, (letter) => letter.toUpperCase());
  const numericPrice =
    post.price === "" || post.price == null ? Number.NaN : Number(post.price);
  const price =
    post.price === "" || post.price == null
      ? null
      : Number.isFinite(numericPrice)
        ? numericPrice === 0
          ? "Gratuito"
          : new Intl.NumberFormat("it-IT", {
              style: "currency",
              currency: "EUR",
            }).format(numericPrice)
        : String(post.price).trim() || null;

  const listingCardClass = classNames(
    "flex min-w-0 flex-1 items-center gap-3 rounded-xl border px-4 py-3 shadow-sm",
    {
      "border-blue-100/80 bg-blue-50/70" : academic,
      "border-pink-100/80 bg-pink-50/70" : !academic
    }
  );
  const listingIconClass = classNames(
    "h-5 w-5 shrink-0",
    {
        "text-blue-700" : academic,
        "text-pink-600" : !academic
    }
  );

  const divExClass = classNames(
    "relative isolate mx-auto max-w-4xl overflow-hidden rounded-3xl px-5 py-6 shadow-[0_18px_50px_rgba(30,41,59,0.10)] backdrop-blur-2xl sm:px-8 sm:py-8",
    {
        "bg-gradient-to-br from-amber-200/90 via-orange-100/90 to-slate-300/90" : academic,
        "bg-gradient-to-br from-pink-200/90 via-rose-100/90 to-violet-200/90" : !academic
    }
  );

  const divIntClass = classNames(
        "overflow-hidden rounded-2xl border bg-white/70 p-2.5 shadow-[0_14px_35px_rgba(30,41,59,0.14)] ring-1",
        {
           "border-white/90 ring-blue-100/50" : academic, 
            "border-white/90 ring-pink-100/50" : !academic
        } 
  );

  const categoryClass = classNames(
    "inline-flex items-center gap-2 text-sm font-semibold",
    {
        "text-blue-700" : academic,
        "text-pink-600" : !academic
    }
  );

  const chipClass = classNames(
    "inline-flex h-8 items-center gap-1.5 rounded-full px-3 text-xs font-medium text-slate-700 ring-1 shadow-sm backdrop-blur",
    {
        "bg-white/55 ring-white/70" : academic,
        "bg-white/55 ring-pink-100/70" : !academic
    }
  );

  return (
    <article className={divExClass}>
        <header className="mb-5 text-left">
            <span className={categoryClass}>
            <CategoryIcon className="h-5 w-5" aria-hidden="true" />
            {categoryLabel}
            </span>
            <h1 className="mt-2 text-3xl leading-tight font-bold tracking-tight text-slate-950 sm:text-4xl">
            {title}
            </h1>

            <div className="mt-4 flex flex-wrap gap-2">
                <span className={chipClass}>
                <CalendarDaysIcon className="h-3.5 w-3.5" aria-hidden="true" />
                {getPostDate(post)}
                </span>
                <span className={chipClass}>
                    <MapPinIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    {location}
                </span>
                <span className={chipClass}>
                    <UserCircleIcon className="h-3.5 w-3.5" aria-hidden="true" />
                    {author}
                </span>
            </div>
        </header>

      <div className={divIntClass}>
        <img src={image} alt={title} className="h-64 w-full rounded-xl object-cover sm:h-80"/>
          <p className="px-2 py-4 text-left text-sm leading-6 text-slate-700 sm:text-base sm:leading-7">
            {description}
          </p>
            {!academic && (listingType || price !== null) && (
              <div className="mt-1 grid gap-3 border-t border-slate-200/70 px-2 pt-4 sm:grid-cols-2">
                {listingType && (
                  <div className={listingCardClass}>
                    <TagIcon className={listingIconClass} aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        Tipo di annuncio
                      </p>
                      <p className="mt-0.5 truncate text-sm font-semibold text-slate-800">
                        {listingType}
                      </p>
                    </div>
                  </div>
                )}
                {price !== null && (
                  <div className={listingCardClass}>
                    <BanknotesIcon className={listingIconClass} aria-hidden="true" />
                    <div className="min-w-0">
                      <p className="text-[11px] font-semibold uppercase tracking-wide text-slate-500">
                        Prezzo
                      </p>
                      <p className="mt-0.5 truncate text-sm font-bold text-slate-900">
                        {price}
                      </p>
                    </div>
                  </div>
                )}
              </div>
            )}
      </div>
    </article>
  );
}

export default PostDetail

// category, date, location, title, description, user, image --> Academic Lif
// category, date, location, title, description, user, image, listing_type, price --> Community Life
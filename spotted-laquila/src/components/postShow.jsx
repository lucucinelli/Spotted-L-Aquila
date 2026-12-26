import classNames from 'classnames'
import {
  AcademicCapIcon,
  BookmarkIcon,
  ChatBubbleLeftIcon,
  HeartIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline'
import Button from './Button'

function formatPostDate(value) {
  if (!value) return ''

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value

  return new Intl.DateTimeFormat('it-IT', {
    day: 'numeric',
    month: 'short',
  }).format(date)
}

function PostShow({ post }) {
  const category =
    typeof post.category === 'string'
      ? post.category
      : post.category?.name || 'Community'
  const isAcademic = category.toLowerCase().includes('academic')
  const CategoryIcon = isAcademic ? AcademicCapIcon : UserGroupIcon
  const categoryLabel = isAcademic ? 'Academic Life' : category
  const author =
    typeof post.author === 'string'
      ? post.author
      : post.author?.name || post.authorName || 'Utente'
  const authorAvatar =
    post.author?.avatarUrl || post.authorAvatar || post.avatarUrl
  const image =
    post.imageUrl ||
    post.image ||
    `https://picsum.photos/seed/${post.id || 'spotted'}/240/320`
  const title = post.title || 'Senza titolo'
  const description = post.content || post.description || ''

  const cardClass = classNames(
    'group flex min-h-40 gap-3 rounded-2xl border bg-white/55 p-2.5 text-left shadow-[0_8px_32px_rgba(15,23,42,0.10)] backdrop-blur-2xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/70 hover:shadow-[0_12px_36px_rgba(15,23,42,0.14)]',
    {
      'border-blue-100/80': isAcademic,
      'border-rose-100/80': !isAcademic,
    },
  )
  const categoryClass = classNames(
    'inline-flex min-w-0 items-center gap-1 text-xs font-semibold',
    {
      'text-blue-700': isAcademic,
      'text-rose-600': !isAcademic,
    },
  )
  const imageFrameClass = classNames(
    'relative h-32 w-24 shrink-0 overflow-hidden rounded-xl shadow-inner ring-1 ring-white/70 sm:h-36 sm:w-28',
    {
      'bg-gradient-to-br from-blue-100 to-blue-200': isAcademic,
      'bg-gradient-to-br from-rose-100 to-rose-200': !isAcademic,
    },
  )

  return (
    <article className={cardClass}>
      <div className={imageFrameClass}>
        <img
          src={image}
          alt={title}
          className="absolute inset-0 h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between py-0.5">
        <div>
          <div className="mb-1 flex items-center justify-between gap-2">
            <span className={categoryClass}>
              <CategoryIcon className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span className="truncate">{categoryLabel}</span>
            </span>

            {authorAvatar ? (
              <img
                src={authorAvatar}
                alt={author}
                className="h-6 w-6 shrink-0 rounded-full object-cover ring-2 ring-white/80"
              />
            ) : (
              <span
                className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-white/80 text-[10px] font-semibold text-slate-800 ring-1 ring-slate-200/80 backdrop-blur"
                aria-label={author}
              >
                {author.charAt(0).toUpperCase()}
              </span>
            )}
          </div>

          <h2 className="mb-1 truncate text-[15px] leading-tight font-bold !text-slate-950">
            {title}
          </h2>
          <p className="line-clamp-2 text-xs leading-snug text-slate-700">
            {description}
          </p>
        </div>

        <div className="mt-2 flex items-end justify-between gap-2">
          <div className="min-w-0">
            <p className="mb-1 text-[10px] text-slate-600">
              {formatPostDate(post.date || post.createdAt)}
            </p>
            <span className="inline-flex items-center gap-1 text-[11px] text-slate-700">
              <ChatBubbleLeftIcon className="h-3.5 w-3.5" aria-hidden="true" />
              Comments
            </span>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <Button
              type="button"
              size="sm"
              academic={isAcademic}
              community={!isAcademic}
            >
              Read post
            </Button>
            <div
              className="flex items-center gap-1.5 text-slate-600"
              aria-hidden="true"
            >
              <HeartIcon className="h-3.5 w-3.5 text-rose-400" />
              <BookmarkIcon className="h-3.5 w-3.5" />
            </div>
          </div>
        </div>
      </div>
    </article>
  )
}

export default PostShow

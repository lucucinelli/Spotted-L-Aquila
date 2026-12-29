import classNames from 'classnames'
import { Link } from 'react-router'
import {
  AcademicCapIcon,
  BookmarkIcon,
  ChatBubbleLeftIcon,
  HeartIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline'
import Button from './Button'

//Function to format the date of the post in a more readable way
function formatPostDate(value) {
  if (!value) return ''

  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return value

  // Global Object of JavaScript that allows to format the date in a more readable way, in this case in Italian
  return new Intl.DateTimeFormat('it-IT', {
    day: 'numeric',
    month: 'short',
  }).format(date)
}

function PostShow({ post }) {
  
  // Check if post contains all the required fields and provide default values if not
  
  const academic = post.category.toLowerCase().includes('academic')
  const CategoryIcon = academic ? AcademicCapIcon : UserGroupIcon
  const categoryLabel = post.category || 'Uncategorized'
  const author = post.author || 'Anonymous'
  const authorImage = post.authorImageUrl || `https://picsum.photos/seed/${encodeURIComponent(author)}/80/80`
  const image = post.imageUrl || `https://picsum.photos/seed/${post.id }/240/320`
  const title = post.title || 'Senza titolo'
  const description = post.content || ''

  // Create class names for styling based on the post's category
  const cardClass = classNames(
    'group flex min-h-40 gap-3 rounded-2xl border bg-white/55 p-2.5 text-left shadow-lg backdrop-blur-2xl transition-all duration-200 hover:-translate-y-0.5 hover:bg-white/70 hover:shadow-xl',
    {
      'border-blue-100/80': academic,
      'border-pink-100/80': !academic,
    },
  )
  const categoryClass = classNames(
    'inline-flex min-w-0 items-center gap-1 text-xs font-semibold',
    {
      'text-blue-700': academic,
      'text-pink-500': !academic,
    },
  )
  const imageFrameClass = classNames(
    'relative h-32 w-24 shrink-0 overflow-hidden rounded-xl shadow-inner ring-1 ring-white/70 sm:h-36 sm:w-28',
    {
      'bg-gradient-to-br from-blue-100 to-blue-200': academic,
      'bg-gradient-to-br from-pink-100 to-pink-200': !academic,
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
            <img
              src={authorImage}
              alt={author}
              className="h-6 w-6 shrink-0 rounded-full object-cover ring-1 ring-slate-200/80"
            />
          </div>

          <h2 className="mb-1 truncate text-sm! leading-normal! font-bold text-slate-950!">
            {title}
          </h2>
          <p className="line-clamp-2 text-xs leading-snug text-slate-700">
            {description}
          </p>
        </div>

        <div className="mt-2 flex items-end justify-between gap-2">
          <div className="min-w-0">
            <p className="mb-1 text-xs text-slate-600">
              {formatPostDate(post.date)}
            </p>
            <span className="inline-flex items-center gap-1 text-xs text-slate-700">
              <ChatBubbleLeftIcon className="h-3.5 w-3.5" aria-hidden="true" />
              Comments
            </span>
          </div>

          <div className="flex shrink-0 flex-col items-end gap-1.5">
            <Link
              to={`/post/${post.id}`}
              className=""
              onClick={() => sessionStorage.setItem('homeScrollPosition', String(window.scrollY))}
            >
              <Button type="button" size="sm" academic={academic} community={!academic}> Read post </Button>
            </Link>
            <div  className="flex items-center gap-1.5 text-slate-600"  aria-hidden="true">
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

import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import classNames from 'classnames'
import {
  CalendarDaysIcon,
  AcademicCapIcon,
  ArrowRightIcon,
  MagnifyingGlassIcon,
  SparklesIcon,
  UserGroupIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import PostList from '../components/PostList'

function isAcademicPost(post) {
  const category =
    typeof post.category === 'string'
      ? post.category
      : post.category?.name || ''

  return category.toLowerCase().includes('academic')
}

function getPostDate(post) {
  const value = post.date || post.createdAt
  if (!value) return ''

  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10)
}

function HomePage() {
  const [posts, setPosts] = useState([])
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [activeCategory, setActiveCategory] = useState('all')
  const [searchTerm, setSearchTerm] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')

  useEffect(() => {
    fetch('http://localhost:3001/posts')
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Richiesta fallita: ${response.status}`)
        }
        return response.json()
      })
      .then(setPosts)
      .catch((err) => {
        console.error('Errore nel caricamento dei post:', err)
        setError('Impossibile caricare i post. Controlla che json-server sia attivo.')
      })
      .finally(() => setIsLoading(false))
  }, [])

  const academicCount = posts.filter(isAcademicPost).length
  const communityCount = posts.length - academicCount
  const visiblePosts = posts.filter((post) => {
    const matchesCategory =
      activeCategory === 'all' ||
      (activeCategory === 'academic'
        ? isAcademicPost(post)
        : !isAcademicPost(post))
    const postDate = getPostDate(post)
    const matchesDate =
      (!dateFrom && !dateTo) ||
      (postDate &&
        (!dateFrom || postDate >= dateFrom) &&
        (!dateTo || postDate <= dateTo))
    const normalizedSearch = searchTerm.trim().toLocaleLowerCase('it')
    const searchableText = [
      post.title,
      post.content,
      post.description,
      post.author?.name || post.author,
      typeof post.category === 'string' ? post.category : post.category?.name,
    ]
      .filter(Boolean)
      .join(' ')
      .toLocaleLowerCase('it')
    const matchesSearch =
      !normalizedSearch || searchableText.includes(normalizedSearch)

    return matchesCategory && matchesDate && matchesSearch
  })

  const filters = [
    { id: 'all', label: 'Tutti i post', count: posts.length, Icon: SparklesIcon },
    {
      id: 'academic',
      label: 'Academic Life',
      count: academicCount,
      Icon: AcademicCapIcon,
    },
    {
      id: 'community',
      label: 'Community',
      count: communityCount,
      Icon: UserGroupIcon,
    },
  ]

  return (
    <main className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden bg-gradient-to-br from-indigo-200 via-violet-50 to-sky-200 text-left">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full bg-sky-400/45 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-28 -left-24 h-96 w-96 rounded-full bg-violet-400/40 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        <section className="rounded-3xl border border-white/80 bg-white/35 p-5 text-center shadow-[0_12px_40px_rgba(30,41,59,0.08)] backdrop-blur-2xl sm:p-8">
          <div className="flex flex-col items-center gap-6">
            <div className="max-w-3xl">
              <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/80 bg-white/65 px-3 py-1 text-xs font-semibold text-indigo-700 shadow-sm backdrop-blur">
                <SparklesIcon className="h-4 w-4" aria-hidden="true" />
                Spotted L’Aquila
              </span>
              <h1 className="!m-0 text-3xl font-bold tracking-tight !text-slate-950 sm:text-4xl">
                La vita universitaria, tutta in un posto.
              </h1>
              <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-700 sm:text-base">
                Scopri iniziative, incontri e storie della community. Partecipa
                a quello che succede intorno a te.
              </p>
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {[
              { label: 'Post nella community', value: posts.length },
              { label: 'Academic Life', value: academicCount },
              { label: 'Community', value: communityCount },
            ].map(({ label, value }) => (
              <div
                key={label}
                className="rounded-2xl border border-white/75 bg-white/35 px-4 py-3 text-center shadow-sm backdrop-blur-2xl"
              >
                <p className="text-2xl font-bold text-slate-900">{value}</p>
                <p className="mt-0.5 text-xs font-medium text-slate-600">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </section>

        <section
          aria-labelledby="post-search-title"
          className="mt-6 rounded-3xl border border-white/80 bg-white/35 p-5 shadow-[0_12px_40px_rgba(30,41,59,0.07)] backdrop-blur-2xl sm:p-6"
        >
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="post-search-title"
                className="!m-0 text-xl font-bold !text-slate-950"
              >
                Cerca nella bacheca
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Cerca per parola, categoria o data.
              </p>
            </div>
            <span className="rounded-full border border-white/80 bg-white/55 px-3 py-1 text-xs font-medium text-slate-600">
              {visiblePosts.length} {visiblePosts.length === 1 ? 'risultato' : 'risultati'}
            </span>
          </div>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <label className="flex flex-col gap-1.5 lg:col-span-2">
              <span className="text-xs font-semibold text-slate-700">
                Parole chiave
              </span>
              <span className="flex min-h-11 items-center gap-2 rounded-2xl border border-white/80 bg-white/45 px-3 shadow-inner backdrop-blur-2xl transition focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-200/70">
                <MagnifyingGlassIcon
                  className="h-4 w-4 shrink-0 text-slate-500"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchTerm}
                  onChange={(event) => setSearchTerm(event.target.value)}
                  placeholder="Titolo, descrizione o autore"
                  className="min-w-0 flex-1 bg-transparent text-sm text-slate-900 outline-none placeholder:text-slate-400"
                />
              </span>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-slate-700">
                Data dal
              </span>
              <span className="flex min-h-11 items-center gap-2 rounded-2xl border border-white/80 bg-white/45 px-3 shadow-inner backdrop-blur-2xl transition focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-200/70">
                <CalendarDaysIcon
                  className="h-4 w-4 shrink-0 text-slate-500"
                  aria-hidden="true"
                />
                <input
                  type="date"
                  value={dateFrom}
                  onChange={(event) => setDateFrom(event.target.value)}
                  className="min-w-0 flex-1 bg-transparent text-sm text-slate-700 outline-none"
                  aria-label="Data iniziale"
                />
              </span>
            </label>

            <label className="flex flex-col gap-1.5">
              <span className="text-xs font-semibold text-slate-700">
                Data al
              </span>
              <span className="flex min-h-11 items-center gap-2 rounded-2xl border border-white/80 bg-white/45 px-3 shadow-inner backdrop-blur-2xl transition focus-within:border-indigo-300 focus-within:ring-2 focus-within:ring-indigo-200/70">
                <CalendarDaysIcon
                  className="h-4 w-4 shrink-0 text-slate-500"
                  aria-hidden="true"
                />
                <input
                  type="date"
                  value={dateTo}
                  onChange={(event) => setDateTo(event.target.value)}
                  className="min-w-0 flex-1 bg-transparent text-sm text-slate-700 outline-none"
                  aria-label="Data finale"
                />
              </span>
            </label>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2" aria-label="Filtra per categoria">
              {filters.map(({ id, label, count, Icon }) => {
                const isActive = activeCategory === id

                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveCategory(id)}
                    className={classNames(
                      'inline-flex min-h-9 items-center gap-2 rounded-full border px-3 text-xs font-semibold shadow-sm backdrop-blur-xl transition',
                      {
                        'border-slate-900/10 bg-slate-900/90 text-white shadow-slate-900/10':
                          isActive,
                        'border-white/80 bg-white/40 text-slate-700 hover:bg-white/65':
                          !isActive,
                      },
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {label}
                    <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[10px]">
                      {count}
                    </span>
                  </button>
                )
              })}
            </div>

            <button
              type="button"
              onClick={() => {
                setSearchTerm('')
                setDateFrom('')
                setDateTo('')
                setActiveCategory('all')
              }}
              className="inline-flex min-h-9 items-center gap-1.5 rounded-full px-3 text-xs font-semibold text-slate-600 transition hover:bg-white/60 hover:text-slate-900"
            >
              <XMarkIcon className="h-4 w-4" aria-hidden="true" />
              Azzera filtri
            </button>
          </div>
        </section>

        <section className="mt-8">
          <div className="mb-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-700">
                Il feed della community
              </p>
              <h2 className="!mb-0 mt-1 text-2xl font-bold !text-slate-950 sm:text-3xl">
                Da non perdere
              </h2>
            </div>

            <p className="text-sm font-medium text-slate-600">
              {visiblePosts.length} post disponibili
            </p>
          </div>

          {error ? (
            <p className="rounded-2xl border border-rose-200/80 bg-white/65 p-4 text-sm text-rose-700 shadow-sm backdrop-blur-xl" role="alert">
              {error}
            </p>
          ) : isLoading ? (
            <div className="rounded-2xl border border-white/70 bg-white/50 p-6 text-sm text-slate-600 shadow-sm backdrop-blur-xl">
              Caricamento dei post…
            </div>
          ) : visiblePosts.length > 0 ? (
            <PostList posts={visiblePosts} />
          ) : (
            <div className="rounded-2xl border border-white/70 bg-white/55 p-8 text-center shadow-sm backdrop-blur-xl">
              <p className="font-semibold text-slate-900">
                Nessun post corrisponde alla ricerca o ai filtri.
              </p>
              <Link
                to="/newPost"
                className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:text-indigo-900"
              >
                Crea il primo <ArrowRightIcon className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default HomePage

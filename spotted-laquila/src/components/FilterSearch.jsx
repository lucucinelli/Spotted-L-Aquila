import {
  AcademicCapIcon,
  SparklesIcon,
  UserGroupIcon,
  XMarkIcon,
} from '@heroicons/react/24/outline'
import { useEffect, useMemo, useState } from 'react'
import classNames from 'classnames'
import { getPostDate, isAcademicPost } from '../utils/postUtils'
import SearchField from './SearchField'
import DateInput from './DateInput'

function FilterSearch({ posts, onVisiblePostsChange }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  
  const [activeCategory, setActiveCategory] = useState('all')


  const academicCount = posts.filter(isAcademicPost).length
  const communityCount = posts.length - academicCount
  
  
  const updatedSearchTerm = (value) => {
    setSearchTerm(() => value)
  }

  // Snellire e al piu adattare alla tabelle 
  const visiblePosts = useMemo(
    () =>
      posts.filter((post) => {
        const matchesCategory = activeCategory === 'all' ||  (activeCategory === 'academic' ? isAcademicPost(post) : !isAcademicPost(post))
        const postDate = getPostDate(post)
        const matchesDate = (!dateFrom && !dateTo) || (postDate && (!dateFrom || postDate >= dateFrom) && (!dateTo || postDate <= dateTo))
        const normalizedSearch = searchTerm.trim().toLocaleLowerCase('it')
        const searchableText = [
          post.title,
          post.content,
          post.description,
          post.author,
          post.category   
        ]
          .filter(Boolean)
          .join(' ')
          .toLocaleLowerCase('it')
        const matchesSearch = !normalizedSearch || searchableText.includes(normalizedSearch)

        return matchesCategory && matchesDate && matchesSearch
      }),
    [posts, activeCategory, dateFrom, dateTo, searchTerm],
  )

  useEffect(() => {
    onVisiblePostsChange(visiblePosts)
  }, [visiblePosts, onVisiblePostsChange])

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
              <SearchField value={searchTerm} onChange={updatedSearchTerm} />
            </label>

            <DateInput label="Data dal" value={dateFrom}  onChange={setDateFrom}/>
            <DateInput label="Data al"  value={dateTo}  onChange={setDateTo} />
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
    )
}

export default FilterSearch
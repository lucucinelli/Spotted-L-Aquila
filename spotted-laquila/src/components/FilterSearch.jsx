import { XMarkIcon } from '@heroicons/react/24/outline'
import { useEffect, useMemo, useState } from 'react'
import { sortPosts, isAcademicPost } from '../utils/postUtils'
import { getDate } from '../utils/formatUtils'
import { ALL_CATEGORY, ACADEMIC_CATEGORY, COMMUNITY_CATEGORY } from '../config/postCategories'
import SearchField from './SearchField'
import DateInput from './DateInput'
import CategoryFilter from './CategoryFilter'
import Dropdown from './Dropdown'

function FilterSearch({ posts, onVisiblePostsChange }) {
  const [searchTerm, setSearchTerm] = useState('')
  const [dateFrom, setDateFrom] = useState('')
  const [dateTo, setDateTo] = useState('')
  const [option, setOption] = useState(null)
  const [activeCategory, setActiveCategory] = useState(ALL_CATEGORY.id)
  
  const filters = [{
    ...ALL_CATEGORY,
    count: posts.length,
  }, {
    ...ACADEMIC_CATEGORY,
    count: posts.filter(isAcademicPost).length,
  }, {
    ...COMMUNITY_CATEGORY,
    count: posts.length - posts.filter(isAcademicPost).length,
  }]

  const options = [
    { value: 'piu_recente', label: 'Più recente' , icon: 'arrow-up' },
    { value: 'meno_recente', label: 'Meno recente' , icon: 'arrow-down' },
    { value: 'piu_popolare', label: 'Più popolare' , icon: 'fire' },
    { value: 'meno_popolare', label: 'Meno popolare' , icon: 'snowflake' }
  ]
  
  const updatedSearchTerm = (value) => {
    setSearchTerm(() => value)
  }

  const updatedActiveCategory = (category) => {
    setActiveCategory(() => category)
  }

  // Snellire e al piu adattare alla tabelle 
  const visiblePosts = useMemo(
    () => {
      const filteredPosts = posts.filter((post) => {
        const matchesCategory = activeCategory === ALL_CATEGORY.id ||  (activeCategory === ACADEMIC_CATEGORY.id ? isAcademicPost(post) : !isAcademicPost(post))
        const postDate = getDate(post.date || post.createdAt)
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
      })
      if (option === null) {
        return filteredPosts
      }
      return sortPosts(filteredPosts, option.value)
    },
    [posts, activeCategory, dateFrom, dateTo, searchTerm, option],
  )


  useEffect(() => {
    onVisiblePostsChange(visiblePosts)

  }, [visiblePosts, onVisiblePostsChange])

  const handleOptionChange = (selectedOption) => {
    setOption(selectedOption)
  }

    return (
        <section
          aria-labelledby="post-search-title"
          className="relative z-20 mt-6 rounded-3xl border border-white/80 bg-white/35 p-5 shadow-[0_12px_40px_rgba(30,41,59,0.07)] backdrop-blur-2xl sm:p-6"
        >
          <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
            <div>
              <h2
                id="post-search-title"
                className="m-0! text-xl font-bold text-slate-950!"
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
                  <CategoryFilter
                    key={id}
                    category={id}
                    label={label}
                    isActive={isActive}
                    count={count}
                    Icon={Icon}
                    onClick={updatedActiveCategory}
                  />
                )
              })}
            </div>
             <div className="flex flex-wrap gap-2">
               <Dropdown options={options} value={option} onChange={handleOptionChange} />
             </div>


            <button
              type="button"
              onClick={() => {
                setSearchTerm('')
                setDateFrom('')
                setDateTo('')
                setActiveCategory(ALL_CATEGORY.id)
                setOption(null)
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
import { useEffect, useLayoutEffect, useState } from 'react'
import { Link } from 'react-router'
import { ArrowRightIcon } from '@heroicons/react/24/outline'
import PostList from '../components/PostList'
import Dashboard from '../components/Dashboard'
import FilterSearch from '../components/FilterSearch'
import { isAcademicPost } from '../utils/postUtils'
import { fetchPosts } from '../api/api'
import { restoreHomeScrollPosition } from '../utils/Scrolling'

function HomePage() {
  const [posts, setPosts] = useState([])
  const [visiblePosts, setVisiblePosts] = useState([])
  const [error, setError] = useState('')
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const initialLoading = async () => {
      setIsLoading(true);
      try {
        const fetchedPost = await fetchPosts()
        setPosts(() => fetchedPost) 
      } catch (error){
        console.error('Errore nel caricamento dei post:', error)
        setError('Impossibile caricare i post. Controlla che json-server sia attivo.')
        setPosts(() => [])
      } finally {
        setIsLoading(false)
      }
    }
    initialLoading()
  }, [])

  useLayoutEffect(() => {
    if (isLoading || (posts.length > 0 && visiblePosts.length === 0)) return
    restoreHomeScrollPosition()
  }, [isLoading, posts.length, visiblePosts.length])

  const updatedVisiblePosts = (newVisiblePosts) => {
    setVisiblePosts(() => newVisiblePosts)
  }

  const academicCount = posts.filter(isAcademicPost).length
  const communityCount = posts.length - academicCount

  return (
    <main className="relative isolate min-h-[calc(100svh-5rem)] overflow-hidden bg-linear-to-r from-indigo-200 via-violet-50 to-sky-200 text-left">
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full bg-sky-400/45 blur-3xl" />
      <div  aria-hidden="true"  className="pointer-events-none absolute -bottom-28 -left-24 h-96 w-96 rounded-full bg-violet-400/40 blur-3xl"/>

      <div className="relative mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-10 lg:px-8">
        
        <Dashboard  postsCount={posts.length}  academicCount={academicCount}  communityCount={communityCount}/>
        <FilterSearch  posts={posts}  onVisiblePostsChange={updatedVisiblePosts}/>

        <section className="mt-8">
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
              <Link  to="/newPost" className="mt-3 inline-flex items-center gap-1 text-sm font-semibold text-indigo-700 hover:text-indigo-900">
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

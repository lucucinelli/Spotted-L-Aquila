import { useEffect, useState } from 'react'
import PostList from '../components/PostList'

function HomePage() {
  const [posts, setPosts] = useState([])
  const [error, setError] = useState('')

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
        setError('Impossibile caricare i post.')
      })
  }, [])

  return (
    <main>
      {error && <p role="alert">{error}</p>}
      <PostList posts={posts} />
    </main>
  )
}

export default HomePage
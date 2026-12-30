import { useState } from 'react'
import {Route, Routes} from 'react-router'
import TopBar from './components/TopBar'
import HomePage from './pages/HomePage'
import LostFoundPage from './pages/LostFoundPage'
import ProfilePage from './pages/ProfilePage'
import PostPage from './pages/PostPage'
import NewPostPage from './pages/NewPostPage'
import {
  HomeIcon,
  MapIcon,
  PencilSquareIcon,
} from '@heroicons/react/24/outline'
import './App.css'

const initialProfile = {
  avatarUrl: '',
  fullName: 'Fiona',
  username: 'fiona',
  bio: 'Student at the University of L’Aquila.',
  followers: 0,
  following: 0,
}


function App() {
  const [profile, setProfile] = useState(initialProfile)

  // Keep profile data in App so the profile page and top bar share one source of truth.
  const updateProfile = (changes) => {
    setProfile((currentProfile) => ({ ...currentProfile, ...changes }))
  }

  const navigation = [
    { label: 'Home', Icon: HomeIcon, location: '/' },
    { label: 'New post', Icon: PencilSquareIcon, location: '/newPost' },
    { label: 'Lost and Found', Icon: MapIcon,location: '/lost&found' }
  ]
  return (
    <>
      <TopBar sections={navigation} profile={profile} />
      <Routes>
        <Route path='/' element={ <HomePage/>}/>
        <Route path='/newPost' element={<NewPostPage />} />
        <Route path='/lost&found' element={ <LostFoundPage/>}/>
        <Route
          path='/profile'
          element={<ProfilePage profile={profile} onProfileChange={updateProfile} />}
        />
        <Route path='/post/:id' element={ <PostPage/>}/>
      </Routes>
    </>
  )
}

export default App


{/* <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section> */}
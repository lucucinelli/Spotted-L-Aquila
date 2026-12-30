import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { PencilSquareIcon, XMarkIcon } from '@heroicons/react/24/outline'
import { fetchPosts } from '../api/api'
import Button from '../components/Button'
import ProfileAvatar from '../components/ProfileAvatar'

const MAX_AVATAR_SIZE = 2 * 1024 * 1024

function ProfilePage({ profile, onProfileChange }) {
  const [posts, setPosts] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')
  const [avatarError, setAvatarError] = useState('')
  const [isEditing, setIsEditing] = useState(false)
  const [draftProfile, setDraftProfile] = useState(profile)

  useEffect(() => {
    async function loadPosts() {
      try {
        setPosts(await fetchPosts())
      } catch (loadError) {
        console.error('Error loading profile posts:', loadError)
        setError('Could not load posts. Check that json-server is running.')
      } finally {
        setIsLoading(false)
      }
    }

    loadPosts()
  }, [])

  const fullName = profile.fullName.trim() || 'Your Name'
  const username = profile.username.replace(/^@+/, '') || 'username'
  const matchingPosts = posts.filter(
    (post) =>
      post.author?.trim().toLowerCase() === fullName.toLowerCase(),
  )

  function handleProfileFieldChange(event) {
    setDraftProfile((currentProfile) => ({
      ...currentProfile,
      [event.target.name]: event.target.value,
    }))
  }

  function handleEditToggle() {
    setDraftProfile(profile)
    setAvatarError('')
    setIsEditing((editing) => !editing)
  }

  function handleSaveProfile(event) {
    event.preventDefault()
    onProfileChange(draftProfile)
    setIsEditing(false)
  }

  function handleAvatarChange(event) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    if (!file.type.startsWith('image/')) {
      setAvatarError('Choose an image file.')
      return
    }
    if (file.size > MAX_AVATAR_SIZE) {
      setAvatarError('Choose an image smaller than 2 MB.')
      return
    }

    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result !== 'string') {
        setAvatarError('Could not read that image. Please try another one.')
        return
      }
      setDraftProfile((currentProfile) => ({
        ...currentProfile,
        avatarUrl: reader.result,
      }))
      setAvatarError('')
    }
    reader.onerror = () => {
      console.error('Could not read profile image:', reader.error)
      setAvatarError('Could not read that image. Please try another one.')
    }
    reader.readAsDataURL(file)
  }

  return (
    <main className="min-h-[calc(100svh-5rem)] bg-linear-to-br from-indigo-200 via-violet-50 to-sky-200 px-4 py-8 text-left sm:px-6 sm:py-10">
      <div className="mx-auto max-w-4xl">
        <section className="rounded-3xl border border-white/80 bg-white/55 p-5 shadow-lg backdrop-blur-2xl sm:p-8">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:gap-10">
            <div className="flex shrink-0 flex-col items-center gap-3">
              <ProfileAvatar
                src={isEditing ? draftProfile.avatarUrl : profile.avatarUrl}
                name={fullName}
                className="h-24 w-24 text-2xl sm:h-32 sm:w-32"
              />
              {isEditing && (
                <label className="cursor-pointer text-sm font-semibold text-indigo-700 hover:text-indigo-900">
                  Change photo
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleAvatarChange}
                    className="sr-only"
                  />
                </label>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h1 className="m-0 text-2xl font-bold text-slate-950">
                  @{username}
                </h1>
                <Button
                  type="button"
                  outline
                  primary
                  size="sm"
                  onClick={handleEditToggle}
                  aria-label={isEditing ? 'Cancel profile editing' : 'Edit profile'}
                  title={isEditing ? 'Cancel editing' : 'Edit profile'}
                  className="h-10 w-10 p-0"
                >
                  {isEditing
                    ? <XMarkIcon className="h-5 w-5" aria-hidden="true" />
                    : <PencilSquareIcon className="h-5 w-5" aria-hidden="true" />}
                </Button>
              </div>
              <dl className="mt-5 flex flex-wrap gap-x-8 gap-y-3 text-sm text-slate-700">
                <div>
                  <dt className="inline font-bold text-slate-950">
                    {matchingPosts.length}
                  </dt>
                  <dd className="ml-1 inline">posts</dd>
                </div>
                <div>
                  <dt className="inline font-bold text-slate-950">
                    {profile.followers}
                  </dt>
                  <dd className="ml-1 inline">followers</dd>
                </div>
                <div>
                  <dt className="inline font-bold text-slate-950">
                    {profile.following}
                  </dt>
                  <dd className="ml-1 inline">following</dd>
                </div>
              </dl>
              <p className="mt-4 font-semibold text-slate-900">
                {isEditing ? (draftProfile.fullName.trim() || 'Your Name') : fullName}
              </p>
              <p className="mt-1 whitespace-pre-wrap text-sm text-slate-700">
                {(isEditing ? draftProfile.bio : profile.bio) || 'Add a short description to your profile.'}
              </p>
              {avatarError && (
                <p className="mt-3 text-sm text-rose-700" role="alert">
                  {avatarError}
                </p>
              )}
            </div>
          </div>

          {isEditing && (
            <form
              onSubmit={handleSaveProfile}
              className="mt-8 grid gap-4 border-t border-slate-200/80 pt-6 sm:grid-cols-2"
            >
              <label className="block">
                <span className="text-sm font-semibold text-slate-800">Full name</span>
                <input
                  name="fullName"
                  value={draftProfile.fullName}
                  onChange={handleProfileFieldChange}
                  maxLength={60}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white/80 px-3.5 py-3 text-sm text-slate-900 shadow-sm outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                />
              </label>
              <label className="block">
                <span className="text-sm font-semibold text-slate-800">Username</span>
                <input
                  name="username"
                  value={draftProfile.username}
                  onChange={handleProfileFieldChange}
                  maxLength={30}
                  className="mt-1.5 w-full rounded-xl border border-slate-200 bg-white/80 px-3.5 py-3 text-sm text-slate-900 shadow-sm outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                />
              </label>
              <label className="block sm:col-span-2">
                <span className="text-sm font-semibold text-slate-800">Short description</span>
                <textarea
                  name="bio"
                  value={draftProfile.bio}
                  onChange={handleProfileFieldChange}
                  maxLength={160}
                  rows={2}
                  className="mt-1.5 w-full resize-y rounded-xl border border-slate-200 bg-white/80 px-3.5 py-3 text-sm text-slate-900 shadow-sm outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100"
                />
              </label>
              <p className="text-xs text-slate-500 sm:col-span-2">
                Profile changes appear in the top bar when saved.
              </p>
              <div className="flex justify-end sm:col-span-2">
                <Button type="submit" academic>
                  Save profile
                </Button>
              </div>
            </form>
          )}
        </section>

        <section className="mt-8" aria-labelledby="profile-posts-heading">
          <h2
            id="profile-posts-heading"
            className="border-t border-slate-300/70 pt-5 text-lg font-bold text-slate-900"
          >
            Posts
          </h2>
          {error ? (
            <p className="mt-4 rounded-xl border border-rose-200 bg-white/70 p-4 text-sm text-rose-700" role="alert">
              {error}
            </p>
          ) : isLoading ? (
            <p className="mt-4 text-sm text-slate-600">Loading posts…</p>
          ) : matchingPosts.length > 0 ? (
            <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4">
              {matchingPosts.map((post) => (
                <Link
                  key={post.id}
                  to={`/post/${post.id}`}
                  aria-label={`Read post: ${post.title}`}
                  className="group relative aspect-square overflow-hidden rounded-xl bg-white/60 shadow-sm"
                >
                  <img
                    src={post.imageUrl || `https://picsum.photos/seed/${post.id}/400/400`}
                    alt=""
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                  <span className="absolute inset-x-0 bottom-0 truncate bg-slate-950/65 px-3 py-2 text-xs font-semibold text-white">
                    {post.title}
                  </span>
                </Link>
              ))}
            </div>
          ) : (
            <div className="mt-4 rounded-2xl border border-white/80 bg-white/55 p-6 text-center text-sm text-slate-600">
              No posts yet. Posts with your full name as the author will show here.
            </div>
          )}
        </section>
      </div>
    </main>
  )
}

export default ProfilePage

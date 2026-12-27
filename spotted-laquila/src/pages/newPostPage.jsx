import { useState } from 'react'
import { Link } from 'react-router'
import Button from '../components/Button'

// 1. initial form is just the empty object, with all the fields that the user can fill in.
const initialForm = {
  category: '',
  title: '',
  content: '',
  date: '',
  author: '',
  location: '',
  imageUrl: '',
}

// 2. newPostPage is a function that renders a form for creating a new post. It uses local state to keep track of the values the user is typing in (we will change this to use Redux in the future).
function NewPostPage() {
  // useState keeps the values the user is currently typing into this form, as seen in the BookEdit of the prof.
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  const isLostOrFound = form.category === 'Lost' || form.category === 'Found'

  // all inputs use this handler to update their matching value in the form object.
  function handleChange(event) {
    const { name, value } = event.target
    setForm({ ...form, [name]: value })
    setErrors({ ...errors, [name]: '' })
    setMessage('')
  }

  function handleSubmit(event) {
    event.preventDefault() // prevent the default as always since it would reload the page

    // this checks for form errors before sending the req. to the server
    const formErrors = {}
    if (!form.category) formErrors.category = 'Choose a category.'
    if (!form.title.trim()) formErrors.title = 'Enter a title.'
    if (!form.content.trim()) formErrors.content = 'Enter a description.'
    if (!form.date) formErrors.date = 'Choose a date.'
    if (!form.author.trim()) formErrors.author = 'Enter your name.'
    // if it's lost or found, we have fields for the location 
    if (isLostOrFound && !form.location.trim()) {
      formErrors.location = 'Enter where the item was lost or found.'
    }

    // the image is optional, but if the user adds one, check that it is a web URL
    if (form.imageUrl.trim()) {
      try {
        const imageUrl = new URL(form.imageUrl)
        if (!['http:', 'https:'].includes(imageUrl.protocol)) {
          formErrors.imageUrl = 'Use an image URL that starts with http:// or https://.'
        }
      } catch {
        formErrors.imageUrl = 'Enter a valid image URL.'
      }
    }

    setErrors(formErrors)
    if (Object.keys(formErrors).length > 0) return

    // the field names are the ones used by the existing posts in db.json: Academic Life, Community, Lost, Found. The server will reject any other category.
    const post = {
      category: form.category,
      title: form.title.trim(),
      content: form.content.trim(),
      date: form.date,
      author: form.author.trim(),
      imageUrl: form.imageUrl.trim(),
    }

    // location plus
    if (isLostOrFound) post.location = form.location.trim()

    savePost(post)
  }

  // this req. is kept here for the current json-server prototype.
  // ((!!!!)) AS EXPLAINED IN DOCUMENTATION: the calls for API code NEED to be separated from page components later. move this request to an API module and update Redux when those are added.
  async function savePost(post) {
    setIsSubmitting(true)
    setMessage('')

    try {
      const response = await fetch('http://localhost:3001/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(post),
      })

      if (!response.ok) {
        throw new Error(`Request failed (${response.status}).`)
      }

      const savedPost = await response.json()
      setMessage(`"${savedPost.title}" was published successfully.`)
      setForm(initialForm)
      setErrors({})
    } catch (error) {
      console.error('Error creating post:', error)
      setMessage('Could not publish the post. Check that json-server is running.')
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClassName =
    'mt-1.5 w-full rounded-xl border border-slate-200 bg-white/80 px-3.5 py-3 text-sm text-slate-900 shadow-sm outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100'
  const errorClassName = 'mt-1 text-xs font-medium text-rose-700'

  // now it's just da form rendering w/ values and handlers attached to each input. The form is validated on submit, and if there are no errors, the post is sent to the server.
  return (
    <main className="min-h-[calc(100svh-5rem)] bg-gradient-to-br from-indigo-200 via-violet-50 to-sky-200 px-4 py-8 text-left sm:px-6 sm:py-10">
      <div className="mx-auto max-w-3xl">
        <header className="mb-6">
          <Link
            to="/"
            className="text-sm font-semibold text-indigo-800 hover:text-indigo-950"
          >
            ← Go Back
          </Link>
          <h1 className="!mb-2 mt-4 text-3xl font-bold tracking-tight !text-slate-950 sm:text-4xl">
            Create a post
          </h1>
        </header>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-3xl border border-white/80 bg-white/55 p-5 shadow-[0_12px_40px_rgba(30,41,59,0.09)] backdrop-blur-2xl sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="block sm:col-span-2">
              <span className="text-sm font-semibold text-slate-800">
                Category *
              </span>
              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className={inputClassName}
                aria-invalid={Boolean(errors.category)}
              >
                <option value="">Choose a category</option>
                <option value="Academic Life">Academic Life</option>
                <option value="Community">Community</option>
                <option value="Lost">Lost</option>
                <option value="Found">Found</option>
              </select>
              {errors.category && (
                <p className={errorClassName} role="alert">{errors.category}</p>
              )}
            </label>

            <label className="block sm:col-span-2">
              <span className="text-sm font-semibold text-slate-800">Title *</span>
              <input
                name="title"
                value={form.title}
                onChange={handleChange}
                maxLength={120}
                className={inputClassName}
                aria-invalid={Boolean(errors.title)}
              />
              {errors.title && (
                <p className={errorClassName} role="alert">{errors.title}</p>
              )}
            </label>

            <label className="block sm:col-span-2">
              <span className="text-sm font-semibold text-slate-800">
                Description *
              </span>
              <textarea
                name="content"
                value={form.content}
                onChange={handleChange}
                rows={5}
                maxLength={2000}
                className={`${inputClassName} resize-y`}
                aria-invalid={Boolean(errors.content)}
              />
              {errors.content && (
                <p className={errorClassName} role="alert">{errors.content}</p>
              )}
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-800">Date *</span>
              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className={inputClassName}
                aria-invalid={Boolean(errors.date)}
              />
              {errors.date && (
                <p className={errorClassName} role="alert">{errors.date}</p>
              )}
            </label>

            <label className="block">
              <span className="text-sm font-semibold text-slate-800">Author *</span>
              <input
                name="author"
                value={form.author}
                onChange={handleChange}
                className={inputClassName}
                aria-invalid={Boolean(errors.author)}
              />
              {errors.author && (
                <p className={errorClassName} role="alert">{errors.author}</p>
              )}
            </label>

            {isLostOrFound && (
              <label className="block sm:col-span-2">
                <span className="text-sm font-semibold text-slate-800">
                  {form.category === 'Lost'
                    ? 'Where was it lost? *'
                    : 'Where was it found? *'}
                </span>
                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  className={inputClassName}
                  aria-invalid={Boolean(errors.location)}
                />
                {errors.location && (
                  <p className={errorClassName} role="alert">{errors.location}</p>
                )}
              </label>
            )}

            <label className="block sm:col-span-2">
              <span className="text-sm font-semibold text-slate-800">
                Image URL (optional)
              </span>
              <input
                type="url"
                name="imageUrl"
                value={form.imageUrl}
                onChange={handleChange}
                className={inputClassName}
                aria-invalid={Boolean(errors.imageUrl)}
              />
              {errors.imageUrl && (
                <p className={errorClassName} role="alert">{errors.imageUrl}</p>
              )}
            </label>
          </div>

          {message && (
            <p className="mt-5 rounded-xl border border-slate-200 bg-white/80 px-4 py-3 text-sm text-slate-800" role="status">
              {message}
            </p>
          )}

          <div className="mt-6 flex flex-col-reverse gap-3 border-t border-slate-200/80 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-slate-600">
              Fields marked with * are required.
            </p>
            <Button
              type="submit"
              academic
              disabled={isSubmitting}
              className="w-full sm:w-auto"
            >
              {isSubmitting ? 'Publishing…' : 'Publish post'}
            </Button>
          </div>
        </form>
      </div>
    </main>
  )
}

export default NewPostPage

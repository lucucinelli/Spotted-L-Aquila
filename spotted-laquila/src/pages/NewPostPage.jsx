import { useState } from 'react'
import { Link } from 'react-router'
import {
  AcademicCapIcon,
  CheckCircleIcon,
  MagnifyingGlassIcon,
  UserGroupIcon,
} from '@heroicons/react/24/outline'
import { createPost } from '../api/api'
import Button from '../components/Button'
import DateInput from '../components/DateInput'

const categories = [
  {
    value: 'Academic Life',
    description: 'Courses, exams, university news, and academic opportunities.',
    Icon: AcademicCapIcon,
  },
  {
    value: 'Community',
    label: 'Community Support',
    description: 'Student marketplace, housing, jobs, and useful services.',
    Icon: UserGroupIcon,
  },
  {
    value: 'Lost',
    label: 'Lost objects',
    description: 'Tell the community about an item you have lost.',
    Icon: MagnifyingGlassIcon,
  },
  {
    value: 'Found',
    label: 'Found objects',
    description: 'Help someone reconnect with an item you found.',
    Icon: CheckCircleIcon,
  },
]

const MAX_ATTACHMENT_SIZE = 5 * 1024 * 1024

function formatFileSize(size) {
  if (size < 1024) return `${size} B`
  if (size < 1024 * 1024) return `${(size / 1024).toFixed(1)} KB`
  return `${(size / (1024 * 1024)).toFixed(1)} MB`
}

function fileToDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result)
      } else {
        const error = new Error(`Could not read attachment "${file.name}".`)
        error.name = 'AttachmentReadError'
        reject(error)
      }
    }
    reader.onerror = () => {
      const error = new Error(`Could not read attachment "${file.name}".`)
      error.name = 'AttachmentReadError'
      reject(error)
    }
    reader.readAsDataURL(file)
  })
}

// Keep post fields in form state; attachment metadata is built on submission.
const initialForm = {
  category: '',
  title: '',
  content: '',
  date: '',
  author: '',
  location: '',
  imageUrl: '',
}

function NewPostPage() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [message, setMessage] = useState('')
  const [submissionFailed, setSubmissionFailed] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [selectedFiles, setSelectedFiles] = useState([])
  const [createdPostId, setCreatedPostId] = useState(null)
  const [attachmentInputKey, setAttachmentInputKey] = useState(0)

  // Lost and Found posts need a location; other categories do not.
  const isLostOrFound = form.category === 'Lost' || form.category === 'Found'

  // The shared inputs use their name to update just their own field.
  function handleChange(event) {
    const { name, value } = event.target
    setForm((currentForm) => ({ ...currentForm, [name]: value }))
    setErrors((currentErrors) => ({
      ...currentErrors,
      [name]: '',
      ...(name === 'category' ? { location: '' } : {}),
    }))
    setMessage('')
    setSubmissionFailed(false)
    setCreatedPostId(null)
  }

  function handleAttachmentChange(event) {
    const files = Array.from(event.target.files || [])
    const oversizedFile = files.find((file) => file.size > MAX_ATTACHMENT_SIZE)
    setSelectedFiles(files)
    if (oversizedFile) {
      setErrors((currentErrors) => ({
        ...currentErrors,
        attachments: `${oversizedFile.name} is larger than the 5 MB limit.`,
      }))
    } else {
      setErrors((currentErrors) => ({ ...currentErrors, attachments: '' }))
    }
    setMessage('')
    setSubmissionFailed(false)
    setCreatedPostId(null)
  }

  function validateForm() {
    const formErrors = {}
    if (!form.category) formErrors.category = 'Choose a category.'
    if (!form.title.trim()) formErrors.title = 'Enter a title.'
    if (!form.content.trim()) formErrors.content = 'Enter a description.'
    if (!form.date) formErrors.date = 'Choose a date.'
    if (!form.author.trim()) formErrors.author = 'Enter your name.'
    if (isLostOrFound && !form.location.trim()) {
      formErrors.location = 'Enter where the item was lost or found.'
    }
    if (selectedFiles.some((file) => file.size > MAX_ATTACHMENT_SIZE)) {
      formErrors.attachments = 'Each attachment must be 5 MB or smaller.'
    }

    // Image links are optional, but provided links must use a web protocol.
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

    return formErrors
  }

  async function handleSubmit(event) {
    event.preventDefault()
    const formErrors = validateForm()
    setErrors(formErrors)
    if (Object.keys(formErrors).length > 0) return

    setIsSubmitting(true)
    setMessage('')
    setSubmissionFailed(false)
    setCreatedPostId(null)

    let failureMessage = 'Could not publish the post. Check that json-server is running.'
    try {
      // Persist file contents with the post so downloads work without a separate upload service.
      const attachments = await Promise.all(
        selectedFiles.map(async (file, index) => ({
          id: `${Date.now()}-${index}`,
          name: file.name,
          url: await fileToDataUrl(file),
          size: formatFileSize(file.size),
        })),
      )
      const post = {
        category: form.category,
        title: form.title.trim(),
        content: form.content.trim(),
        date: form.date,
        author: form.author.trim(),
        imageUrl: form.imageUrl.trim(),
        attachments,
        ...(isLostOrFound ? { location: form.location.trim() } : {}),
      }

      // Keep network requests in the shared API module, like the other pages.
      const savedPost = await createPost(post)
      setMessage(`"${savedPost.title}" was published successfully.`)
      setCreatedPostId(savedPost.id)
      setForm(initialForm)
      setSelectedFiles([])
      setAttachmentInputKey((key) => key + 1)
      setErrors({})
    } catch (error) {
      console.error('Error creating post or reading attachment:', error)
      if (error instanceof Error && error.name === 'AttachmentReadError') {
        failureMessage = 'Could not read the selected attachment. Please choose it again.'
      }
      setMessage(failureMessage)
      setSubmissionFailed(true)
    } finally {
      setIsSubmitting(false)
    }
  }

  const inputClassName =
    'mt-1.5 w-full rounded-xl border border-slate-200 bg-white/80 px-3.5 py-3 text-sm text-slate-900 shadow-sm outline-none focus:border-indigo-400 focus:ring-4 focus:ring-indigo-100'
  const errorClassName = 'mt-1 text-xs font-medium text-rose-700'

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

        {message && (
          <p
            className={`mb-5 rounded-xl border px-4 py-3 text-sm ${
              submissionFailed
                ? 'border-rose-200 bg-rose-50 text-rose-700'
                : 'border-emerald-200 bg-emerald-50 text-emerald-800'
            }`}
            role={submissionFailed ? 'alert' : 'status'}
          >
            {message}
            {!submissionFailed && createdPostId != null && (
              <>
                {' '}
                <Link
                  to={`/post/${createdPostId}`}
                  className="font-semibold underline underline-offset-2 hover:text-emerald-950"
                >
                  See post
                </Link>
              </>
            )}
          </p>
        )}

        <form
          onSubmit={handleSubmit}
          noValidate
          className="rounded-3xl border border-white/80 bg-white/55 p-5 shadow-[0_12px_40px_rgba(30,41,59,0.09)] backdrop-blur-2xl sm:p-8"
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <fieldset
              className="sm:col-span-2"
              aria-invalid={Boolean(errors.category)}
              aria-describedby={errors.category ? 'category-error' : undefined}
            >
              <legend className="text-sm font-semibold text-slate-800">
                Category *
              </legend>
              <div className="mt-1.5 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {categories.map(({ value, label = value, description, Icon }) => {
                  const isSelected = form.category === value
                  return (
                    <Button
                      key={value}
                      type="button"
                      aria-pressed={isSelected}
                      academic={value === 'Academic Life'}
                      community={value === 'Community'}
                      lostAndFound={value === 'Lost'}
                      success={value === 'Found'}
                      outline={!isSelected}
                      onClick={() => handleChange({
                        target: { name: 'category', value },
                      })}
                      className="h-auto min-h-28 w-full flex-col whitespace-normal rounded-2xl px-3 py-3 text-center"
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                        {label}
                      </span>
                      <span className={`text-xs font-normal leading-snug ${
                        isSelected ? 'text-white/90' : 'text-slate-600'
                      }`}>
                        {description}
                      </span>
                    </Button>
                  )
                })}
              </div>
              {errors.category && (
                <p id="category-error" className={errorClassName} role="alert">
                  {errors.category}
                </p>
              )}
            </fieldset>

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

            <div>
              <DateInput
                label="Date *"
                value={form.date}
                onChange={(date) => {
                  setForm((currentForm) => ({ ...currentForm, date }))
                  setErrors((currentErrors) => ({ ...currentErrors, date: '' }))
                  setMessage('')
                  setSubmissionFailed(false)
                  setCreatedPostId(null)
                }}
              />
              {errors.date && (
                <p className={errorClassName} role="alert">{errors.date}</p>
              )}
            </div>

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

            <label className="block sm:col-span-2">
              <span className="text-sm font-semibold text-slate-800">
                Attachments (optional)
              </span>
              <input
                key={attachmentInputKey}
                type="file"
                name="attachments"
                multiple
                onChange={handleAttachmentChange}
                className={`${inputClassName} file:mr-3 file:rounded-lg file:border-0 file:bg-indigo-100 file:px-3 file:py-1.5 file:text-sm file:font-semibold file:text-indigo-800`}
                aria-invalid={Boolean(errors.attachments)}
                aria-describedby={errors.attachments ? 'attachment-error' : 'attachment-help'}
              />
              <p id="attachment-help" className="mt-1 text-xs text-slate-600">
                Add one or more files, up to 5 MB each.
              </p>
              {selectedFiles.length > 0 && (
                <ul className="mt-2 space-y-1 text-sm text-slate-700">
                  {selectedFiles.map((file) => (
                    <li key={`${file.name}-${file.lastModified}`}>
                      {file.name} <span className="text-slate-500">({formatFileSize(file.size)})</span>
                    </li>
                  ))}
                </ul>
              )}
              {errors.attachments && (
                <p id="attachment-error" className={errorClassName} role="alert">
                  {errors.attachments}
                </p>
              )}
            </label>
          </div>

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

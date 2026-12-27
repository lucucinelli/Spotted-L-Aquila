export function isAcademicPost(post) {
  const category =
    typeof post.category === 'string'
      ? post.category
      : post.category?.name || ''

  return category.toLowerCase().includes('academic')
}

export function getPostDate(post) {
  const value = post.date || post.createdAt
  if (!value) return ''

  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10)
}

export function getCommentDate(comment) {
  const value = comment.date || comment.createdAt
  if (!value) return ''

  const date = new Date(value)
  return Number.isNaN(date.getTime()) ? '' : date.toISOString().slice(0, 10)
}
export function getDate(date) {
  const newDate = new Date(date)
  return Number.isNaN(newDate.getTime()) ? '' : newDate.toISOString().slice(0, 10)
}

export function formatDate(date) {
  const newDate = new Date(date)
 
  return new Intl.DateTimeFormat('it-IT', {
    day: 'numeric',
    month: 'short',
  }).format(newDate)
}
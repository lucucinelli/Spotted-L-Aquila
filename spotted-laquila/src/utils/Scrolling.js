export function restoreHomeScrollPosition() {
  const savedPosition = sessionStorage.getItem('homeScrollPosition')
  if (savedPosition === null) return

  const position = Number(savedPosition)
  if (Number.isFinite(position)) window.scrollTo(0, position)
  sessionStorage.removeItem('homeScrollPosition')
}

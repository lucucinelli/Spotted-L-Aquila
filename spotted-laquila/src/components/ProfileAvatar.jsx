function ProfileAvatar({ src, name, className = '' }) {
  const initials = name
    .trim()
    .split(/\s+/)
    .map((part) => part[0])
    .join('')
    .slice(0, 2)
    .toUpperCase()

  const avatarClassName = `grid shrink-0 place-items-center overflow-hidden rounded-full bg-stone-700 font-semibold text-white ${className}`

  return src ? (
    <img
      src={src}
      alt={`${name}'s profile`}
      className={`${avatarClassName} object-cover`}
    />
  ) : (
    <span className={avatarClassName} role="img" aria-label={`${name}'s profile`}>
      {initials || '?'}
    </span>
  )
}

export default ProfileAvatar

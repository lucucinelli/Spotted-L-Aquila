import classNames from 'classnames'

function CategoryFilter({ category, label, isActive, count, Icon, onClick }) {
    const handleOnClick = () => {
        onClick(category)
    }
    return (
        <>
        <button
            type="button"
            aria-pressed={isActive}
            onClick={handleOnClick}
            className={classNames('inline-flex min-h-9 items-center gap-2 rounded-full border px-3 text-xs font-semibold shadow-sm backdrop-blur-xl transition',
            {
                'border-slate-900/10 bg-slate-900/90 text-white shadow-slate-900/10':
                isActive,
                'border-white/80 bg-white/40 text-slate-700 hover:bg-white/65':
                !isActive,
            },
            )}
        >
            <Icon className="h-4 w-4" aria-hidden="true" />
            {label}
            <span className="rounded-full bg-white/20 px-1.5 py-0.5 text-[10px]">
            {count}
            </span>
        </button>
        </>   
    )
}

export default CategoryFilter
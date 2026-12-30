import { ArrowDownTrayIcon } from '@heroicons/react/24/outline'

function Attachment({ attachment, theme }) {
    return (
        <li className={`flex items-center justify-between gap-3 rounded-lg border px-3 py-2 ${theme.panel} ${theme.subtle}`}>
            <span className="min-w-0 truncate text-sm text-slate-700">
                {attachment.name}
                {attachment.size && <span className="ml-1 text-slate-500">({attachment.size})</span>}
            </span>
            <a
                href={attachment.url}
                download={attachment.name}
                aria-label={`Scarica ${attachment.name}`}
                title={`Scarica ${attachment.name}`}
                className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition hover:bg-white/70 ${theme.accent}`}
            >
                <ArrowDownTrayIcon className="h-4 w-4" aria-hidden="true" />
            </a>
        </li>
    )
}

export default Attachment;
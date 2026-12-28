import { getCommentDate } from '../utils/commentUtils';
function CommentShow({ comment, user }) {
    const username = user?.username || 'Utente';
    const initials = username.charAt(0).toUpperCase();
    const commentDate = getCommentDate(comment);

    return (
        <div className="flex items-start gap-2">
            {user?.imageUrl ? (
                <img src={user.imageUrl} alt="" className="mt-0.5 h-8 w-8 shrink-0 rounded-full object-cover ring-1 ring-white/80"/>
            ) : (
                <span aria-label={username} className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700 ring-1 ring-white/80">
                    {initials}
                </span>
            )}

            <div className="min-w-0 flex-1 rounded-xl border border-slate-200/70 bg-slate-100/80 px-3 py-2 shadow-sm">
                <p className="text-sm font-semibold leading-tight text-slate-900">{username}</p>
                <p className="mt-0.5 whitespace-pre-wrap break-words text-sm leading-snug text-slate-800">
                    {comment?.content}
                </p>
                {commentDate && (
                    <div className="mt-1 text-right">
                        <time dateTime={commentDate} className="text-xs leading-none text-slate-500">
                            {commentDate}
                        </time>
                    </div>
                )}
            </div>
        </div>
    );
}

export default CommentShow;
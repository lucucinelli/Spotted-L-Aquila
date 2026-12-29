import { getCommentDate } from '../utils/commentUtils';
function CommentShow({ comment, user }) {
    const username = user?.username || `Utente`;
    const initials = user?.username?.charAt(0).toUpperCase() || String(comment?.author ?? 'U');
    const commentDate = getCommentDate(comment);

    return (
        <div className="flex items-start gap-2">
            {user?.imageUrl ? (
                <img src={user.imageUrl} alt="" className="h-8 w-8 shrink-0 rounded-full object-cover"/>
            ) : (
                <span aria-label={username} className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-200 text-xs font-semibold text-slate-700">
                    {initials}
                </span>
            )}

            <div className="min-w-0 flex-1 rounded-xl bg-slate-100 px-3 py-2 text-left">
                <p className="text-left text-xs font-semibold leading-tight text-slate-900">{username}</p>
                <p className="mt-0.5 whitespace-pre-wrap break-words text-left text-sm leading-snug text-slate-800">
                    {comment?.content}
                </p>
                {commentDate && (
                    <div className="mt-1 text-right">
                        <time dateTime={commentDate} className="text-[11px] leading-none text-slate-500">
                            {commentDate}
                        </time>
                    </div>
                )}
            </div>
        </div>
    );
}

export default CommentShow;
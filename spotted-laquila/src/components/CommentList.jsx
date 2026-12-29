import CommentShow from "./CommentShow";

function CommentList({ comments }) {
    const renderedComments = comments.map((comment) => (
        <CommentShow key={comment.id} comment={comment} />
    ));
    return (
        <div className="space-y-2">
            {renderedComments}
        </div>
    );
}

export default CommentList;
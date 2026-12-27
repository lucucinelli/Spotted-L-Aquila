import { useParams } from 'react-router'
function PostPage() {
    const { id } = useParams()
    return (
        <div>
        <h1>Post</h1>
        <p>This is the post page of the post with ID: {id}.</p>
        </div>
    )
}

export default PostPage
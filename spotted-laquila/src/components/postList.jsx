import PostShow from "./PostShow";

function PostList({posts}){
    const renderedPosts = posts.map((post) => (
        <PostShow key={post.id} post = {post} />
    ))
    return (
        <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:gap-5 sm:p-6">
            {renderedPosts}
        </div>
    )
}

export default PostList;

// POST DETAIL: titolo, descrizione, data, luogo, categoria, immagine, autore, listing_price
// POST SHOW: titolo, descrizione, data, categoria, immagine, autore
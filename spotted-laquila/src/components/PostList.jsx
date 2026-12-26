import PostShow from "./PostShow";

function PostList({posts}){
    const renderedPosts = posts.map((post) => (
        <PostShow key={post.id} post = {post} />
    ))
    return (
        <>
            <div className="mb-4 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
                <div>
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-indigo-700">
                    Il feed della community
                    </p>
                    <h2 className="!mb-0 mt-1 text-2xl font-bold !text-slate-950 sm:text-3xl">
                    Da non perdere
                    </h2>
                </div>

                <p className="text-sm font-medium text-slate-600">
                    {renderedPosts.length} post disponibili
                </p>
            </div>
            <div className="grid grid-cols-1 content-start gap-4 sm:grid-cols-2 sm:gap-5">
                {renderedPosts}
            </div>
        </>    
    )
}

export default PostList;

// POST DETAIL: titolo, descrizione, data, luogo, categoria, immagine, autore, listing_price
// POST SHOW: titolo, descrizione, data, categoria, immagine, autore


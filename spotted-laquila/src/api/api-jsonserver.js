// The posts, kept by json-server on your computer (npm run server).

const URL = "http://localhost:3001";
const POST = "posts"
const COMMENT = "comments"
const LOST = "lostAndFoundObjects"

// one request, checked: fetch does not reject on 404 or 500, so we do it
const request = async (url, method = "GET", body) => {
  const response = await fetch(url, {
    method,
    headers: { "Content-Type": "application/json" },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error(`${method} ${url}: ${response.status}`);
  }
  return response.json();
};

export const fetchPosts = () => request(`${URL}/${POST}`);

export const fetchPostById = (id) => request(`${URL}/${POST}/${id}`);

export const createPost = (post) => request(`${URL}/${POST}`, "POST", post);

// da adattare alle nostre esigenze
export const editPost = (id, title) => request(`${URL}/${POST}/${id}`, "PATCH", { title });

// da adattare alle nostre esigenze
export const deletePost = (id) => request(`${URL}/${POST}/${id}`, "DELETE");

export const fetchCommentsByPostId = (postId) => request(`${URL}/${COMMENT}?postId=${postId}`);

export const fecthLostAndFoundObjects = () => request(`${URL}/${LOST}`);
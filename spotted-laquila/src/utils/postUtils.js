export function isAcademicPost(post) {
  const category = post.category

  return category.toLowerCase().includes('academic')
}

export function getPostPrice(post){
  const numericPrice = post.price === "" || post.price == null ? Number.NaN : Number(post.price);
  
  const result = post.price === "" || post.price == null
        ? null
        : Number.isFinite(numericPrice)
          ? numericPrice === 0
            ? "Gratuito"
            : new Intl.NumberFormat("it-IT", {
                style: "currency",
                currency: "EUR",
              }).format(numericPrice)
          : String(post.price).trim() || null;
  return result
}

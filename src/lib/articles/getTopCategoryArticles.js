export default function getTopCategoryArticles(
  articles,
  category,
  currentSlug,
  limit = 3,
) {
  if (!articles?.length || !category) return [];

  return articles
    .filter((a) => a.category === category && a.slug !== currentSlug)
    .slice(0, limit);
}

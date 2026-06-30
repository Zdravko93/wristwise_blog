export default function getTopBrandArticles(
  articles,
  brand,
  currentSlug,
  limit = 3,
) {
  if (!articles?.length || !brand) return [];

  return articles
    .filter((a) => a.brand === brand && a.slug !== currentSlug)
    .slice(0, limit);
}

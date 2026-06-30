export default function getFeaturedArticleByBrand(articles, brandName) {
  if (!articles?.length) return null;

  return articles.find((a) => a.brand === brandName && a.featured) || null;
}

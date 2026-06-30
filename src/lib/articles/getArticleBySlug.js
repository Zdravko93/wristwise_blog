export default function getArticleBySlug(articles, slug) {
  if (!articles?.length || !slug) return null;

  return articles.find((article) => article.slug === slug) || null;
}

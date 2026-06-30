export default function getLatestArticles(articles) {
  if (!Array.isArray(articles) || !articles.length) return [];

  return [...articles]
    .sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
    .slice(0, 4);
}

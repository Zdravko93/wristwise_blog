export default function getArticlesByCategory(articles, category) {
  if (!articles?.length) return [];

  return articles.filter((article) => article.category === category);
}

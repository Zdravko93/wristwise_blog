export default function getArticlesByBrand(articles, brandName) {
  if (!articles?.length) return [];

  return articles.filter((article) => article.brand === brandName);
}

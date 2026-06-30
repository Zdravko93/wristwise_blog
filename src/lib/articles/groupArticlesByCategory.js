export default function groupArticlesByCategory(articles) {
  if (!articles?.length) return {};

  return articles.reduce((acc, article) => {
    const key = article.category || "Other";

    if (!acc[key]) acc[key] = [];
    acc[key].push(article);

    return acc;
  }, {});
}

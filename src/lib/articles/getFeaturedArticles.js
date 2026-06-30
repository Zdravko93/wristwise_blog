export default function getFeaturedArticles(articles = []) {
  if (!articles.length) return null;

  const featured = articles.find((a) => a.featured) ?? articles[0];

  const others = articles.filter((a) => a.slug !== featured.slug);

  return { featured, others };
}

import articles from "@/data/articles";
import comparisonCollections from "@/data/comparisonCollections";

export default function getArticlesByComparison(slug) {
  const collection = comparisonCollections.find((item) => item.slug === slug);

  if (!collection) return null;

  const collectionArticles = collection.articleSlugs
    .map((articleSlug) =>
      articles.find((article) => article.slug === articleSlug),
    )
    .filter(Boolean);

  return {
    ...collection,
    articles: collectionArticles,
  };
}

import articles from "@/data/articles";
import guideCollections from "@/data/guideCollections";

export default function getArticlesByCollection(slug) {
  const collection = guideCollections.find((item) => item.slug === slug);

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

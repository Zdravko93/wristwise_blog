import articles from "@/data/articles";
import learnCollections from "@/data/learnCollections";

export default function getArticlesByLearn(slug) {
  const collection = learnCollections.find((item) => item.slug === slug);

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

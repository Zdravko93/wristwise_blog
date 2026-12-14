import articles from "@/data/articles";
import learnTopics from "@/data/learnTopics";

export default function getArticlesByLearnTopic(slug) {
  const topic = learnTopics.find((item) => item.slug === slug);

  if (!topic) return null;

  const topicArticles = topic.articleSlugs
    .map((articleSlug) =>
      articles.find((article) => article.slug === articleSlug),
    )
    .filter(Boolean);

  return {
    ...topic,
    articles: topicArticles,
  };
}

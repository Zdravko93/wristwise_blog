import articles from "@/data/articles";

import getArticlesByCategory from "@/lib/articles/getArticlesByCategory";

import ArticleCategorySection from "@/components/ArticleCategorySection";

export default function ReviewsPage() {
  const reviews = getArticlesByCategory(articles, "Reviews");

  return (
    <ArticleCategorySection
      title="Reviews"
      description="Honest reviews of watches we’ve tested and researched."
      articles={reviews}
    />
  );
}

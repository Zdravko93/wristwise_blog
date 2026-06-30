import articles from "@/data/articles";

import getArticlesByCategory from "@/lib/articles/getArticlesByCategory";

import ArticleCategorySection from "@/components/ArticleCategorySection";

export default function LearnPage() {
  const learnArticles = getArticlesByCategory(articles, "Learn");

  return (
    <ArticleCategorySection
      title="Learn"
      description="Understand watch terminology, movements, materials, and essential concepts."
      articles={learnArticles}
    />
  );
}

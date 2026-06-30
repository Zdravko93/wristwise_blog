import articles from "@/data/articles";

import getArticlesByCategory from "@/lib/articles/getArticlesByCategory";

import ArticleCategorySection from "@/components/ArticleCategorySection";

export default function ComparisonsPage() {
  const comparisons = getArticlesByCategory(articles, "Comparisons");

  return (
    <ArticleCategorySection
      title="Comparisons"
      description="Side-by-side comparisons to help you choose the right watch."
      articles={comparisons}
    />
  );
}

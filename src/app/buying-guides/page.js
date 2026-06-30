import articles from "@/data/articles";

import getArticlesByCategory from "@/lib/articles/getArticlesByCategory";

import ArticleCategorySection from "@/components/ArticleCategorySection";

export default function BuyingGuidesPage() {
  const guides = getArticlesByCategory(articles, "Buying Guides");

  return (
    <ArticleCategorySection
      title="Buying Guides"
      description="Find the best watch for your budget, style, and needs."
      articles={guides}
    />
  );
}

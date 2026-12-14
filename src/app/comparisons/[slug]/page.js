import { notFound } from "next/navigation";

import getArticlesByComparison from "@/lib/articles/getArticlesByComparison";

import ArticleCategorySection from "@/components/ArticleCategorySection";
import ComingSoonNotice from "@/components/UI/ComingSoonNotice";

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const comparison = getArticlesByComparison(slug);

  if (!comparison) {
    return {};
  }

  return {
    title: comparison.seo?.title ?? comparison.title,
    description: comparison.seo?.description ?? comparison.description,
  };
}

export default async function ComparisonPage({ params }) {
  const { slug } = await params;

  const comparison = getArticlesByComparison(slug);

  if (!comparison) {
    notFound();
  }

  return (
    <main>
      {/* COMPARISON INTRODUCTION */}
      <section className="container pt-20 mb-16">
        <header className="max-w-3xl mt-20 mb-14">
          <h1 className="text-4xl md:text-5xl font-semibold text-orange-200">
            {comparison.title}
          </h1>

          <p className="mt-5 text-zinc-400 md:text-lg leading-relaxed">
            {comparison.description}
          </p>
        </header>
      </section>

      {/* COMPARISON ARTICLES */}
      {comparison.articles.length > 0 ? (
        <ArticleCategorySection
          title={`${comparison.title} Articles`}
          articles={comparison.articles}
          description={`Explore our in-depth ${comparison.title.toLowerCase()} comparison and analysis.`}
        />
      ) : (
        <ComingSoonNotice text="content" />
      )}
    </main>
  );
}

import { notFound } from "next/navigation";

import getArticlesByComparison from "@/lib/articles/getArticlesByComparison";

import ArticleCategorySection from "@/components/ArticleCategorySection";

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
        <section className="container mb-20">
          <div className="rounded-lg border border-zinc-800 p-8">
            <h2 className="text-xl font-semibold text-orange-200">
              Comparison coming soon
            </h2>

            <p className="mt-3 text-zinc-400 leading-relaxed">
              I'm working on this comparison. Check back soon for a detailed
              analysis.
            </p>
          </div>
        </section>
      )}
    </main>
  );
}

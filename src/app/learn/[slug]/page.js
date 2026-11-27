import { notFound } from "next/navigation";

import getArticlesByLearn from "@/lib/articles/getArticlesByLearn";

import ArticleCategorySection from "@/components/ArticleCategorySection";

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const collection = getArticlesByLearn(slug);

  if (!collection) {
    return {};
  }

  return {
    title: collection.seo?.title ?? collection.title,
    description: collection.seo?.description ?? collection.description,
  };
}

export default async function LearnCollectionPage({ params }) {
  const { slug } = await params;

  const collection = getArticlesByLearn(slug);

  if (!collection) {
    notFound();
  }

  return (
    <main>
      {/* COLLECTION INTRODUCTION */}
      <section className="container pt-20 mb-16">
        <header className="max-w-3xl mt-20 mb-14">
          <h1 className="text-4xl md:text-5xl font-semibold text-orange-200">
            {collection.title}
          </h1>

          <p className="mt-5 text-zinc-400 md:text-lg leading-relaxed">
            {collection.description}
          </p>
        </header>
      </section>

      {/* COLLECTION ARTICLES */}
      {collection.articles.length > 0 ? (
        <ArticleCategorySection
          title={`${collection.title} Guides`}
          description={`Explore our educational guides about ${collection.title.toLowerCase()}.`}
          articles={collection.articles}
        />
      ) : (
        <section className="container mb-20">
          <div className="rounded-lg border border-zinc-800 p-8">
            <h2 className="text-xl font-semibold text-orange-200">
              Guides coming soon
            </h2>

            <p className="mt-3 text-zinc-400 leading-relaxed">
              I'm working on new educational guides for this topic. Check back
              soon for more information.
            </p>
          </div>
        </section>
      )}
    </main>
  );
}

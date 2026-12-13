import { notFound } from "next/navigation";

import getArticlesByCollection from "@/lib/articles/getArticlesByCollection";

import ArticleCategorySection from "@/components/ArticleCategorySection";

export async function generateMetadata({ params }) {
  const { slug } = await params;

  const collection = getArticlesByCollection(slug);

  if (!collection) {
    return {};
  }

  return {
    title: collection.seo.title,
    description: collection.seo.description,
  };
}

export default async function BuyingGuideCollectionPage({ params }) {
  const { slug } = await params;

  const collection = getArticlesByCollection(slug);

  if (!collection) {
    notFound();
  }

  return (
    <main>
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

      {collection.articles.length > 0 ? (
        <ArticleCategorySection
          title={`${collection.title} Buying Guides`}
          description={`Explore my buying guides about ${collection.title.toLowerCase()}.`}
          articles={collection.articles}
        />
      ) : (
        <section className="container mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2">
            <span className="h-2 w-2 rounded-full bg-amber-400" />

            <span className="text-sm text-zinc-300">
              More guides coming soon
            </span>
          </div>
        </section>
      )}
    </main>
  );
}

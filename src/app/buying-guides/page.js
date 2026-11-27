import articles from "@/data/articles";
import guideCollections from "@/data/guideCollections";

import CollectionSection from "@/components/UI/CollectionSection";
import LatestArticlesSection from "@/components/Articles/LatestArticlesSection/LatestArticlesSection";

export default function BuyingGuidesPage() {
  const budgetCollections = guideCollections.filter(
    (collection) => collection.group === "budget",
  );

  const styleCollections = guideCollections.filter(
    (collection) => collection.group === "style",
  );

  const guides = articles.filter(
    (article) => article.category === "Buying Guides",
  );

  return (
    <main>
      <section className="container pt-20 mb-16">
        <header className="max-w-3xl mt-20 mb-14">
          <h1 className="text-4xl md:text-5xl font-semibold text-orange-200">
            Buying Guides
          </h1>

          <p className="mt-5 text-zinc-400 md:text-lg leading-relaxed">
            Find the right watch for your budget, style, and needs. Explore our
            buying guides to make a more informed decision.
          </p>
        </header>
      </section>

      <div className="flex flex-col gap-12">
        <CollectionSection
          title="Browse by Budget"
          collections={budgetCollections}
        />

        <CollectionSection
          title="Browse by Style & Purpose"
          collections={styleCollections}
        />

        <LatestArticlesSection
          articles={guides}
          title="Latest Buying Guides"
          description="Explore our newest watch buying guides, recommendations, and expert advice."
        />
      </div>
    </main>
  );
}

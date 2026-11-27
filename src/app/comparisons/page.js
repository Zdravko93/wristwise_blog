import articles from "@/data/articles";
import comparisonCollections from "@/data/comparisonCollections";

import CollectionSection from "@/components/UI/CollectionSection";
import LatestArticlesSection from "@/components/Articles/LatestArticlesSection/LatestArticlesSection";

export const metadata = {
  title: "Watch Comparisons: Seiko, Citizen, Quartz & More",
  description:
    "Compare watch brands, movements, and technologies. Explore detailed watch comparisons to help you make a more informed decision.",
};

export default function ComparisonsPage() {
  const comparisons = articles.filter(
    (article) => article.category === "Comparisons",
  );

  return (
    <main>
      {/* PAGE INTRODUCTION */}
      <section className="container pt-20 mb-16">
        <header className="max-w-3xl mt-20 mb-14">
          <h1 className="text-4xl md:text-5xl font-semibold text-orange-200">
            Watch Comparisons
          </h1>

          <p className="mt-5 text-zinc-400 md:text-lg leading-relaxed">
            Compare watch brands, movements, and technologies. Explore detailed
            comparisons to understand their differences and find the right watch
            for your needs.
          </p>
        </header>
      </section>

      <div className="flex flex-col gap-12">
        {/* COMPARISON COLLECTIONS */}
        <CollectionSection
          title="Explore Comparisons"
          collections={comparisonCollections}
          basePath="/comparisons"
          linkLabel="Explore comparison"
        />

        {/* LATEST COMPARISON ARTICLES */}
        <LatestArticlesSection
          articles={comparisons}
          title="Latest Comparisons"
          description="Explore our latest side-by-side watch comparisons and in-depth analyses."
        />
      </div>
    </main>
  );
}

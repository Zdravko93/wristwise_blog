import articles from "@/data/articles";
import learnCollections from "@/data/learnCollections";

import CollectionSection from "@/components/UI/CollectionSection";
import LatestArticlesSection from "@/components/Articles/LatestArticlesSection/LatestArticlesSection";

export const metadata = {
  title: "Learn About Watches: Guides & Essential Knowledge",
  description:
    "Explore educational watch guides covering movements, accuracy, water resistance, specifications, materials, and watch terminology.",
};

export default function LearnPage() {
  const learnArticles = articles.filter(
    (article) => article.category === "Learn",
  );

  return (
    <main>
      {/* PAGE INTRODUCTION */}
      <section className="container pt-20 mb-16">
        <header className="max-w-3xl mt-20 mb-14">
          <h1 className="text-4xl md:text-5xl font-semibold text-orange-200">
            Learn About Watches
          </h1>

          <p className="mt-5 text-zinc-400 md:text-lg leading-relaxed">
            Build your watch knowledge. Explore educational guides covering
            movements, technology, materials, specifications, and essential
            watch terminology.
          </p>
        </header>
      </section>

      <div className="flex flex-col gap-12">
        {/* LEARNING COLLECTIONS */}
        <CollectionSection
          title="Explore Watch Topics"
          collections={learnCollections}
          basePath="/learn"
          linkLabel="Explore topics"
        />

        {/* LATEST EDUCATIONAL ARTICLES */}
        <LatestArticlesSection
          articles={learnArticles}
          title="Latest Learning Guides"
          description="Explore our latest educational articles and learn more about watches."
        />
      </div>
    </main>
  );
}

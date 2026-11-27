import articles from "@/data/articles";

import getArticlesByCategory from "@/lib/articles/getArticlesByCategory";

import FeaturedReviews from "@/components/Articles/FeaturedReviews";
import LatestArticlesSection from "@/components/Articles/LatestArticlesSection/LatestArticlesSection";

export const metadata = {
  title: "Watch Reviews: Honest Reviews & In-Depth Analysis",
  description:
    "Explore honest watch reviews, personal experiences, and in-depth analysis of watches from Seiko and other popular brands.",
};

export default function ReviewsPage() {
  const reviews = getArticlesByCategory(articles, "Reviews");

  // FEATURED REVIEWS
  const featuredReviews = reviews.filter(
    (article) => article.featured === true,
  );

  // LATEST REVIEWS (EXCLUDING FEATURED)
  const latestReviews = reviews.filter((article) => article.featured !== true);

  return (
    <main>
      {/* PAGE INTRODUCTION */}
      <section className="container pt-20 mb-16">
        <header className="max-w-3xl mt-20 mb-14">
          <h1 className="text-4xl md:text-5xl font-semibold text-orange-200">
            Watch Reviews
          </h1>

          <p className="mt-5 text-zinc-400 md:text-lg leading-relaxed">
            Honest reviews, personal experiences, and in-depth looks at watches
            worth knowing about.
          </p>
        </header>
      </section>

      {/* FEATURED REVIEWS */}
      <FeaturedReviews articles={featuredReviews} />

      {/* LATEST REVIEWS */}
      <LatestArticlesSection
        articles={latestReviews}
        title="Latest Watch Reviews"
        description="Explore our latest watch reviews, hands-on experiences, and in-depth analyses."
      />
    </main>
  );
}

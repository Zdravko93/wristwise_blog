"use client";

import FeaturedArticleCard from "@/components/cards/FeaturedArticleCard";
import ArticleCard from "@/components/cards/ArticleCard";
import Pagination from "@/components/UI/Pagination";

import getFeaturedArticles from "@/lib/articles/getFeaturedArticles";
import usePagination from "@/hooks/usePagination";

export default function FeaturedArticlesSection({
  articles = [],
  title = "Featured Articles",
  description = "Start with the most useful watch guides and reviews.",
}) {
  const result = getFeaturedArticles(articles);

  const featured = result?.featured;
  const others = result?.others ?? [];

  const { currentPage, totalPages, goToPreviousPage, goToNextPage } =
    usePagination(featured ? [featured, ...others] : [], 6);

  if (!featured) return null;

  // Pagination configuration
  const articlesPerPage = 6;

  // Select articles for the current page
  const currentArticles =
    currentPage === 0
      ? [featured, ...others.slice(0, 5)]
      : others.slice(
          5 + (currentPage - 1) * articlesPerPage,
          5 + currentPage * articlesPerPage,
        );

  const currentFeatured = currentArticles[0];

  const smallArticles = currentArticles.slice(1, 3);

  const remainingArticles = currentArticles.slice(3);

  return (
    <section className="py-12">
      <div className="container">
        {/* SECTION HEADER */}
        <header className="mb-8">
          <h2 className="text-3xl md:text-4xl mb-4 font-semibold text-orange-200">
            {title}
          </h2>

          <p className="text-lg text-zinc-400">{description}</p>
        </header>

        {/* PAGINATED ARTICLE CONTENT */}
        <div
          key={currentPage}
          className="pagination-page-enter"
          aria-live="polite"
        >
          {/* FEATURED + SMALL ARTICLES */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
            {/* FEATURED ARTICLE */}
            <div className="lg:col-span-2 lg:row-span-2 min-h-0">
              <FeaturedArticleCard article={currentFeatured} />
            </div>

            {/* SMALL ARTICLES */}
            {smallArticles.map((article) => (
              <div key={article.slug} className="min-w-0">
                <ArticleCard
                  article={article}
                  sizes="(max-width: 1023px) 100vw, 33vw"
                />
              </div>
            ))}
          </div>

          {/* REMAINING ARTICLES */}
          {remainingArticles.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {remainingArticles.map((article) => (
                <ArticleCard
                  key={article.slug}
                  article={article}
                  sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                />
              ))}
            </div>
          )}
        </div>

        {/* PAGINATION CONTROLS */}
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPrevious={goToPreviousPage}
          onNext={goToNextPage}
        />
      </div>
    </section>
  );
}

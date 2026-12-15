"use client";

import LatestArticleItem from "./LatestArticleItem";

import getArticles from "@/lib/articles/getArticles";
import usePagination from "@/hooks/usePagination";
import Pagination from "@/components/UI/Pagination";

export default function LatestArticlesSection({
  articles = [],
  title = "Latest Articles",
  description = "Stay up to date with the newest reviews, buying guides and watch insights.",
}) {
  const latest = getArticles(articles, {
    type: "latest",
    limit: 6,
  });

  const {
    currentPage,
    totalPages,
    currentItems,
    goToPreviousPage,
    goToNextPage,
  } = usePagination(latest, 4);

  if (!latest.length) return null;

  return (
    <section className="py-16 md:py-20">
      <div className="container">
        <header className="mb-10">
          <h2 className="text-2xl md:text-3xl mb-4 text-orange-200">{title}</h2>

          <p className="text-zinc-400 md:text-lg max-w-2xl">{description}</p>
        </header>

        <div
          key={currentPage}
          className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-12 pagination-page-enter"
          aria-live="polite"
        >
          {currentItems.map((article) => (
            <LatestArticleItem key={article.slug} article={article} />
          ))}
        </div>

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

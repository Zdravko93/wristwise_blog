import LatestArticleItem from "./LatestArticleItem";

import getArticles from "@/lib/articles/getArticles";

export default function LatestArticlesSection({ articles = [] }) {
  const latest = getArticles(articles, {
    type: "latest",
    limit: 6,
  });

  if (!latest.length) return null;

  return (
    <section>
      <div className="container">
        <header className="mb-10">
          <h2 className="text-2xl md:text-3xl mb-4 text-orange-200">
            Latest Articles
          </h2>

          <p className="text-zinc-400 md:text-lg max-w-2xl">
            Stay up to date with our newest reviews, buying guides and watch
            insights.
          </p>
        </header>

        <div className="space-y-6">
          {latest.map((article) => (
            <LatestArticleItem key={article.slug} article={article} />
          ))}
        </div>
      </div>
    </section>
  );
}

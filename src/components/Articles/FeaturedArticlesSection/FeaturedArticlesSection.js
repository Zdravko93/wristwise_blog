import FeaturedArticleCard from "@/components/cards/FeaturedArticleCard";
import ArticleCard from "@/components/cards/ArticleCard";

import getFeaturedArticles from "@/lib/articles/getFeaturedArticles";

export default function FeaturedArticlesSection({
  articles = [],
  title = "Featured Articles",
  description = "Start with our most useful watch guides and reviews.",
}) {
  const result = getFeaturedArticles(articles);

  if (!result) return null;

  const { featured, others } = result;

  if (!featured) return null;

  return (
    <section>
      <div className="container">
        <header className="mb-7">
          <h2 className="text-3xl md:text-4xl mb-5 font-semibold text-orange-200">
            {title}
          </h2>
          <p className="text-lg text-zinc-400">{description}</p>
        </header>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* BIG CARD */}
          <div className="lg:col-span-2">
            <FeaturedArticleCard article={featured} />
          </div>

          {/* SMALL CARDS */}
          {others.length > 0 && (
            <div className="space-y-6">
              {others.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

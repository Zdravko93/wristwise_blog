import ArticleCard from "@/components/cards/ArticleCard";

export default function FeaturedReviews({ articles = [] }) {
  if (!articles.length) return null;

  return (
    <section className="container mb-16">
      <header className="mb-8">
        <h2 className="text-2xl md:text-3xl font-semibold text-orange-200">
          Featured Reviews
        </h2>

        <p className="mt-3 text-zinc-400 md:text-lg max-w-2xl">
          Explore our selected watch reviews, in-depth analyses, and personal
          experiences.
        </p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  );
}

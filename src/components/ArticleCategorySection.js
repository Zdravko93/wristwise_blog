import ArticleCard from "@/components/cards/ArticleCard";

export default function ArticleCategorySection({
  title,
  description,
  articles,
}) {
  if (!articles.length) return null;

  return (
    <section className="container py-16">
      <header className="mb-10">
        <h1 className="text-4xl font-semibold">{title}</h1>

        <p className="mt-3 text-zinc-400">{description}</p>
      </header>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.slug} article={article} />
        ))}
      </div>
    </section>
  );
}

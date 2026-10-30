import ArticleCard from "../../cards/ArticleCard";

export default function RelatedArticles({ articles }) {
  if (!articles.length) return null;

  return (
    <section className="mt-20 border-t pt-12">
      <h2 className="text-2xl font-semibold mb-8 tracking-tight text-orange-200">
        Related Articles
      </h2>

      <div className="grid gap-8 md:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
}

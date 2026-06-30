import ArticleCard from "../../cards/ArticleCard";

export default function RelatedArticles({ articles }) {
  if (!articles.length) return null;

  return (
    <section className="mt-20 border-t pt-10">
      <h3 className="text-2xl font-semibold mb-6">Related Articles</h3>

      <div className="grid gap-6 md:grid-cols-3">
        {articles.map((article) => (
          <ArticleCard key={article.id} article={article} />
        ))}
      </div>
    </section>
  );
}

export default function ArticleHeader({
  title,
  category,
  excerpt,
  author,
  publishedAt,
  readTime,
}) {
  const formattedDate = new Date(`${publishedAt}T12:00:00`).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    },
  );

  return (
    <header className="mt-6 mb-12">
      <span className="inline-block rounded-full border border-orange-800/50 bg-orange-950/40 px-3 py-1 text-sm font-medium text-orange-200">
        {category}
      </span>

      <h1 className="mt-4 text-4xl font-bold leading-tight tracking-tight text-neutral-50">
        {title}
      </h1>

      <p className="mt-4 text-xl leading-8 text-neutral-300">{excerpt}</p>

      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-neutral-500">
        <span>{typeof author === "object" ? author?.name : author}</span>

        <span>•</span>

        <span>{formattedDate}</span>

        <span>•</span>

        <span>{readTime}</span>
      </div>
    </header>
  );
}

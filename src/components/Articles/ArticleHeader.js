export default function ArticleHeader({
  title,
  category,
  excerpt,
  author,
  publishedAt,
  readTime,
}) {
  const formattedDate = new Date(publishedAt).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="mb-12">
      <span className="inline-block rounded-full bg-gray-100 px-3 py-1 text-sm font-medium text-gray-700">
        {category}
      </span>

      <h1 className="mt-4 text-4xl font-bold leading-tight text-gray-100">
        {title}
      </h1>

      <p className="mt-4 text-xl leading-8 text-gray-600">{excerpt}</p>

      <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-gray-500">
        <span>{typeof author === "object" ? author?.name : author}</span>

        <span>•</span>

        <span>{formattedDate}</span>

        <span>•</span>

        <span>{readTime}</span>
      </div>
    </header>
  );
}

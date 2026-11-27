import Link from "next/link";

export default function CollectionSection({
  title,
  collections,
  basePath = "/buying-guides",
  linkLabel = "Explore guides",
}) {
  if (!collections?.length) return null;

  return (
    <section className="container mb-16">
      <h2 className="text-2xl md:text-3xl font-semibold text-orange-200 mb-6">
        {title}
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {collections.map((collection) => (
          <Link
            key={collection.slug}
            href={`${basePath}/${collection.slug}`}
            className="group block rounded-lg border border-zinc-800 p-6 transition-colors duration-200 hover:border-amber-200"
          >
            <h3 className="text-lg font-semibold text-zinc-100 group-hover:text-orange-200 transition-colors">
              {collection.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-zinc-400">
              {collection.description}
            </p>

            <span className="inline-block mt-5 text-sm text-orange-200">
              {linkLabel} &rarr;
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}

import Link from "next/link";
import Image from "next/image";

export default function ArticleCard({ article, sizes }) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      aria-label={`Read article: ${article.title}`}
      className="group block rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 transition hover:border-zinc-700 hover:bg-zinc-900"
    >
      {/* IMAGE */}
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={article.image}
          alt={article.alt ?? ""}
          fill
          sizes={
            sizes ?? "(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          }
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* CONTENT */}
      <div className="p-4">
        {/* CATEGORY */}
        <p className="text-[10px] uppercase tracking-widest text-orange-200">
          {article.category}
        </p>

        {/* TITLE */}
        <h3 className="mt-1 text-sm font-medium text-white leading-snug line-clamp-2">
          {article.title}
        </h3>

        {/* META */}
        <div className="mt-2 flex items-center justify-between text-xs text-zinc-600">
          <span>{article.readTime}</span>
        </div>
      </div>
    </Link>
  );
}

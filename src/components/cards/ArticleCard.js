import Link from "next/link";
import Image from "next/image";

export default function ArticleCard({ article }) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group block rounded-xl overflow-hidden border border-zinc-800 bg-zinc-950 hover:bg-zinc-900 transition"
    >
      {/* IMAGE */}
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
      </div>

      {/* CONTENT */}
      <div className="p-4">
        {/* CATEGORY */}
        <p className="text-[10px] uppercase tracking-widest text-zinc-500">
          {article.category}
        </p>

        {/* TITLE */}
        <h4 className="mt-1 text-sm font-medium text-white leading-snug line-clamp-2">
          {article.title}
        </h4>

        {/* META */}
        <p className="mt-2 text-xs text-zinc-600">{article.readTime}</p>
      </div>
    </Link>
  );
}

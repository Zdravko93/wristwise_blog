import Link from "next/link";
import Image from "next/image";

export default function FeaturedArticleCard({ article }) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group block rounded-2xl overflow-hidden border border-zinc-800 bg-zinc-950"
    >
      {/* IMAGE */}
      <div className="relative aspect-video overflow-hidden">
        <Image
          src={article.image}
          alt={article.title}
          fill
          sizes="(max-width: 1023px) 100vw, 66vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* dark overlay for readability */}
        <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/20 to-transparent" />
      </div>

      {/* CONTENT */}
      <div className="p-6">
        {/* CATEGORY */}
        <p className="text-xs uppercase tracking-widest text-zinc-400">
          {article.category}
        </p>

        {/* TITLE */}
        <h3 className="mt-2 text-2xl font-semibold text-white leading-snug">
          {article.title}
        </h3>

        {/* EXCERPT */}
        <p className="mt-3 text-zinc-400 text-sm leading-relaxed">
          {article.excerpt}
        </p>

        {/* META */}
        <p className="mt-4 text-xs text-zinc-500">{article.readTime}</p>
      </div>
    </Link>
  );
}

import Link from "next/link";
import Image from "next/image";

export default function LatestArticleItem({ article }) {
  return (
    <Link
      href={`/articles/${article.slug}`}
      className="group flex flex-col h-full rounded-2xl border border-zinc-800 bg-zinc-950 overflow-hidden transition hover:border-zinc-700"
    >
      {/* IMAGE */}

      <div className="relative w-full aspect-video shrink-0 overflow-hidden bg-zinc-900">
        <Image
          src={article.image}
          alt={article.title}
          sizes="(max-width: 767px) 100vw, 50vw"
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
        />
      </div>

      {/* CONTENT */}

      <div className="flex flex-col flex-1 p-5 md:p-6">
        <p className="text-xs uppercase tracking-widest text-orange-200">
          {article.category}
        </p>

        <h3 className="mt-2 text-xl font-semibold text-white group-hover:text-zinc-200 transition">
          {article.title}
        </h3>

        <p className="mt-3 text-zinc-400 leading-relaxed">{article.excerpt}</p>

        <div className="mt-auto pt-5">
          <div className="flex items-center gap-4 text-sm text-zinc-500">
            <span>{article.readTime}</span>
            <span>•</span>
            <span>{article.publishedAt}</span>
          </div>

          <span className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-white">
            Read article
            <span className="transition group-hover:translate-x-1">&rarr;</span>
          </span>
        </div>
      </div>
    </Link>
  );
}

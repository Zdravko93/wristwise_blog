import Link from "next/link";
import Image from "next/image";

export default function BrandCard({ brand }) {
  return (
    <Link
      href={`/brands/${brand.slug}`}
      className="group relative overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950"
    >
      {/* IMAGE */}
      <div className="relative aspect-[4/5]">
        <Image
          src={brand.image}
          alt={brand.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* DARK OVERLAY */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
      </div>

      {/* TEXT CONTENT */}
      <div className="absolute bottom-0 p-4">
        <h3 className="text-white text-lg font-semibold">{brand.name}</h3>

        <p className="text-zinc-300 text-xs mt-1 line-clamp-2">
          {brand.summary}
        </p>

        <span className="inline-block mt-3 text-xs text-orange-200 group-hover:text-orange-100 transition">
          Explore &rarr;
        </span>
      </div>
    </Link>
  );
}

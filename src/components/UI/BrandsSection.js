import Link from "next/link";
import Image from "next/image";

export default function BrandsSection({ brands }) {
  if (!brands?.length) return null;

  return (
    <section className="container mb-16">
      <h2 className="text-2xl md:text-3xl font-semibold text-orange-200 mb-6">
        Explore Watch Brands
      </h2>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {brands.map((brand) => (
          <Link
            key={brand.slug}
            href={`/brands/${brand.slug}`}
            aria-label={`Explore ${brand.name} watches`}
            className="group block rounded-lg overflow-hidden border border-zinc-800 transition-colors duration-200 hover:border-amber-200"
          >
            {/* BRAND IMAGE */}
            <div className="relative aspect-video overflow-hidden">
              <Image
                src={brand.image}
                alt={`${brand.name} watches`}
                fill
                sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>

            {/* BRAND CONTENT */}
            <div className="p-6">
              <h3 className="text-lg font-semibold text-zinc-100 group-hover:text-orange-200 transition-colors">
                {brand.name}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-zinc-400">
                {brand.summary}
              </p>

              <span className="inline-block mt-5 text-sm text-orange-200">
                Explore brand &rarr;
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative flex items-center justify-center min-h-[90vh] bg-zinc-950 text-white overflow-hidden">
      {/* Background glow / effect */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,215,120,0.12),transparent_60%)]" />

      <div className="container relative z-10 grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT SIDE - TEXT */}
        <div>
          {/* Brand */}
          <p className="text-sm tracking-[0.3em] uppercase text-orange-200 mb-4">
            Wristwise
          </p>

          {/* Main heading */}
          <h1 className="text-4xl md:text-6xl font-semibold leading-tight">
            Better watches. <br />
            Less nonsense.
          </h1>

          {/* Subheading */}
          <p className="mt-6 text-zinc-300 text-lg leading-relaxed max-w-md">
            Honest watch reviews, buying guides, and recommendations for
            everyday people who just want a good watch - without the hype.
          </p>

          {/* Buttons */}
          <div className="mt-8 flex gap-4">
            <Link
              href="/guides"
              className="inline-flex items-center px-6 py-3 rounded-full bg-orange-200 text-black font-medium hover:bg-orange-300 transition"
            >
              Explore Guides
            </Link>

            <Link
              href="/reviews"
              className="inline-flex items-center px-6 py-3 rounded-full border border-zinc-700 text-white hover:border-zinc-400 transition"
            >
              Browse Reviews
            </Link>
          </div>

          {/* Trust line */}
          <p className="mt-6 text-xs text-zinc-500">
            No hype. No luxury bias. Just real-world watch advice.
          </p>
        </div>

        {/* RIGHT SIDE - IMAGE */}
        <div className="relative">
          {/* Glow behind image */}
          <div className="absolute inset-0 bg-white/5 blur-3xl rounded-full" />

          {/* Image container */}
          <div className="relative aspect-4/5 rounded-3xl overflow-hidden border border-zinc-800 bg-zinc-900 flex items-center justify-center">
            <Image
              src="/seiko_hero.jpg"
              alt="Wristwatch close-up"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

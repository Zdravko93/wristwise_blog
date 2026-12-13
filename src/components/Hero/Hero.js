import Link from "next/link";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="relative flex items-center justify-center min-h-[90vh] bg-zinc-950 text-white overflow-hidden">
      {/* Background glow / effect */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,215,120,0.12),transparent_60%)]"
      />

      <div className="container relative z-10 grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT SIDE - TEXT */}
        <div>
          {/* Brand */}
          {/* <p className="text-sm tracking-[0.3em] uppercase text-orange-200 mb-4 mt-6 md:mt-0">
            Wristwise
          </p> */}
          <p className="text-[11px] sm:text-xs tracking-[0.25em] uppercase text-orange-200 mb-4 mt-6 md:mt-0">
            Wristwise
          </p>

          {/* Main heading */}
          <h1 className="text-[2rem] sm:text-4xl md:text-5xl lg:text-6xl font-semibold leading-[1.1] tracking-tight">
            Better watches. <br />
            Less nonsense.
          </h1>

          {/* Subheading */}
          <p className="mt-5 md:mt-6 text-[15px] sm:text-base lg:text-lg text-zinc-300 leading-relaxed max-w-md">
            Honest watch reviews, buying guides, and recommendations for
            everyday people who just want a good watch - without the hype.
          </p>

          {/* Buttons */}
          <div className="mt-7 md:mt-8 flex flex-col min-[700px]:flex-row gap-3 sm:gap-4 items-stretch min-[700px]:items-center">
            <Link
              href="/buying-guides"
              className="inline-flex shrink-0 whitespace-nowrap justify-center items-center w-full min-[700px]:w-auto px-5 py-2.5 sm:px-6 sm:py-3 rounded-full bg-orange-200 text-black text-sm sm:text-base font-medium hover:bg-orange-300 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-200 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              Explore Guides
            </Link>

            <Link
              href="/reviews"
              className="inline-flex shrink-0 whitespace-nowrap justify-center items-center w-full min-[700px]:w-auto px-5 py-2.5 sm:px-6 sm:py-3 rounded-full border border-zinc-700 text-white text-sm sm:text-base hover:border-zinc-400 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-200 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              Browse Reviews
            </Link>
          </div>

          {/* Trust line */}
          <p className="mt-5 md:mt-6 text-[11px] sm:text-xs text-zinc-500">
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
              src="/seiko_hero.webp"
              alt="Close-up photograph of a Seiko wristwatch"
              fill
              preload
              sizes="(max-width: 767px) 100vw, 50vw"
              className="object-cover transition-transform duration-700 hover:scale-105
                         motion-reduce:transition-none motion-reduce:hover:scale-100"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

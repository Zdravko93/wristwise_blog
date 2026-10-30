import ClosingCTA from "../../components/UI/ClosingCTA";

import ValuesSection from "@/components/UI/ValuesSection";

export const metadata = {
  title: "About | Wristwise",
  description:
    "Learn what Wristwise is about, who's behind it, and why we're focused on honest watch advice without the hype.",
};

export default function AboutPage() {
  return (
    <main className="bg-zinc-950 text-white">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,215,120,0.10),transparent_60%)]" />

        <div className="relative z-10 mx-auto w-full max-w-6xl px-6 py-24 md:py-32">
          <div className="max-w-3xl">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-orange-200">
              About Wristwise
            </p>

            <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
              Better watches.
              <br />
              Less nonsense.
            </h1>

            <p className="mt-6 max-w-2xl text-lg leading-relaxed text-zinc-300">
              A watch blog built around one simple idea: helping you make better
              watch decisions without the hype.
            </p>
          </div>
        </div>
      </section>

      {/* WHO'S BEHIND WRISTWISE */}
      <section className="border-t border-zinc-900">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm uppercase tracking-[0.25em] text-orange-200">
              The person behind it
            </p>

            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              Who&apos;s behind Wristwise?
            </h2>

            <div className="mt-10 text-lg leading-relaxed text-zinc-300">
              <p className="text-2xl font-medium text-white">Just me.</p>

              <p className="mt-6">
                Wristwise is currently a one-person project. I&apos;m the one
                researching the watches, writing the articles, comparing the
                options, and trying to make sense of all the information out
                there.
              </p>

              <p className="mt-6">
                I&apos;m not here to pretend I know everything about watches.
                Instead, I want to be honest about what I know, what I
                don&apos;t, and how I arrive at my conclusions.
              </p>

              <p className="mt-6">
                If I get something wrong, I&apos;ll correct it. If something is
                subjective, I&apos;ll tell you. If two watches are genuinely
                difficult to compare, I&apos;ll explain why instead of
                pretending there&apos;s an obvious answer.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT IS WRISTWISE */}
      <section className="bg-zinc-900/40">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm uppercase tracking-[0.25em] text-orange-200">
              The idea
            </p>

            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              What is Wristwise about?
            </h2>

            <h3 className="mt-10 text-2xl font-medium text-white">
              Helping you find the right watch for you.
            </h3>

            <div className="mt-6 space-y-6 text-lg leading-relaxed text-zinc-300">
              <p>
                Not the most expensive watch. Not the most prestigious brand.
                Not whatever happens to be getting the most attention right now.
              </p>

              <p>The right watch.</p>

              <p>
                That means looking at things that actually matter when you wear
                a watch every day - quality, design, reliability,
                specifications, value, your personal preferences, and, of
                course, your budget.
              </p>

              <p>
                Because a $500 watch can be the right choice for one person,
                while a $5,000 watch can be completely wrong for another.
              </p>

              <p className="text-xl font-medium text-white">
                There&apos;s no universal &quot;best watch.&quot;
              </p>

              <p>There is only the watch that makes the most sense for you.</p>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <ValuesSection />

      {/* COMMUNITY */}
      <section className="bg-zinc-900/40">
        <div className="mx-auto w-full max-w-6xl px-6 py-20 md:py-28">
          <div className="mx-auto max-w-3xl">
            <p className="text-sm uppercase tracking-[0.25em] text-orange-200">
              What&apos;s next
            </p>

            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              More than just watches.
            </h2>

            <div className="mt-8 space-y-6 text-lg leading-relaxed text-zinc-300">
              <p>For now, Wristwise is a blog.</p>

              <p>
                But I&apos;d like it to become a place where people can talk
                about watches without feeling like they need to prove how much
                they know.
              </p>

              <p>
                Ask questions. Share experiences. Agree. Disagree. Find
                something you love.
              </p>

              <p>
                Maybe that eventually becomes a bigger community. Maybe it
                becomes something more.
              </p>

              <p>We&apos;ll see.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <ClosingCTA />
    </main>
  );
}

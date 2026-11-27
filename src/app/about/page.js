import ClosingCTA from "@/components/UI/ClosingCTA";
import ValuesSection from "@/components/UI/ValuesSection";

export const metadata = {
  title: "About",
  description:
    "Discover what Wristwise is about, what you can find on the website, and why we're focused on independent watch content and honest advice without the hype.",
};

export default function AboutPage() {
  return (
    <div className="bg-zinc-950 text-white">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,215,120,0.10),transparent_60%)]" />

        <div className="container relative z-10 pt-20 mb-16">
          <header className="max-w-3xl mt-20 mb-14">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-orange-200">
              About Wristwise
            </p>

            <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
              Better watches.
              <br />
              Less nonsense.
            </h1>

            <p className="mt-5 max-w-2xl text-zinc-300 md:text-lg leading-relaxed">
              A watch blog built around one simple idea: helping you make better
              watch decisions without the hype.
            </p>
          </header>
        </div>
      </section>

      {/* WHAT IS WRISTWISE */}
      <section className="container mb-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm uppercase tracking-[0.25em] text-orange-200">
            The website
          </p>

          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
            What is Wristwise?
          </h2>

          <div className="mt-8 space-y-6 text-lg leading-relaxed text-zinc-300">
            <p>
              Wristwise is an independent watch blog created to make the world
              of watches a little easier to navigate.
            </p>

            <p>
              Whether you're looking for your first automatic watch, researching
              a particular model, comparing different brands, or simply trying
              to understand how watches work, the goal is to provide useful
              information without unnecessary complexity or marketing hype.
            </p>

            <p>
              The website brings together several types of content, each
              designed to help you understand watches from a different
              perspective.
            </p>
          </div>

          <div className="mt-10 space-y-8">
            <article>
              <h3 className="text-xl font-semibold text-white">
                Watch Reviews
              </h3>

              <p className="mt-3 leading-relaxed text-zinc-400">
                In-depth looks at individual watches, their features, everyday
                performance, strengths, and limitations.
              </p>
            </article>

            <article>
              <h3 className="text-xl font-semibold text-white">
                Buying Guides
              </h3>

              <p className="mt-3 leading-relaxed text-zinc-400">
                Practical recommendations to help you find watches that make
                sense for your budget, preferences, and needs.
              </p>
            </article>

            <article>
              <h3 className="text-xl font-semibold text-white">Comparisons</h3>

              <p className="mt-3 leading-relaxed text-zinc-400">
                A closer look at different watches, brands, and technologies to
                help you understand their differences.
              </p>
            </article>

            <article>
              <h3 className="text-xl font-semibold text-white">
                Learn About Watches
              </h3>

              <p className="mt-3 leading-relaxed text-zinc-400">
                Explanations of movements, specifications, materials, and other
                topics that make choosing and understanding watches easier.
              </p>
            </article>
          </div>

          <div className="mt-10 space-y-6 text-lg leading-relaxed text-zinc-300">
            <p>
              The idea isn't to tell you what to buy or convince you that one
              watch is better than everything else.
            </p>

            <p className="font-medium text-white">
              It's to give you the information and perspective needed to make
              your own decision.
            </p>
          </div>
        </div>
      </section>

      {/* THE PROJECT */}
      <section className="container mb-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm uppercase tracking-[0.25em] text-orange-200 mt-16">
            The project
          </p>

          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
            An independent project, built by one watch enthusiast.
          </h2>

          <div className="mt-8 space-y-6 text-lg leading-relaxed text-zinc-300">
            <p>
              Wristwise is an independently run, one-person project. I'm
              responsible for researching watches, writing articles, comparing
              different options, and trying to make sense of all the information
              out there.
            </p>

            <p>
              I'm not here to pretend I know everything about watches. Instead,
              I want to be honest about what I know, what I don't, and how I
              arrive at my conclusions.
            </p>

            <p>
              If I get something wrong, I'll correct it. If something is
              subjective, I'll tell you. And if two watches are genuinely
              difficult to compare, I'll explain why instead of pretending
              there's an obvious answer.
            </p>
          </div>
        </div>
      </section>

      {/* THE PHILOSOPHY */}
      <section className="container mb-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm uppercase tracking-[0.25em] text-orange-200 mt-16">
            The philosophy
          </p>

          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
            Helping you find the right watch for you.
          </h2>

          <div className="mt-8 space-y-6 text-lg leading-relaxed text-zinc-300">
            <p>
              Not the most expensive watch. Not the most prestigious brand. Not
              whatever happens to be getting the most attention right now.
            </p>

            <p className="text-xl font-medium text-white">
              Just the right watch for you.
            </p>

            <p>
              That means looking at the things that actually matter: quality,
              design, reliability, specifications, value, personal preferences,
              and, of course, your budget.
            </p>

            <p>
              Because a $500 watch can be the right choice for one person, while
              a $5,000 watch can be completely wrong for another.
            </p>

            <p className="text-xl font-medium text-white">
              There's no universal "best watch."
            </p>

            <p>
              The goal is to help you understand your options and decide which
              watch makes the most sense for you.
            </p>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <ValuesSection />

      {/* THE FUTURE */}
      <section className="container mb-16">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm uppercase tracking-[0.25em] text-orange-200 mt-16">
            What's next
          </p>

          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
            More than just watches.
          </h2>

          <div className="mt-8 space-y-6 text-lg leading-relaxed text-zinc-300">
            <p>
              For now, Wristwise is focused on articles, reviews, buying guides,
              and comparisons.
            </p>

            <p>
              But I'd eventually like to create a place where watch enthusiasts
              can exchange experiences, ask questions, share opinions, and
              discover watches together.
            </p>

            <p>
              No pressure to know everything. No need to prove anything. Just
              people who enjoy watches and want to talk about them.
            </p>

            <p>That's something I'd love to build one day.</p>
          </div>
        </div>
      </section>

      {/* CLOSING CTA */}
      <ClosingCTA />
    </div>
  );
}

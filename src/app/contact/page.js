import ContactForm from "@/components/UI/ContactForm";
import ClosingCTA from "../../components/UI/ClosingCTA";

export const metadata = {
  title: "Contact | Wristwise",
  description:
    "Have a question, found something that needs correcting, or just want to talk watches? Get in touch with Wristwise.",
};

export default function ContactPage() {
  return (
    <main className="bg-zinc-950 text-white">
      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,215,120,0.10),transparent_60%)]" />

        <div className="container relative z-10 pt-20 mb-16">
          <header className="max-w-3xl mt-20 mb-14">
            <p className="mb-4 text-sm uppercase tracking-[0.3em] text-orange-200">
              Get in touch
            </p>

            <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
              Have something to say?
            </h1>

            <p className="mt-5 max-w-2xl text-zinc-300 md:text-lg leading-relaxed">
              Have a question, spotted something that doesn&apos;t look right,
              or just want to talk watches? I&apos;d like to hear from you.
            </p>
          </header>
        </div>
      </section>

      {/* CONTACT CONTENT */}
      <section className="border-t border-zinc-900 pt-16">
        <div className="container py-20 md:py-28">
          <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr]">
            {/* LEFT SIDE */}
            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-orange-200">
                Before you write
              </p>

              <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
                What can you contact me about?
              </h2>

              <div className="mt-8 space-y-8 text-zinc-300">
                <div>
                  <h3 className="text-lg font-medium text-white">
                    Something on the site
                  </h3>

                  <p className="mt-2 leading-relaxed">
                    Spotted an error, outdated information, or something that
                    could be explained more clearly? I&apos;d appreciate you
                    letting me know.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-white">
                    A watch or buying question
                  </h3>

                  <p className="mt-2 leading-relaxed">
                    Stuck between a few options or simply don&apos;t know where
                    to start? Feel free to ask. A good question might even
                    become a future article.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-white">Feedback</h3>

                  <p className="mt-2 leading-relaxed">
                    Something you like? Something you don&apos;t? I&apos;d
                    rather hear about it than guess.
                  </p>
                </div>

                <div>
                  <h3 className="text-lg font-medium text-white">
                    Just want to say hello?
                  </h3>

                  <p className="mt-2 leading-relaxed">
                    That&apos;s fine too. Wristwise is an independent project,
                    and I&apos;d like to hear from the people reading it.
                  </p>
                </div>
              </div>
            </div>

            {/* RIGHT SIDE - FORM */}
            <div>
              <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-6 md:p-8">
                <h2 className="text-2xl font-semibold">Send me a message</h2>

                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  I&apos;ll do my best to read and respond when I can.
                </p>

                <ContactForm />

                <p className="mt-6 text-xs leading-relaxed text-zinc-500">
                  Your message will only be used to respond to your enquiry. It
                  won&apos;t automatically add you to the Wristwise newsletter.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DIRECT EMAIL */}
      <section className="bg-zinc-900/40 pt-16">
        <div className="container py-20 md:py-24">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm uppercase tracking-[0.25em] text-orange-200">
              Prefer email?
            </p>

            <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
              You can reach me directly.
            </h2>

            <p className="mt-5 text-lg leading-relaxed text-zinc-400">
              If you&apos;d rather use your own email client, that works too.
            </p>

            <a
              href="mailto:wristwise@proton.me"
              className="mt-8 inline-flex rounded-full border border-zinc-700 px-6 py-3 font-medium text-white transition hover:border-orange-200 hover:text-orange-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-orange-200 focus-visible:ring-offset-2 focus-visible:ring-offset-zinc-950"
            >
              wristwise@proton.me
            </a>
          </div>
        </div>
      </section>

      {/* CLOSING */}
      <ClosingCTA />
    </main>
  );
}

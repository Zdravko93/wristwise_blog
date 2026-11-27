"use client";

import { useEffect, useRef, useState } from "react";

const values = [
  {
    title: "Transparency",
    text: "No hidden agenda and no pretending that every watch is amazing. I'll aim to separate facts from opinions and explain the reasoning behind my recommendations.",
  },
  {
    title: "Trust",
    text: "Trust isn't something I expect you to give me just because I run a watch website. It's something I want to earn through honest content, consistency, and accountability.",
  },
  {
    title: "Clarity",
    text: "The watch world can get confusing quickly. I'll do my best to explain technical details, simplify complicated topics, and make useful information easier to understand.",
  },
];

export default function ValuesSection() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="border-t border-zinc-900">
      <div className="container py-20 md:py-28">
        <div className="mx-auto max-w-3xl">
          <p className="text-sm uppercase tracking-[0.25em] text-orange-200 mt-16">
            The principles
          </p>

          <h2 className="mt-3 text-3xl font-semibold md:text-4xl">
            What I care about
          </h2>
        </div>

        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
          {values.map((value, index) => (
            <article
              key={value.title}
              className={`rounded-2xl border border-zinc-800 bg-zinc-950 p-8
                transition-all duration-700 ease-out
                hover:-translate-y-1 hover:border-orange-200/30
                ${
                  visible
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
              style={{
                transitionDelay: `${index * 120}ms`,
              }}
            >
              <h3 className="text-xl font-semibold text-white">
                {value.title}
              </h3>

              <p className="mt-4 leading-relaxed text-zinc-400">{value.text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

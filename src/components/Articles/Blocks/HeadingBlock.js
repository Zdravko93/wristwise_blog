import slugify from "@/lib/articles/slugify";

export default function HeadingBlock({ block }) {
  const text = block?.text;

  if (!text) return null;

  const level = Math.min(Math.max(block?.level || 2, 1), 6);

  const id = slugify(text);
  const Heading = `h${level}`;

  const headingStyles = {
    1: "mt-10 scroll-mt-28 text-4xl font-bold tracking-tight",
    2: "mt-10 scroll-mt-28 text-3xl font-semibold tracking-tight",
    3: "mt-8 scroll-mt-28 text-2xl font-semibold tracking-tight",
    4: "mt-6 scroll-mt-28 text-xl font-semibold tracking-tight",
    5: "mt-5 scroll-mt-28 text-lg font-semibold tracking-tight",
    6: "mt-4 scroll-mt-28 text-base font-semibold tracking-tight",
  };

  return (
    <Heading id={id} className={`${headingStyles[level]} text-neutral-100`}>
      {text}
    </Heading>
  );
}

import slugify from "@/lib/articles/slugify";

export default function HeadingBlock({ block }) {
  const text = block?.text;

  if (!text) return null;

  const id = slugify(text);

  return (
    <h2
      id={id}
      className="mt-10 scroll-mt-28 text-3xl font-semibold text-gray-900 tracking-tight"
    >
      {text}
    </h2>
  );
}

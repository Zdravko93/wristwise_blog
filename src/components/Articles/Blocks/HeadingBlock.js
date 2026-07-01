export default function HeadingBlock({ block }) {
  const text = block?.text;

  if (!text) return null;

  const id = text
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\w-]/g, "");

  return (
    <h2
      id={id}
      className="mt-10 scroll-mt-24 text-2xl font-semibold text-gray-900"
    >
      {text}
    </h2>
  );
}

export default function QuoteBlock({ block }) {
  const { text, author } = block;

  if (!text) return null;

  return (
    <figure className="my-10 border-l-4 border-neutral-600 pl-6">
      <blockquote className="text-xl italic text-neutral-100">
        <p>{`"${text}"`}</p>
      </blockquote>

      {author && (
        <figcaption className="mt-4 text-sm text-neutral-400">
          - {author}
        </figcaption>
      )}
    </figure>
  );
}

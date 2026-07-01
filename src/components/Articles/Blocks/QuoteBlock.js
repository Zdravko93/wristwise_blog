export default function QuoteBlock({ block }) {
  const { text, author } = block;

  if (!text) return null;

  return (
    <figure className="my-10 border-l-4 border-gray-300 pl-6">
      <blockquote className="text-xl italic text-gray-800">
        <p>{`"${text}"`}</p>
      </blockquote>

      {author && (
        <figcaption className="mt-4 text-sm text-gray-500">
          - {author}
        </figcaption>
      )}
    </figure>
  );
}

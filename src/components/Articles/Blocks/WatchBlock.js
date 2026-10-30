import Image from "next/image";
import ArticleContent from "../ArticleContent";

function formatSpecLabel(key) {
  return key
    .replace(/([a-z])([A-Z])/g, "$1 $2")
    .replace(/^./, (char) => char.toUpperCase());
}

export default function WatchBlock({ block }) {
  const { name, model, image, blocks = [], specs, level = 3 } = block;

  if (!name || !image) return null;

  const headingLevel = Math.min(Math.max(level, 2), 6);
  const Heading = `h${headingLevel}`;

  return (
    <section className="my-16">
      <Heading className="mb-6 text-2xl font-semibold text-neutral-100 tracking-tight">
        {name}
      </Heading>

      {image && (
        <figure className="mb-8">
          <Image
            src={image}
            alt={name}
            width={1200}
            height={800}
            sizes="(max-width: 768px) calc(100vw - 2rem), 650px"
            className="mx-auto h-auto w-full max-w-[650px] rounded-lg object-contain shadow-sm"
          />
        </figure>
      )}

      {model && (
        <p className="mb-6 text-sm font-medium uppercase tracking-wide text-neutral-400">
          {model}
        </p>
      )}

      {blocks && blocks.length > 0 && <ArticleContent blocks={blocks} />}

      {specs && Object.keys(specs).length > 0 && (
        <div className="mt-8 overflow-x-auto">
          <table className="min-w-full overflow-hidden rounded-lg border border-neutral-700 bg-neutral-900">
            <tbody>
              {Object.entries(specs).map(([key, value], index) => (
                <tr
                  key={key}
                  className={`border-t border-neutral-700 first:border-t-0 ${
                    index % 2 === 0 ? "bg-neutral-900" : "bg-neutral-800/50"
                  }`}
                >
                  <th className="w-1/2 px-4 py-3 text-left text-sm font-semibold text-neutral-100">
                    {formatSpecLabel(key)}
                  </th>

                  <td className="px-4 py-3 text-sm text-neutral-300">
                    {value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

import Image from "next/image";

export default function ArticleContent({ blocks }) {
  return (
    <div className="prose prose-lg max-w-none">
      {blocks.map((block, index) => {
        switch (block.type) {
          case "heading":
            return (
              <h2
                key={index}
                className="mt-10 text-2xl font-semibold text-gray-900"
              >
                {block.text}
              </h2>
            );

          case "paragraph":
            return (
              <p key={index} className="mt-5 text-lg leading-8 text-gray-700">
                {block.text}
              </p>
            );
          case "image":
            return (
              <figure key={index} className="my-12">
                <Image
                  src={block.src}
                  alt={block.alt}
                  width={1200}
                  height={800}
                  className="rounded-lg object-cover"
                />

                {block.caption && (
                  <figcaption className="mt-3 text-sm text-gray-500 italic">
                    {block.caption}
                  </figcaption>
                )}
              </figure>
            );

          default:
            return null;
        }
      })}
    </div>
  );
}

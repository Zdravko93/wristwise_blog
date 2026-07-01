import Image from "next/image";

export default function ImageBlock({ block }) {
  const { src, alt, caption } = block;

  if (!src) return null;

  return (
    <figure className="my-14">
      <Image
        src={src}
        alt={alt || "Article image"}
        width={1200}
        height={800}
        className="rounded-lg object-cover shadow-sm"
      />

      {caption && (
        <figcaption className="mt-3 text-sm italic text-gray-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

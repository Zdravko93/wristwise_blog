import Image from "next/image";

export default function ImageBlock({ block }) {
  const { src, alt, caption } = block;

  if (!src) return null;

  return (
    <figure className="my-14">
      <Image
        src={src}
        alt={alt ?? ""}
        width={1200}
        height={900}
        sizes="(max-width: 768px) 100vw, 800px"
        className="mx-auto h-auto max-h-[480px] w-full max-w-[800px] rounded-lg object-cover"
      />

      {caption && (
        <figcaption className="mt-3 text-sm italic text-neutral-500">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

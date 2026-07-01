// import Image from "next/image";

import HeadingBlock from "./Blocks/HeadingBlock";
import ParagraphBlock from "./Blocks/ParagraphBlock";
import ImageBlock from "./Blocks/ImageBlock";
import CalloutBlock from "./Blocks/CalloutBlock";
import QuoteBlock from "./Blocks/QuoteBlock";
import ListBlock from "./Blocks/ListBlock";
import TableBlock from "./Blocks/TableBlock";

const components = {
  heading: HeadingBlock,
  paragraph: ParagraphBlock,
  image: ImageBlock,
  callout: CalloutBlock,
  quote: QuoteBlock,
  list: ListBlock,
  table: TableBlock,
};

export default function ArticleContent({ blocks }) {
  return (
    <div className="prose prose-lg max-w-none prose-gray leading-relaxed">
      {blocks.map((block, index) => {
        if (!block || !block.type) return null;
        const Component = components[block.type];
        if (!Component) return null;
        return <Component key={index} block={block} />;
      })}
    </div>
  );
  // return (
  //   <div className="prose prose-lg max-w-none">
  //     {blocks.map((block, index) => {
  //       switch (block.type) {
  //         case "heading":
  //           const id = block.text
  //             .toLowerCase()
  //             .replace(/\s+/g, "-")
  //             .replace(/[^\w-]/g, "");
  //           return (
  //             <h2
  //               key={index}
  //               id={id}
  //               className="mt-10 text-2xl font-semibold text-gray-900 scroll-mt-24"
  //             >
  //               {block.text}
  //             </h2>
  //           );
  //         case "paragraph":
  //           return (
  //             <p key={index} className="mt-5 text-lg leading-8 text-gray-700">
  //               {block.text}
  //             </p>
  //           );
  //         case "image":
  //           return (
  //             <figure key={index} className="my-12">
  //               <Image
  //                 src={block.src}
  //                 alt={block.alt}
  //                 width={1200}
  //                 height={800}
  //                 className="rounded-lg object-cover"
  //               />
  //               {block.caption && (
  //                 <figcaption className="mt-3 text-sm text-gray-500 italic">
  //                   {block.caption}
  //                 </figcaption>
  //               )}
  //             </figure>
  //           );
  //         case "callout":
  //           const styles = {
  //             tip: "border-green-200 bg-green-50",
  //             warning: "border-red-200 bg-red-50",
  //             info: "border-blue-200 bg-blue-50",
  //           };
  //           return (
  //             <div
  //               key={index}
  //               className={`my-8 rounded-lg border p-5 ${styles[block.variant] || styles.info}`}
  //             >
  //               <p className="text-gray-800">{block.text}</p>
  //             </div>
  //           );
  //         default:
  //           return null;
  //       }
  //     })}
  //   </div>
  // );
}

import HeadingBlock from "./Blocks/HeadingBlock";
import ParagraphBlock from "./Blocks/ParagraphBlock";
import ImageBlock from "./Blocks/ImageBlock";
import CalloutBlock from "./Blocks/CalloutBlock";
import QuoteBlock from "./Blocks/QuoteBlock";
import ListBlock from "./Blocks/ListBlock";
import TableBlock from "./Blocks/TableBlock";
import WatchBlock from "./Blocks/WatchBlock";

const components = {
  heading: HeadingBlock,
  paragraph: ParagraphBlock,
  image: ImageBlock,
  callout: CalloutBlock,
  quote: QuoteBlock,
  list: ListBlock,
  table: TableBlock,
  watch: WatchBlock,
};

export default function ArticleContent({ blocks }) {
  if (!blocks || !Array.isArray(blocks)) return null;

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
}

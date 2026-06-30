const sizes = {
  sm: "h-10 md:h-14",
  md: "h-16 md:h-20",
  lg: "h-24 md:h-32",
};

export default function SectionSpacer({ size = "md" }) {
  return <div className={sizes[size] ?? sizes.md} aria-hidden="true" />;
}

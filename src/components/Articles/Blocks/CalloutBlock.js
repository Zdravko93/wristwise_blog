export default function CalloutBlock({ block }) {
  const { variant = "info", title, text } = block;

  const styles = {
    tip: "border-green-800/60 bg-green-950/40",
    warning: "border-red-800/60 bg-red-950/40",
    info: "border-blue-800/60 bg-blue-950/40",
  };

  return (
    <div
      className={`my-10 rounded-xl border p-6 ${
        styles[variant] || styles.info
      }`}
    >
      {title && (
        <h3 className="mb-2 font-semibold text-neutral-100">{title}</h3>
      )}

      {text && <p className="leading-7 text-neutral-300">{text}</p>}
    </div>
  );
}

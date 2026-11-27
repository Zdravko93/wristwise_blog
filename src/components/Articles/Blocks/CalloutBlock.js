export default function CalloutBlock({ block }) {
  const { variant = "info", title, text } = block;

  const styles = {
    tip: "border-green-800/60 bg-green-950/40",
    warning: "border-red-800/60 bg-red-950/40",
    info: "border-orange-800/60 bg-orange-950/20",
  };

  const titleColors = {
    tip: "text-green-300",
    warning: "text-red-300",
    info: "text-orange-200",
  };

  return (
    <div
      className={`my-10 rounded-xl border p-6 ${
        styles[variant] || styles.info
      }`}
    >
      {title && (
        <h3
          className={`mb-2 font-semibold ${titleColors[variant] || titleColors.info}`}
        >
          {title}
        </h3>
      )}

      {text && <p className="leading-7 text-neutral-300">{text}</p>}
    </div>
  );
}

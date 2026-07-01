export default function CalloutBlock({ block }) {
  const { variant = "info", title, text } = block;

  const styles = {
    tip: "border-green-200 bg-green-50",
    warning: "border-red-200 bg-red-50",
    info: "border-blue-200 bg-blue-50",
  };

  return (
    <div
      className={`my-10 rounded-xl border p-6 ${styles[variant] || styles.info}`}
    >
      {title && <h3 className="mb-2 font-semibold text-gray-800">{title}</h3>}

      {text && <p className="text-gray-700 leading-7">{text}</p>}
    </div>
  );
}

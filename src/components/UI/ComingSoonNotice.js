export default function ComingSoonNotice({ text, container = true }) {
  return (
    <section className={container ? "container mb-16" : "mb-16"}>
      <div className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2">
        <span className="h-2 w-2 rounded-full bg-amber-400" />

        <span className="text-sm text-zinc-300">More {text} coming soon</span>
      </div>
    </section>
  );
}

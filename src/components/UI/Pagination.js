export default function Pagination({
  currentPage,
  totalPages,
  onPrevious,
  onNext,
}) {
  if (totalPages <= 1) return null;

  return (
    <nav
      className="flex items-center justify-between mt-10 pt-6 border-t border-zinc-800"
      aria-label="Articles pagination"
    >
      {/* PREVIOUS */}
      <button
        type="button"
        onClick={onPrevious}
        disabled={currentPage === 0}
        aria-label="Go to previous page"
        className="
          group inline-flex items-center gap-2
          py-2
          text-sm font-medium text-zinc-400
          cursor-pointer
          transition-colors duration-200
          hover:text-orange-200
          disabled:opacity-30
          disabled:cursor-not-allowed
          disabled:hover:text-zinc-400
        "
      >
        <span
          aria-hidden="true"
          className="
            inline-block
            transition-transform duration-300 ease-in-out
            group-hover:-translate-x-1
          "
        >
          &larr;
        </span>
        Previous
      </button>

      {/* PAGE INDICATOR */}
      <div
        className="flex items-baseline gap-1.5 text-sm tabular-nums"
        aria-live="polite"
        aria-atomic="true"
      >
        <span className="font-semibold text-orange-200 text-base">
          {currentPage + 1}
        </span>

        <span className="text-zinc-600">/</span>

        <span className="text-zinc-500">{totalPages}</span>
      </div>

      {/* NEXT */}
      <button
        type="button"
        onClick={onNext}
        disabled={currentPage === totalPages - 1}
        aria-label="Go to next page"
        className="
          group inline-flex items-center gap-2
          py-2
          text-sm font-medium text-zinc-300
          cursor-pointer
          transition-colors duration-200
          hover:text-orange-200
          disabled:opacity-30
          disabled:cursor-not-allowed
          disabled:hover:text-zinc-300
        "
      >
        Next
        <span
          aria-hidden="true"
          className="
            inline-block
            transition-transform duration-300 ease-in-out
            group-hover:translate-x-1
          "
        >
          &rarr;
        </span>
      </button>
    </nav>
  );
}

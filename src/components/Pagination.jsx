const Pagination = ({ page, pages, onPageChange }) => {
  if (pages <= 1) return null;

  const hasPrev = page > 1;
  const hasNext = page < pages;

  return (
    <div className="flex items-center justify-center gap-4 mt-6">
      <button
        type="button"
        disabled={!hasPrev}
        onClick={() => onPageChange(page - 1)}
        className="px-3 py-1.5 text-sm rounded border disabled:opacity-50"
      >
        Previous
      </button>
      <span className="text-sm text-gray-600">
        Page {page} of {pages}
      </span>
      <button
        type="button"
        disabled={!hasNext}
        onClick={() => onPageChange(page + 1)}
        className="px-3 py-1.5 text-sm rounded border disabled:opacity-50"
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;


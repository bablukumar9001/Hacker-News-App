import React from 'react';

interface PaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  total: number;
  limit: number;
}

const Pagination: React.FC<PaginationProps> = ({
  currentPage,
  totalPages,
  onPageChange,
  total,
  limit,
}) => {
  // Don't render if no pages or only 1 page
  if (!totalPages || totalPages < 2) return null;

  const getPageNumbers = (): (number | '...')[] => {
    if (totalPages <= 7) {
      return Array.from({ length: totalPages }, (_, i) => i + 1);
    }
    const delta = 2;
    const pages: (number | '...')[] = [];
    const left = Math.max(2, currentPage - delta);
    const right = Math.min(totalPages - 1, currentPage + delta);
    pages.push(1);
    if (left > 2) pages.push('...');
    for (let i = left; i <= right; i++) pages.push(i);
    if (right < totalPages - 1) pages.push('...');
    pages.push(totalPages);
    return pages;
  };

  const start = (currentPage - 1) * limit + 1;
  const end = Math.min(currentPage * limit, total);

  return (
    <nav className="flex flex-col sm:flex-row items-center justify-between gap-3 mt-6 px-1" aria-label="Pagination">
      <span className="text-sm text-gray-500 order-2 sm:order-1">
        Showing <strong className="text-gray-700">{start}–{end}</strong> of{' '}
        <strong className="text-gray-700">{total}</strong> stories
      </span>

      <div className="flex items-center gap-1 order-1 sm:order-2 flex-wrap justify-center">
        <button
          onClick={() => onPageChange(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Previous page"
          className="px-3 py-1.5 text-sm font-medium border rounded-md transition-colors
            bg-white border-gray-200 text-gray-700
            hover:border-orange-400 hover:text-orange-500 hover:bg-orange-50
            disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-gray-200 disabled:hover:text-gray-400 disabled:hover:bg-white"
        >
          ← Prev
        </button>

        {getPageNumbers().map((page, idx) =>
          page === '...' ? (
            <span key={`ellipsis-${idx}`} className="px-2 text-gray-400 text-sm select-none">…</span>
          ) : (
            <button
              key={`page-${page}`}
              onClick={() => onPageChange(page as number)}
              aria-label={`Page ${page}`}
              aria-current={page === currentPage ? 'page' : undefined}
              className={`min-w-[36px] px-3 py-1.5 text-sm font-medium border rounded-md transition-colors
                ${page === currentPage
                  ? 'bg-orange-500 border-orange-500 text-white shadow-sm'
                  : 'bg-white border-gray-200 text-gray-700 hover:border-orange-400 hover:text-orange-500 hover:bg-orange-50'
                }`}
            >
              {page}
            </button>
          )
        )}

        <button
          onClick={() => onPageChange(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Next page"
          className="px-3 py-1.5 text-sm font-medium border rounded-md transition-colors
            bg-white border-gray-200 text-gray-700
            hover:border-orange-400 hover:text-orange-500 hover:bg-orange-50
            disabled:opacity-40 disabled:cursor-not-allowed disabled:hover:border-gray-200 disabled:hover:text-gray-400 disabled:hover:bg-white"
        >
          Next →
        </button>
      </div>
    </nav>
  );
};

export default Pagination;

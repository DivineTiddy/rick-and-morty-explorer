"use client";

interface PaginationControlsProps {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}

export function PaginationControls({
  page,
  totalPages,
  onPageChange,
}: PaginationControlsProps) {
  return (
    <div className="w-full mt-4 flex justify-center items-center gap-2">
      <button
        className="bg-[#6F4FF2] text-white px-4 py-2 rounded disabled:opacity-50"
        disabled={page <= 1}
        aria-label="Previous page"
        onClick={() => onPageChange(page - 1)}
      >
        Prev
      </button>
      <span>
        Page {page} of {totalPages}
      </span>
      <button
        className="bg-[#6F4FF2] text-white px-4 py-2 rounded disabled:opacity-50"
        disabled={page >= totalPages}
        aria-label="Next page"
        onClick={() => onPageChange(page + 1)}
      >
        Next
      </button>
    </div>
  );
}

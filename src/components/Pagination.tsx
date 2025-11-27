import { type PaginationProps } from "@types";

function Pagination({
  currentPage,
  totalPages,
  onChange,
  maxVisiblePages,
}: PaginationProps) {

  const paginationNumbers = []
  let startPage = Math.max(1, currentPage - Math.floor(maxVisiblePages / 2));
  let endPage = Math.min(totalPages, startPage + maxVisiblePages - 1);

  if (endPage - startPage + 1 < maxVisiblePages) {
    startPage = Math.max(1, endPage - maxVisiblePages + 1);
  }

  for (let i = startPage; i <= endPage; i++) {
    paginationNumbers.push(i)
  }

  function handlePageChange(pageNumber: number) {
    onChange(pageNumber)
  }

  function handlePrevious() {
    if (currentPage > 1) {
      onChange(currentPage - 1);
    }
  }

  function handlenext() {
    if (currentPage < totalPages) {
      onChange(currentPage + 1);
    }
  }

  return (
    <div className="pagination">
      <button
        disabled={currentPage === 1}
        onClick={handlePrevious}
      >
        previous
      </button>
      {paginationNumbers.map((pageNumber) => (
        <button
          onClick={() => handlePageChange(pageNumber)}
          key={pageNumber}>
          {pageNumber}
        </button>
      ))}
      <button
        onClick={handlenext}
        disabled={currentPage === totalPages}
      >
        next
      </button>
    </div>
  )
}

export default Pagination
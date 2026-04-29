import { getVisiblePages } from "../utils/pagination.js";

export default function SimplePagination({
  currentPage,
  onChange,
  totalPages,
  variant = "site"
}) {
  if (totalPages <= 1) {
    return null;
  }

  const pages = getVisiblePages(currentPage, totalPages);
  const baseClass = variant === "admin" ? "admin-pagination" : "pagination";

  return (
    <nav aria-label="分页导航" className={baseClass}>
      <button
        className={`${baseClass}-button`}
        disabled={currentPage <= 1}
        onClick={() => onChange(currentPage - 1)}
        type="button"
      >
        上一页
      </button>

      <div className={`${baseClass}-pages`}>
        {pages.map((item, index) =>
          item === "..." ? (
            <span className={`${baseClass}-ellipsis`} key={`ellipsis-${index}`}>
              ...
            </span>
          ) : (
            <button
              className={`${baseClass}-button ${currentPage === item ? "is-active" : ""}`}
              key={item}
              onClick={() => onChange(item)}
              type="button"
            >
              {item}
            </button>
          )
        )}
      </div>

      <button
        className={`${baseClass}-button`}
        disabled={currentPage >= totalPages}
        onClick={() => onChange(currentPage + 1)}
        type="button"
      >
        下一页
      </button>
    </nav>
  );
}

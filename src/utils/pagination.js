export function clampPage(page, totalPages) {
  const safePage = Number.isFinite(page) ? Math.trunc(page) : 1;
  return Math.min(Math.max(safePage, 1), Math.max(totalPages, 1));
}

export function getPageCount(total, pageSize) {
  return Math.max(1, Math.ceil((Number(total) || 0) / Math.max(Number(pageSize) || 1, 1)));
}

export function paginateItems(items, page, pageSize) {
  const list = Array.isArray(items) ? items : [];
  const safePageSize = Math.max(Number(pageSize) || 1, 1);
  const currentPage = Math.max(Number(page) || 1, 1);
  const start = (currentPage - 1) * safePageSize;
  return list.slice(start, start + safePageSize);
}

export function getVisiblePages(page, totalPages) {
  const current = clampPage(page, totalPages);
  const total = Math.max(totalPages, 1);

  if (total <= 7) {
    return Array.from({ length: total }, (_, index) => index + 1);
  }

  if (current <= 4) {
    return [1, 2, 3, 4, 5, "...", total];
  }

  if (current >= total - 3) {
    return [1, "...", total - 4, total - 3, total - 2, total - 1, total];
  }

  return [1, "...", current - 1, current, current + 1, "...", total];
}

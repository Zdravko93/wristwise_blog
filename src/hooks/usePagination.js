"use client";

import { useState } from "react";

export default function usePagination(items = [], itemsPerPage = 6) {
  const [currentPage, setCurrentPage] = useState(0);

  const pageSize = Math.max(1, Math.floor(itemsPerPage));
  const totalPages = Math.ceil(items.length / pageSize);

  const currentPageIndex = Math.min(currentPage, Math.max(0, totalPages - 1));

  const currentItems = items.slice(
    currentPageIndex * pageSize,
    (currentPageIndex + 1) * pageSize,
  );

  const goToPreviousPage = () => {
    setCurrentPage((page) => Math.max(0, page - 1));
  };

  const goToNextPage = () => {
    setCurrentPage((page) => Math.min(Math.max(0, totalPages - 1), page + 1));
  };

  return {
    currentPage: currentPageIndex,
    totalPages,
    currentItems,
    setCurrentPage,
    goToPreviousPage,
    goToNextPage,
  };
}

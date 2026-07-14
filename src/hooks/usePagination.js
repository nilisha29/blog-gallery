import { useEffect, useMemo, useState } from "react";

const usePagination = (blogs, pageSize = 6) => {
  const [activePage, setActivePage] = useState(1);

  useEffect(() => {
    setActivePage(1);
  }, [blogs]);

  const totalPages = Math.ceil(blogs.length / pageSize);

  const paginatedBlogs = useMemo(() => {
    const start = (activePage - 1) * pageSize;
    const end = start + pageSize;

    return blogs.slice(start, end);
  }, [blogs, activePage, pageSize]);

  return {
    paginatedBlogs,
    activePage,
    setActivePage,
    totalPages,
  };
};

export default usePagination;
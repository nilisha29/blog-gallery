import { useMemo, useState } from "react";

const useSorting = (blogs) => {
  const [sortBy, setSortBy] = useState("newest");

  const sortedBlogs = useMemo(() => {
    const sorted = [...blogs];

    sorted.sort((a, b) => {
      if (sortBy === "newest") {
        return new Date(b.date) - new Date(a.date);
      }

      return new Date(a.date) - new Date(b.date);
    });

    return sorted;
  }, [blogs, sortBy]);

  return {
    sortedBlogs,
    sortBy,
    setSortBy,
  };
};

export default useSorting;
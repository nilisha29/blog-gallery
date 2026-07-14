import { useMemo, useState } from "react";

const useFiltering = (blogs) => {
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredBlogs = useMemo(() => {
    if (selectedCategory === "All") {
      return blogs;
    }

    return blogs.filter(
      (blog) => blog.category === selectedCategory
    );
  }, [blogs, selectedCategory]);

  return {
    filteredBlogs,
    selectedCategory,
    setSelectedCategory,
  };
};

export default useFiltering;
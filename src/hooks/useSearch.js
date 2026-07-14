import { useMemo, useState } from "react";

const useSearch = (blogs) => {
  const [searchTerm, setSearchTerm] = useState("");

  const searchedBlogs = useMemo(() => {
    const search = searchTerm.toLowerCase();

    return blogs.filter((blog) => {
      return (
        blog.title.toLowerCase().includes(search) ||
        blog.author.toLowerCase().includes(search) ||
        blog.category.toLowerCase().includes(search) ||
        blog.shortDescription.toLowerCase().includes(search)
      );
    });
  }, [blogs, searchTerm]);

  return {
    searchedBlogs,
    searchTerm,
    setSearchTerm,
  };
};

export default useSearch;
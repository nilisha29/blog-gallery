import { useMemo, useState } from "react";
import { useDebouncedValue } from "@mantine/hooks";

const useSearch = (blogs) => {
  const [searchTerm, setSearchTerm] = useState("");

  // Wait 300ms after the user stops typing
  const [debouncedSearch] = useDebouncedValue(searchTerm, 300);

  const searchedBlogs = useMemo(() => {
    const search = debouncedSearch.trim().toLowerCase();

    // If search box is empty, return all blogs
    if (!search) {
      return blogs;
    }

    return blogs.filter((blog) => {
      const {
        title,
        author,
        category,
      } = blog;

      return [
        title,
        author,
        category,
      ].some((field) =>
        field.toLowerCase().includes(search)
      );
    });
  }, [blogs, debouncedSearch]);

  return {
    searchedBlogs,
    searchTerm,
    setSearchTerm,
  };
};

export default useSearch;
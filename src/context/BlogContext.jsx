import { createContext, useEffect, useState } from "react";
import { getBlogs, addBlog as addBlogService } from "../services/blogService";

export const BlogContext = createContext();

function BlogProvider({ children }) {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadBlogs();
  }, []);

  const loadBlogs = () => {
    const data = getBlogs();
    setBlogs(data);
    setLoading(false);
  };


const addBlog = (blog) => {
  addBlogService(blog);

  loadBlogs();
};

  return (
    <BlogContext.Provider
      value={{
        blogs,
        loading,
        addBlog,
        loadBlogs,
      }}
    >
      {children}
    </BlogContext.Provider>
  );
}

export default BlogProvider;
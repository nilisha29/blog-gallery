import { useEffect, useState } from "react";
import { getBlogs } from "../services/blogService";

function useBlogs() {
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const data = getBlogs();

    setBlogs(data);
    setLoading(false);
  }, []);

  return {
    blogs,
    loading,
  };
}

export default useBlogs;
import { useContext } from "react";
import { BlogContext } from "../context/BlogContext";

function useBlog() {
  return useContext(BlogContext);
}

export default useBlog;
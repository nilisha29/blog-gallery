import { blogs as defaultBlogs } from "../data/blogs";

const STORAGE_KEY = "blogs";

export const getBlogs = () => {
  const storedBlogs = localStorage.getItem(STORAGE_KEY);

  if (storedBlogs) {
    return JSON.parse(storedBlogs);
  }

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(defaultBlogs)
  );

  return defaultBlogs;
};

export const getBlogBySlug = (slug) => {
  return getBlogs().find((blog) => blog.slug === slug);
};

export const getImageBySlug = (slug) => {
  const blogs = getBlogs();

  for (const blog of blogs) {
    const image = blog.images.find(
      (img) => img.slug === slug
    );

    if (image) {
      return image;
    }
  }

  return null;
};

export const getCategories = () => {
  const blogs = getBlogs();

  return [...new Set(blogs.map((blog) => blog.category))];
};

export const addBlog = (newBlog) => {
  const blogs = getBlogs();

  blogs.unshift(newBlog);

  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(blogs)
  );
};
import { Container, Title, Text } from "@mantine/core";
import { useNavigate } from "react-router-dom";

import BlogForm from "../components/blog/BlogForm";

import { addBlog } from "../services/blogService";
import { slugify } from "../utils/slugify";


import sunset from "../assets/images/sunset.jpg";
import mountain from "../assets/images/mountain.jpg";
import { notifications } from "@mantine/notifications";

function AddBlog() {
  const navigate = useNavigate();

  const handleAddBlog = (blogData) => {
    const newBlog = {
      id: Date.now(),
      title: blogData.title,
      slug: `${slugify(blogData.title)}-${Date.now()}`,
      category: blogData.category,
      author: blogData.author,
      date: new Date().toLocaleDateString("en-CA"),
      shortDescription: blogData.shortDescription,
      content: blogData.content,
      coverImage: sunset,

      images: [
        {
          id: 1,
          title: "Gallery Image 1",
          slug: slugify("Gallery Image 1"),
          image: mountain,
          description: "Default gallery image",
        },
        {
          id: 2,
          title: "Gallery Image 2",
          slug: slugify("Gallery Image 2"),
          image: sunset,
          description: "Default gallery image",
        },
      ],
    };

    addBlog(newBlog);

notifications.show({
  title: "Success",
  message: "Blog added successfully.",
  color: "green",
  position: "top-right",
});

navigate("/blogs");
  };

  return (
      <Container size="sm" py="xl">

      <Title order={2}>
         Add Blog
      </Title>

      <Text
          c="dimmed"
          mt={5}
          mb="xl"
        >
       Fill in the details below to publish a new blog.
     </Text>

      <BlogForm onSubmit={handleAddBlog} />
    </Container>
  );
}

export default AddBlog;
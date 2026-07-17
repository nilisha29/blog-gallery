import { Modal, Text } from "@mantine/core";
import { notifications } from "@mantine/notifications";
import dayjs from "dayjs";

import BlogForm from "./BlogForm";
import useBlog from "../../hooks/useBlog";

import { slugify } from "../../utils/slugify";

import sunset from "../../assets/images/sunset.jpg";
import mountain from "../../assets/images/mountain.jpg";

function AddBlogModal({ opened, onClose }) {
  const { addBlog } = useBlog();

  const handleAddBlog = (blogData) => {
    const newBlog = {
      id: Date.now(),
      title: blogData.title,
      slug: `${slugify(blogData.title)}-${Date.now()}`,
      category: blogData.category,
      author: blogData.author,
      date: dayjs().toISOString(),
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

    onClose();
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title="Add Blog"
      centered
      size="lg"
    >
      <Text
        c="dimmed"
        mb="lg"
      >
        Fill in the details below to publish a new blog.
      </Text>

      <BlogForm onSubmit={handleAddBlog} />
    </Modal>
  );
}

export default AddBlogModal;
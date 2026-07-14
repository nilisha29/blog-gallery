import {
  Badge,
  Button,
  Container,
  Divider,
  Group,
  Image,
  Text,
  Title,
} from "@mantine/core";
import { Link, useParams } from "react-router-dom";

import GalleryGrid from "../components/gallery/GalleryGrid";
import { getBlogBySlug } from "../services/blogService";

import { formatDate } from "../utils/formatDate";
import { getCategoryColor } from "../utils/getCategoryColor";

function BlogDetails() {
  const { slug } = useParams();

  const blog = getBlogBySlug(slug);

  if (!blog) {
    return (
      <Container size="sm" py={80}>
        <Title order={2}>Blog Not Found</Title>

        <Text mt="md" c="dimmed">
          The blog you are looking for does not exist.
        </Text>

        <Button
          component={Link}
          to="/blogs"
          mt="xl"
        >
          Back to Blogs
        </Button>
      </Container>
    );
  }

  return (
    <Container size="lg" py="xl">
      {/* Category */}
      <Badge color={getCategoryColor(blog.category)}>
        {blog.category}
      </Badge>

      {/* Title */}
      <Title
        order={1}
        mt="md"
      >
        {blog.title}
      </Title>

      {/* Short Description */}
      <Text
        mt="md"
        size="lg"
        c="dimmed"
      >
        {blog.shortDescription}
      </Text>

      {/* Author & Date */}
      <Group
        gap="lg"
        mt="md"
      >
        <Text c="dimmed">
          Author: {blog.author}
        </Text>

        <Text c="dimmed">
          Published: {formatDate(blog.date)}
        </Text>
      </Group>

      {/* Cover Image */}
   <Image
  src={blog.coverImage}
  alt={blog.title}
  fit="contain"
   h={350}
   mt="xl"
  radius="md"
/>
      <Divider my="xl" />

      {/* Blog Content */}
      <Text
        size="md"
        style={{
          lineHeight: 1.9,
          whiteSpace: "pre-line",
        }}
      >
        {blog.content}
      </Text>

      <Divider my={50} />

      {/* Gallery */}
      <Title order={2}>
        Gallery
      </Title>

      <Text
        c="dimmed"
        mb="lg"
        mt={5}
      >
        Explore more images related to this blog.
      </Text>

      <GalleryGrid images={blog.images} />

      <Group
        justify="center"
        mt={50}
      >
        <Button
          component={Link}
          to="/blogs"
          variant="light"
        >
          Back to Blogs
        </Button>
      </Group>
    </Container>
  );
}

export default BlogDetails;
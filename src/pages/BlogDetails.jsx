import {
  Badge,
  Button,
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

import ContainerWrapper from "../components/shared/ContainerWrapper";

function BlogDetails() {
  const { slug } = useParams();

  const blog = getBlogBySlug(slug);

  if (!blog) {
    return (
      <ContainerWrapper>
        <Title order={2}>Blog Not Found</Title>

        <Text
          mt="md"
          c="dimmed"
        >
          The blog you are looking for does not exist.
        </Text>

        <Button
          component={Link}
          to="/blogs"
          mt="xl"
        >
          Back to Blogs
        </Button>
      </ContainerWrapper>
    );
  }

  return (
    <ContainerWrapper>

      <Badge
        color={getCategoryColor(blog.category)}
        radius="md"
        size="md"
        variant="filled"
      >
        {blog.category.toUpperCase()}
      </Badge>

      <Title
        order={1}
        mt="md"
        mb="md"
      >
        {blog.title}
      </Title>

      <Text
        size="lg"
        c="dimmed"
        mb="xl"
        lh={1.7}
      >
        {blog.shortDescription}
      </Text>

      <Group
        gap="xl"
        mb="xl"
      >
        <Text c="dimmed">
          <strong>Author:</strong> {blog.author}
        </Text>

        <Text c="dimmed">
          <strong>Published:</strong> {formatDate(blog.date)}
        </Text>
      </Group>

      <Image
        src={blog.coverImage}
        alt={blog.title}
        radius="md"
        h={450}
        fit="cover"
      />

      <Divider my="xl" />

      <Text
        size="lg"
        lh={1.9}
        style={{
          whiteSpace: "pre-line",
        }}
      >
        {blog.content}
      </Text>

      <Divider my={60} />

      <Title
        order={2}
        mb={6}
      >
        Gallery
      </Title>

      <Text
        c="dimmed"
        mb="xl"
      >
        Explore more images related to this blog.
      </Text>

      <GalleryGrid images={blog.images} />

      <Group
        justify="center"
        mt={60}
      >
        <Button
          component={Link}
          to="/blogs"
          variant="light"
          size="md"
        >
          Back to Blogs
        </Button>
      </Group>

    </ContainerWrapper>
  );
}

export default BlogDetails;
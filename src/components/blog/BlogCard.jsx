import {
  Badge,
  Button,
  Card,
  Group,
  Image,
  Text,
} from "@mantine/core";
import { Link } from "react-router-dom";

import { formatDate } from "../../utils/formatDate";
import { getCategoryColor } from "../../utils/getCategoryColor";

function BlogCard({ blog }) {
  return (
    <Card
      shadow="sm"
      padding="lg"
      radius="md"
      withBorder
      style={{
        height: "100%",
        transition: "0.2s",
         display: "flex",
        flexDirection: "column",
      }}
    >
      <Card.Section>
        <Image
          src={blog.coverImage}
          height={220}
          alt={blog.title}
        />
      </Card.Section>

      <Group justify="space-between" mt="md">
        <Badge color={getCategoryColor(blog.category)}>
          {blog.category}
        </Badge>

        <Text size="xs" c="dimmed">
          {formatDate(blog.date)}
        </Text>
      </Group>

      <Text
        fw={700}
        size="lg"
        mt="sm"
         style={{
         minHeight: 64,
  }}
      >
        {blog.title}
      </Text>

      <Text
        size="sm"
        c="dimmed"
        mt="xs"
         style={{
        minHeight: 24,
      }}
      >
        By {blog.author}
      </Text>

      <Text
      c="dimmed"
       size="sm"
       mt="xs"
      style={{
      minHeight: 95,
  }}
      >
        {blog.shortDescription}
      </Text>

      <Button
        component={Link}
        to={`/blogs/${blog.slug}`}
        fullWidth
        mt="auto"
      >
        Read More
      </Button>
    </Card>
  );
}

export default BlogCard;
import {
  Badge,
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
      component={Link}
      to={`/blogs/${blog.slug}`}
      shadow="sm"
      padding="lg"
      radius="md"
      withBorder
      style={{
        height: "100%",
        display: "flex",
        flexDirection: "column",
        textDecoration: "none",
        color: "inherit",
        cursor: "pointer",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-4px)";
        e.currentTarget.style.boxShadow =
          "0 8px 20px rgba(0,0,0,0.12)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow = "";
      }}
    >
      <Card.Section>
        <Image
          src={blog.coverImage}
          h={220}
          fit="cover"
          alt={blog.title}
        />
      </Card.Section>

      <Group
        justify="space-between"
        align="center"
        mt="md"
      >
        <Badge
          radius="md"
          color={getCategoryColor(blog.category)}
        >
          {blog.category}
        </Badge>

        <Text
          size="xs"
          c="dimmed"
          ta="right"
        >
          {formatDate(blog.date)}
        </Text>
      </Group>

      <Text
        fw={700}
        size="lg"
        mt="sm"
        style={{
          minHeight: 60,
          lineHeight: 1.4,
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
        By{" "}
        <Text
          span
          fw={500}
          c="dark"
        >
          {blog.author}
        </Text>
      </Text>

      <Text
        size="sm"
        c="dimmed"
        mt="sm"
        style={{
          minHeight: 70,
          lineHeight: 1.6,
        }}
      >
        {blog.shortDescription}
      </Text>

      <Text
        mt="auto"
        pt="lg"
        fw={600}
        size="sm"
        c="blue"
      >
        Read More →
      </Text>
    </Card>
  );
}

export default BlogCard;
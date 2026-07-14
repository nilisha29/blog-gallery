import { Button, Container, Stack, Text, Title } from "@mantine/core";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <Container size="sm" py={80}>
      <Stack align="center">
        <Title order={1}>404</Title>

        <Title order={3}>
          Page Not Found
        </Title>

        <Text c="dimmed" ta="center">
          The page you are looking for doesn't exist.
        </Text>

        <Button
          component={Link}
          to="/blogs"
        >
          Back to Blogs
        </Button>
      </Stack>
    </Container>
  );
}

export default NotFound;
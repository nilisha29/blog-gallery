import { Container, Text, ThemeIcon, Title } from "@mantine/core";
import { IconSearchOff } from "@tabler/icons-react";

function EmptyState({ title, message }) {
  return (
    <Container ta="center" py={80}>
      <ThemeIcon
        size={70}
        radius="xl"
        variant="light"
        color="gray"
        mx="auto"
        mb="md"
      >
        <IconSearchOff size={36} />
      </ThemeIcon>

      <Title order={2}>
        {title}
      </Title>

      <Text
        c="dimmed"
        mt="sm"
      >
        {message}
      </Text>
    </Container>
  );
}

export default EmptyState;
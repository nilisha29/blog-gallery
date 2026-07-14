import { Center, Stack, Text, Title } from "@mantine/core";

function ErrorState({
  title = "Something Went Wrong",
  message = "Please try again later.",
}) {
  return (
    <Center py={100}>
      <Stack align="center">
        <Title order={2} c="red">
          {title}
        </Title>

        <Text c="dimmed">
          {message}
        </Text>
      </Stack>
    </Center>
  );
}

export default ErrorState;
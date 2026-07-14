import { Container, Divider, Group, Text } from "@mantine/core";

function Footer() {
  return (
    <Container py="lg">
      <Divider mb="md" />

      <Group justify="center">
        <Text size="sm" c="dimmed">
            © 2026 Blog Gallery. 
        </Text>
      </Group>
    </Container>
  );
}

export default Footer;
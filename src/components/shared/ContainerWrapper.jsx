import { Container } from "@mantine/core";

function ContainerWrapper({
  children,
  size,
  py = "xl",
}) {
  return (
    <Container size={size} py={py}>
      {children}
    </Container>
  );
}

export default ContainerWrapper;
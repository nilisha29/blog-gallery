import { Center, Loader } from "@mantine/core";

function Loading() {
  return (
    <Center py={100}>
      <Loader size="lg" />
    </Center>
  );
}

export default Loading;
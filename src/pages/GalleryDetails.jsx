import {
  Button,
  Divider,
  Group,
  Image,
  Text,
  Title,
} from "@mantine/core";
import { Link, useParams } from "react-router-dom";

import { getImageBySlug } from "../services/blogService";
import ContainerWrapper from "../components/shared/ContainerWrapper";

function GalleryDetails() {
  const { slug } = useParams();

  const selectedImage = getImageBySlug(slug);

  if (!selectedImage) {
    return (
      <ContainerWrapper>
        <Title order={2}>
          Image Not Found
        </Title>

        <Text
          c="dimmed"
          mt="md"
        >
          The image you are looking for does not exist.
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
      <Title
        order={2}
        mb={5}
      >
        {selectedImage.title}
      </Title>

      <Text
        c="dimmed"
        mb="xl"
      >
        Explore this gallery image in full size.
      </Text>

      <Image
        src={selectedImage.image}
        alt={selectedImage.title}
        radius="md"
        h={450}
        fit="cover"
      />

      <Text
        mt="xl"
        size="lg"
        c="dimmed"
        lh={1.8}
      >
        {selectedImage.description}
      </Text>

      <Divider my="xl" />

      <Group justify="center">
        <Button
          component={Link}
          to="/blogs"
          variant="light"
          size="md"
        >
          ← Back to Blogs
        </Button>
      </Group>
    </ContainerWrapper>
  );
}

export default GalleryDetails;
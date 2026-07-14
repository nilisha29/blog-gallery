import { Container, Image, Text, Title, Button, Group } from "@mantine/core";
import { useParams } from "react-router-dom";
import { Link } from "react-router-dom";
import { getImageBySlug } from "../services/blogService";

function GalleryDetails() {
  const { slug } = useParams();


  const selectedImage = getImageBySlug(slug);
  if (!selectedImage) {
    return (

      <Container size="sm" py={80}>
  <Title order={2}>Image Not Found</Title>

  <Text c="dimmed" mt="md">
    The image you are looking for does not exist.
  </Text>

  <Button
    component={Link}
    to="/blogs"
    mt="xl"
  >
    Back to Blogs
  </Button>
</Container>
    );
  }

  return (
    <Container size="md" py="xl">
      <Title mb="lg">
        {selectedImage.title}
      </Title>

      <Image
        src={selectedImage.image}
        alt={selectedImage.title}
        radius="md"
        fit="contain"
      />

      <Text
       mt="lg"
         size="lg"
  c="dimmed"
      >
        {selectedImage.description}
      </Text>

      <Group justify="center" mt={50}>
  <Button
    component={Link}
    to="/blogs"
    variant="light"
  >
    Back to Blogs
  </Button>
</Group>

    </Container>

    
  );
}

export default GalleryDetails;
import { Button, Card, Image, Text } from "@mantine/core";
import { Link } from "react-router-dom";

function GalleryCard({ image }) {
  return (
    <Card
      shadow="sm"
      padding="md"
      radius="md"
      withBorder
    >
      <Card.Section>
        <Image
          src={image.image}
          alt={image.title}
          h={220}
        />
      </Card.Section>

      <Text
        fw={600}
        size="lg"
        mt="md"
      >
        {image.title}
      </Text>

      <Text
        size="sm"
        c="dimmed"
         mt="xs"
        style={{
          minHeight: 55,
        }}
      >
        {image.description}
      </Text>

      <Button
        component={Link}
        to={`/gallery/${image.slug}`}
        fullWidth
        mt="lg"
      >
        View Image
      </Button>
    </Card>
  );
}

export default GalleryCard;
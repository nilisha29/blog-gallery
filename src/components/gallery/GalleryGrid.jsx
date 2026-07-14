import { Grid } from "@mantine/core";
import GalleryCard from "./GalleryCard";

function GalleryGrid({ images }) {
  return (
    <Grid justify="center">
      {images.map((image) => (
        <Grid.Col
          key={image.id}
          span={{ base: 12, lg: 5 }}
        >
          <GalleryCard image={image} />
        </Grid.Col>
      ))}
    </Grid>
  );
}

export default GalleryGrid;
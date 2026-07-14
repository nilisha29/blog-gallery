import { Grid } from "@mantine/core";
import BlogCard from "./BlogCard";

function BlogGrid({ blogs }) {
  return (
    <Grid>
      {blogs.map((blog) => (
        <Grid.Col
          key={blog.id}
          span={{ base: 12, sm: 6, md: 4 }}
        >
          <BlogCard blog={blog} />
        </Grid.Col>
      ))}
    </Grid>
  );
}

export default BlogGrid;
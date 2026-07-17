import {
  Button,
  Select,
  Stack,
  Textarea,
  TextInput,
} from "@mantine/core";
import { useForm } from "@mantine/form";

import { CATEGORIES } from "../../constants/categories";

function BlogForm({ onSubmit }) {
  const form = useForm({
    initialValues: {
      title: "",
      category: "",
      author: "",
      shortDescription: "",
      content: "",
    },

    validate: {
      title: (value) =>
        value.trim() ? null : "Title is required",

      category: (value) =>
        value ? null : "Category is required",

      author: (value) =>
        value.trim() ? null : "Author is required",

      shortDescription: (value) =>
        value.trim()
          ? null
          : "Short description is required",

      content: (value) =>
        value.trim() ? null : "Content is required",
    },
  });

  const handleSubmit = (values) => {
    onSubmit(values);
    form.reset();
  };

  return (
    <form onSubmit={form.onSubmit(handleSubmit)}>
      <Stack>
        <TextInput
          label="Title"
          placeholder="Enter blog title"
          {...form.getInputProps("title")}
        />

        <Select
          label="Category"
          placeholder="Select category"
          data={CATEGORIES.filter(
            (category) => category !== "All"
          )}
          {...form.getInputProps("category")}
        />

        <TextInput
          label="Author"
          placeholder="Enter author name"
          {...form.getInputProps("author")}
        />

        <Textarea
          label="Short Description"
          placeholder="Write short description"
          minRows={3}
          {...form.getInputProps("shortDescription")}
        />

        <Textarea
          label="Content"
          placeholder="Write your blog content"
          minRows={6}
          {...form.getInputProps("content")}
        />

        <Button type="submit">
          Add Blog
        </Button>
      </Stack>
    </form>
  );
}

export default BlogForm;
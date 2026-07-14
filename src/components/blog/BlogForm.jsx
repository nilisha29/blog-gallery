import { useState } from "react";
import {
  Button,
  Select,
  Stack,
  Textarea,
  TextInput,
} from "@mantine/core";
import { CATEGORIES } from "../../constants/categories";

function BlogForm({ onSubmit }) {
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [author, setAuthor] = useState("");
  const [shortDescription, setShortDescription] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (event) => {
    event.preventDefault();

    onSubmit({
      title,
      category,
      author,
      shortDescription,
      content,
    });

    setTitle("");
    setCategory("");
    setAuthor("");
    setShortDescription("");
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <Stack>
        <TextInput
          label="Title"
          placeholder="Enter blog title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          required
        />

        <Select
          label="Category"
          placeholder="Select category"
          data={CATEGORIES.filter(category => category !== "All")}
          value={category}
          onChange={setCategory}
          required
        />

        <TextInput
          label="Author"
          placeholder="Enter Author name"
          value={author}
          onChange={(event) => setAuthor(event.target.value)}
          required
        />

        <Textarea
          label="Short Description"
          placeholder="Write short description"
          minRows={3}
          value={shortDescription}
          onChange={(event) =>
            setShortDescription(event.target.value)
          }
          required
        />

        <Textarea
          label="Content"
          placeholder="Write your blog content"
          minRows={6}
          value={content}
          onChange={(event) =>
            setContent(event.target.value)
          }
          required
        />

        <Button
        type="submit"
       disabled={
    !title.trim() ||
    !category ||
    !author.trim() ||
    !shortDescription.trim() ||
    !content.trim()
  }
>
  Add Blog
</Button>
      </Stack>
    </form>
  );
}

export default BlogForm;
import { TextInput } from "@mantine/core";

function SearchBar({ value, onChange }) {
  return (
    <TextInput
      label="Search"
      placeholder="Search blogs..."
      value={value}
      onChange={(event) => onChange(event.currentTarget.value)}
    />
  );
}

export default SearchBar;
import { Select } from "@mantine/core";
import { CATEGORIES } from "../../constants/categories";

function FilterBar({ value, onChange }) {
  return (
    <Select
      label="Category"
      placeholder="Select Category"
      data={CATEGORIES}
      value={value}
      onChange={onChange}
    />
  );
}

export default FilterBar;
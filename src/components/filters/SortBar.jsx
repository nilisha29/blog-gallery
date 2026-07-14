import { Select } from "@mantine/core";
import { SORT_OPTIONS } from "../../constants/sortOptions";

function SortBar({ value, onChange }) {
  return (
    <Select
      label="Sort By"
      placeholder="Sort Blogs"
      data={SORT_OPTIONS}
      value={value}
      onChange={onChange}
    />
  );
}

export default SortBar;
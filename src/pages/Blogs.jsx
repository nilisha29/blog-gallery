import { Container, Group, Pagination, Title, Text } from "@mantine/core";

import BlogGrid from "../components/blog/BlogGrid";

import FilterBar from "../components/filters/FilterBar";
import SearchBar from "../components/filters/SearchBar";
import SortBar from "../components/filters/SortBar";


import useBlog from "../hooks/useBlog";
import useFiltering from "../hooks/useFiltering";
import usePagination from "../hooks/usePagination";
import useSearch from "../hooks/useSearch";
import useSorting from "../hooks/useSorting";

import Loading from "../components/common/Loading";
import EmptyState from "../components/common/EmptyState";

import ContainerWrapper from "../components/shared/ContainerWrapper";

function Blogs() {
  const { blogs, loading } = useBlog();

  const {
    searchedBlogs,
    searchTerm,
    setSearchTerm,
  } = useSearch(blogs);

  const {
    filteredBlogs,
    selectedCategory,
    setSelectedCategory,
  } = useFiltering(searchedBlogs);

  const {
    sortedBlogs,
    sortBy,
    setSortBy,
  } = useSorting(filteredBlogs);

  const {
    paginatedBlogs,
    activePage,
    setActivePage,
    totalPages,
  } = usePagination(sortedBlogs);

  if (loading) {
    return <Loading />;
  }

  return (
    <ContainerWrapper>


      <Title order={1}>
           Blogs
       </Title>

        <Text
           c="dimmed"
           mb="xl"
           >
         Discover articles across different categories.
        </Text>

      <Group
        grow
        align="end"
        mb="xl"
      >
        <SearchBar
          value={searchTerm}
          onChange={setSearchTerm}
        />

        <FilterBar
          value={selectedCategory}
          onChange={setSelectedCategory}
        />

        <SortBar
          value={sortBy}
          onChange={setSortBy}
        />
      </Group>
    

      {paginatedBlogs.length === 0 ? (
        <EmptyState
          title="No Blogs Found"
          message="Try another search or category."
        />
      ) : (
        <>
          <BlogGrid blogs={paginatedBlogs} />

          <Group
            justify="center"
            mt="xl"
            mb="xl"
          >
            <Pagination
              value={activePage}
              onChange={setActivePage}
              total={totalPages}
            />
          </Group>
        </>
      )}
 </ContainerWrapper>
  );
}

export default Blogs;
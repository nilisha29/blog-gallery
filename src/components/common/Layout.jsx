import { AppShell } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";

import Header from "./Header";
import Footer from "./Footer";

import AddBlogModal from "../blog/AddBlogModal";

function Layout({ children }) {
  const [opened, { open, close }] =
    useDisclosure(false);

  return (
    <AppShell
      header={{ height: 80 }}
      padding="md"
    >
      <AppShell.Header>
        <Header
          onOpenAddBlog={open}
        />
      </AppShell.Header>

      <AppShell.Main>
        {children}
      </AppShell.Main>

      <AddBlogModal
        opened={opened}
        onClose={close}
      />

      <Footer />
    </AppShell>
  );
}

export default Layout;
import { AppShell } from "@mantine/core";
import Footer from "./Footer";
import Header from "./Header";

function Layout({ children }) {
  return (
    <AppShell
      header={{ height: 80 }}
      padding="md"
    >
      <AppShell.Header>
        <Header />
      </AppShell.Header>

      <AppShell.Main>
        {children}
      </AppShell.Main>

      <Footer />
    </AppShell>
  );
}

export default Layout;
import Layout from "./components/common/Layout";
import AppRoutes from "./routes/AppRoutes";

import BlogProvider from "./context/BlogContext";

function App() {
  return (
    <BlogProvider>
      <Layout>
        <AppRoutes />
      </Layout>
    </BlogProvider>
  );
}

export default App;
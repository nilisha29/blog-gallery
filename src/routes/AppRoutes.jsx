import { Navigate, Route, Routes } from "react-router-dom";

import Blogs from "../pages/Blogs";
import BlogDetails from "../pages/BlogDetails";
import GalleryDetails from "../pages/GalleryDetails";
import Login from "../pages/Login";
import AddBlog from "../pages/AddBlog";

import ProtectedRoute from "./ProtectedRoute";
import NotFound from "../pages/NotFound";

function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={<Navigate to="/blogs" replace />}
      />

      <Route
        path="/blogs"
        element={<Blogs />}
      />

      <Route
        path="/blogs/:slug"
        element={<BlogDetails />}
      />

      <Route
        path="/gallery/:slug"
        element={<GalleryDetails />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/add-blog"
        element={
          <ProtectedRoute>
            <AddBlog />
          </ProtectedRoute>
        }
      />

      <Route
        path="*"
        element={<NotFound />}
      />
    </Routes>
  );
}

export default AppRoutes;
import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import "@mantine/notifications/styles.css";
import "@mantine/core/styles.css";

import App from "./App";
import AuthProvider from "./context/AuthContext";

import ScrollToTop from "./components/common/ScrollToTop";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>

    <MantineProvider defaultColorScheme="light">
  <Notifications />

  <BrowserRouter>
  <ScrollToTop />
    <AuthProvider>     
      <App />
    </AuthProvider>
  </BrowserRouter>
</MantineProvider>
  </React.StrictMode>
);
import { createRoot } from "react-dom/client";
import { RouterProvider } from "react-router-dom";
import { router } from "./router";
import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap/dist/js/bootstrap.bundle.min.js";
import "./index.css"
import "@fortawesome/fontawesome-free/css/all.min.css";
import ThemeProvider from "./components/ThemeContext";
// import ThemeToggle from "./components/ThemeToggle";

createRoot(document.getElementById("root")!).render(
  <ThemeProvider>
    {/* <ThemeToggle /> */}
    <RouterProvider router={router} />
  </ThemeProvider>,
);

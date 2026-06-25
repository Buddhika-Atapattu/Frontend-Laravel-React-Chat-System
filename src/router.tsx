import { createBrowserRouter } from "react-router-dom";
// Common pages
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Welcome from "./pages/Welcome";
// Protected router cap
import ProtectedRoute from "./components/ProtectedRoute";
// Protected pages
import Main from "./pages/Chats/Main";
import EmptyChat from "./components/page_components/EmptyChat";
import Settings from "./pages/settings/Settings";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <Welcome />,
  },
  {
    path: "/signup",
    element: <Signup />,
  },
  {
    path: "/login",
    element: <Login />,
  },
  {
    element: <ProtectedRoute />,
    children: [
      {
        path: "/main",
        element: <Main />,
        children: [
          {
            index: true,
            element: <EmptyChat />,
          },
          {
            path: "settings",
            element: <Settings />,
          },
        ],
      },
    ],
  },
]);

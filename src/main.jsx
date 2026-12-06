import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import { routes } from "./routes.jsx";

const router = createBrowserRouter(routes, { basename: "/app" });

createRoot(document.getElementById("root")).render(<RouterProvider router={router} />);

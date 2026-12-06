import { Link, Outlet, useLocation } from "react-router";

function Layout() {
  const location = useLocation();
  return (
    <div>
      <p>
        address bar: <code id="bar">{window.location.pathname + window.location.search}</code>
      </p>
      <p>
        router location: <code>{location.pathname + location.search}</code>, mask:{" "}
        <code>{location.mask ? location.mask.pathname : "none"}</code>
      </p>
      <Outlet />
    </div>
  );
}

function Gallery() {
  return (
    <ul>
      <li>
        <Link id="absolute" to="/gallery?image=1" mask="/images/1">
          Absolute mask: mask="/images/1"
        </Link>
      </li>
      <li>
        <Link id="relative" to="/gallery/all?image=1" mask="images/1">
          Relative mask: mask="images/1"
        </Link>
      </li>
    </ul>
  );
}

export const routes = [
  {
    path: "/",
    Component: Layout,
    children: [
      { path: "gallery", Component: Gallery },
      { path: "gallery/all", Component: Gallery },
      { path: "images/:id", element: <p>image page</p> },
    ],
  },
];

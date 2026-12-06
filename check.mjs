// Headless check: renders the same routes in jsdom, clicks each masked link
// and compares the link's href with what ends up in the address bar.
import { JSDOM } from "jsdom";

const dom = new JSDOM('<!doctype html><div id="root"></div>', {
  url: "http://localhost/app/gallery",
  pretendToBeVisual: true,
});
globalThis.window = dom.window;
globalThis.document = dom.window.document;
Object.defineProperty(globalThis, "navigator", { value: dom.window.navigator, configurable: true });
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const React = await import("react");
const { act } = React;
const { createRoot } = await import("react-dom/client");
const { createBrowserRouter, RouterProvider, Link, Outlet } = await import("react-router");
const h = React.createElement;

const Gallery = () =>
  h("ul", null,
    h("li", null, h(Link, { id: "absolute", to: "/gallery?image=1", mask: "/images/1" }, "absolute")),
    h("li", null, h(Link, { id: "relative", to: "/gallery/all?image=1", mask: "images/1" }, "relative")));

const routes = [
  {
    path: "/",
    Component: () => h(Outlet),
    children: [
      { path: "gallery", Component: Gallery },
      { path: "gallery/all", Component: Gallery },
      { path: "images/:id", element: h("p", null, "image page") },
    ],
  },
];

async function run(startPath, id) {
  window.history.replaceState(null, "", startPath);
  const router = createBrowserRouter(routes, { basename: "/app", window });
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  await act(async () => root.render(h(RouterProvider, { router })));
  const link = container.querySelector(`#${id}`);
  const href = link.getAttribute("href");
  await act(async () => {
    link.dispatchEvent(new window.MouseEvent("click", { bubbles: true, cancelable: true, button: 0 }));
  });
  const bar = window.location.pathname;
  await act(async () => root.unmount());
  router.dispose();
  return { start: startPath, link: id, href, addressBar: bar, ok: href === bar };
}

const results = [await run("/app/gallery", "absolute"), await run("/app/gallery/all", "relative")];
console.table(results);
process.exitCode = results.every((r) => r.ok) ? 0 : 1;

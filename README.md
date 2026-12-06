# react-router: `<Link mask>` writes the wrong URL to the address bar

react-router 8.5.3, Data mode (`createBrowserRouter`) with `basename: "/app"`.

| Start | Link | `href` | Address bar after click |
|---|---|---|---|
| `/app/gallery` | `<Link to="/gallery?image=1" mask="/images/1">` | `/app/images/1` | `/images/1` (no basename; reload gives a 404) |
| `/app/gallery/all` | `<Link to="/gallery/all?image=1" mask="images/1">` | `/app/images/1` | `/app/gallery/images/1` (resolved against a different path) |

In both cases the link's `href` and the address bar disagree.

## Run it

```sh
npm install
npm run check   # headless: renders the routes in jsdom, clicks both links, prints href vs address bar (exits 1 on mismatch)
npm run dev     # then open http://localhost:5173/app/gallery and click the links; the page shows the address bar and the router location
```

Output of `npm run check`:

```
│ start              │ link       │ href            │ addressBar              │ ok    │
│ '/app/gallery'     │ 'absolute' │ '/app/images/1' │ '/images/1'             │ false │
│ '/app/gallery/all' │ 'relative' │ '/app/images/1' │ '/app/gallery/images/1' │ false │
```

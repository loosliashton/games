# aloos.li Games

A lightweight, zero-build, mobile-first hub page linking to browser games hosted under `aloos.li`.

## Adding a new game

Open `games.js` and add a new object to the `window.GAMES` array:

```js
{
  title: "Trivia Night",
  url: "https://trivia.aloos.li",
  description: "Quick multiplayer trivia rounds right from your phone.",
  players: "2+ players",
  tag: "Trivia",
  accent: "#10b981",
  icon: "🎲",
}
```

- `title` and `url` are required.
- `description`, `players`, `tag`, `accent`, `icon`, and `newTab` are optional.
- `icon` accepts any emoji (for example `"🎲"`) or one of the built-in SVG icon keys (`"fishbowl"`, `"charades"`).

If you also want links available when JavaScript is turned off, add a matching `<li>` inside the `<noscript>` block in `index.html`.

## Preview locally

Because there is no build step and game metadata lives in `games.js`, you can open `index.html` directly in your browser (`file://`) or serve the folder with any static file server.

## Hosting on GitHub Pages

1. Push this repository to GitHub.
2. In your GitHub repository, open **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**, select your branch (e.g. `main`), and choose **`/ (root)`**.
4. *(Optional)* To serve the hub at a custom subdomain like `games.aloos.li`, add a `CNAME` file at the repository root containing `games.aloos.li` (or configure it in **Settings → Pages → Custom domain**) and point your DNS `CNAME` record to `<username>.github.io`.

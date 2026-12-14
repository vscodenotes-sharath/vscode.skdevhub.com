# Add a shortcut

Open a category file in `src/content/shortcuts/` and add an object inside `shortcuts`:

```ts
{ keys: ["⌘", "C"], description: "Copy selected text", note: "Optional note." }
```

Use `"then"` as a separator for sequential key combinations. `note` is optional. The data schema is `src/types/shortcut.types.ts`. Counts and search update automatically. Run `npm test` and rebuild. No component changes are needed.

For an optional expandable GIF demonstration, add `gif: "/gifs/basic-editing/my-command.gif"` and place the file in `public/gifs/basic-editing/`, or set an HTTPS CDN URL. See [ADD_GIFS.md](ADD_GIFS.md).

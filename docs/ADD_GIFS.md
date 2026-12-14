# Add GIF demonstrations

All 68 original shortcut entries have an optional `gif` field, preconfigured with a unique filename. See [GIF_ASSET_MANIFEST.md](GIF_ASSET_MANIFEST.md) for the full mapping. No recordings are bundled. Until you supply them, expanding a command will show the missing-file fallback.

## Option A: local assets in GitHub Pages

1. Record a short VS Code demonstration and export it as a GIF.
2. Save it to the exact preconfigured path, e.g. `public/gifs/basic-editing/copy.gif`.
3. The matching shortcut in `src/content/shortcuts/basic-editing.ts` already has:

```ts
{ keys: ["⌘", "C"], description: "Copy selected text", note: "Copies the current line if no text is selected.", gif: "/gifs/basic-editing/copy.gif" }
```

Do not include `public` or the repository name in the `gif` property. The resolver adds the build-time `NEXT_PUBLIC_BASE_PATH` automatically. Commit the new file and rebuild/deploy. File names are case-sensitive.

## Option B: external CDN (S3 + CloudFront or any HTTPS image URL)

Upload the GIF to the CDN and replace the `gif` value in the matching content file:

```ts
gif: "https://assets.skdevhub.com/vscode/basic-editing/copy.gif"
```

The example URL is illustrative and must actually exist. HTTPS external URLs bypass the GitHub repository base path. Ensure anonymous image access is allowed and the object is served as `image/gif`. A raw `<img>` preserves animation without a Next.js image optimization service; no `remotePatterns` change is required. Both local and remote assets can coexist in a single category.

## Behavior

- Each command starts collapsed, including in global search. Expanding one does not expand others.
- A GIF is mounted only on expansion, with lazy loading; collapsing unmounts the image. Browsers can cache previously loaded assets.
- Loading and missing-file feedback are provided. Closing and reopening retries the image.
- Buttons support keyboard activation and expose expanded state to assistive technology. The animation is opt-in; collapse stops its display. Native GIF playback cannot be paused precisely; use collapse to hide it.
- To hide the demonstration control for a new or existing command, omit its `gif` property (the corresponding tests assume at least 68 configured assets; update that expectation if intentionally removing support).
- No backend or paid service is required. All 68 files may be added gradually. Prefer short, compressed recordings to reduce bandwidth.

## Implementation files

- `src/features/shortcuts/components/ShortcutCard.tsx`: attaches the demo below the existing command row.
- `ShortcutDemo.tsx`: independent expand/collapse state and URL resolution.
- `GifPlayer.tsx`: image loading and fallback.
- `ShortcutDemo.module.css`: original palette, responsive image styling.
- `src/features/shortcuts/utils/resolveGifUrl.ts`: local/remote URL handling.
- `src/types/shortcut.types.ts`: optional GIF field.

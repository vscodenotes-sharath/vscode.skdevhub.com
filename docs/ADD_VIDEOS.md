# Add videos

`src/content/videos/tutorials.ts` contains tutorial drafts. The page shows Coming Soon while no valid 11-character YouTube video IDs exist. Fill in a draft `videoId` or add an object containing `title`, `description`, and `videoId`. Only entries with valid IDs appear in `VideoGrid`; empty or malformed IDs stay hidden. Use the ID, not the full URL. The iframe uses youtube-nocookie.com and lazy loading. Run `npm test`, `npm run build`, and update the browser test expecting Coming Soon when a tutorial is published.

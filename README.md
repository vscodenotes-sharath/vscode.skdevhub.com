# vscode V4 — VS Code shortcut reference

A responsive Next.js App Router + TypeScript website with a dark VS Code blue (`#0078d4`) dashboard, locally owned shadcn-style React components using Radix primitives, Tailwind CSS, 68 original macOS shortcuts and 68 simulated animated GIFs. It exports static files for GitHub Pages; no server, database, authentication or paid service is required.

## 1. Run locally

Requirements: Node.js 22 and npm. From this directory:

```bash
npm install
npm run dev
```

Open http://localhost:3000. `npm install` generates `package-lock.json`; commit it to your repository. This delivery does not contain a refreshed lockfile because the npm registry was inaccessible during creation. Direct dependency versions are pinned. Do not use `npm ci` until the lockfile has been generated.

## 2. Where everything lives

```text
src/
  app/                       # Routes and global styles
    (docs)/
      page.tsx               # First shortcut category
      introduction/page.tsx
      shortcuts/[category]/page.tsx
      videos/page.tsx
  components/
    ui/                      # Shared shadcn-style / Radix UI primitives
    layout/                  # Header, sidebar, navigation, dashboard shell
    common/                  # Hero, statistics, headings
  content/                   # Edit content here, not in components
    shortcuts/               # One file per category, index.ts registry
    introduction/guide.ts
    videos/tutorials.ts
  features/
    shortcuts/               # Cards, GIF player, clipboard, pagination
    search/                  # Search input, results, keyboard focus, filtering
    introduction/
    videos/                  # Coming Soon and video grid
  providers/                 # Search and clipboard state
  config/                    # Site metadata and derived navigation
  styles/dashboard.css       # Style entry point (imports base, theme, components)
  types/                     # Content contracts
  lib/                       # Route and asset helpers
public/gifs/                 # All 68 actual GIF files, by category
tests/unit/                  # Pure data and logic tests
tests/browser/specs/          # Playwright user-flow tests
scripts/                     # Static export checks and local static server
docs/                        # Maintenance guides
.github/workflows/deploy.yml # CI and GitHub Pages deployment
```

## 3. Add a shortcut to an existing category

Open `src/content/shortcuts/basic-editing.ts` (or the matching category file). Add an object to its `shortcuts` array. For example, if you want to add a new custom command:

```ts
{
  keys: ["⌘", "⇧", "P"],
  description: "Open the Command Palette",
  note: "Search and run available VS Code commands.",
  gif: "/gifs/basic-editing/command-palette.gif",
},
```

Before adding, check whether the command already exists. Put the actual GIF at `public/gifs/basic-editing/command-palette.gif`. If you do not have a recording, omit the optional `gif` field (no demonstration toggle is shown). No React changes are required. Sidebar counts, dashboard stats and global search derive from content automatically.

## 4. Add a new category

Create `src/content/shortcuts/git.ts`:

```ts
import type { Category } from "../../types/shortcut.types";

export const git: Category = {
  id: "git",
  title: "Git",
  description: "Source control workflows.",
  shortcuts: [
    { keys: ["⌃", "⇧", "G"], description: "Open Source Control" },
  ],
};
```

In `src/content/shortcuts/index.ts`, import `git` from `./git` and add it to `categories`. This single registry controls the sidebar, order, search and static pages. Rebuild to generate `/shortcuts/git/`. New categories use the fallback keyboard icon by default. Edit the icon mapping in `SidebarNav.tsx` if you want a different icon. Category IDs must be unique lowercase slugs.

## 5. Add or replace GIFs

- Local: `gif: "/gifs/basic-editing/command-palette.gif"` (file under `public/`).
- CDN: `gif: "https://your-cdn.example/vscode/command-palette.gif"`.
- For the original 68 filenames, see `docs/GIF_ASSET_MANIFEST.md`.
- The resolver prefixes local paths with `NEXT_PUBLIC_BASE_PATH` for repository hosting and leaves external URLs unchanged. Do not manually add the repository path to the content.
- GIFs mount only when expanded; missing files display a fallback. Replay remounts the image.

## 6. Publish video tutorials later

The Videos page currently shows **Coming Soon**. Existing tutorial drafts are kept in `src/content/videos/tutorials.ts`. Set a draft's `videoId` to the 11-character YouTube video ID, or add a new object:

```ts
{
  title: "VS Code shortcuts walkthrough",
  description: "Learn everyday shortcuts.",
  videoId: "", // replace with your actual 11-character YouTube video ID
},
```

A valid ID automatically switches the page to its video grid; drafts with empty or invalid IDs remain hidden. Embedded playback still depends on YouTube availability and the video's embedding permissions. Remove all published IDs to restore Coming Soon. No page or component changes are required.

## 7. Change the existing design or functionality

| Change | File |
| --- | --- |
| Primary color and theme | `src/styles/dashboard-theme.css` + `tailwind.config.ts` |
| Header and top search button | `src/components/layout/DashboardHeader.tsx` |
| Sidebar links and icons | `src/components/layout/SidebarNav.tsx` |
| Sidebar size and state | `src/components/ui/sidebar.tsx`, `src/components/layout/AppSidebar.tsx` |
| Dashboard layout | `src/components/layout/DocsLayout.tsx` |
| Hero and statistics | `src/components/common/Hero.tsx`, `Stats.tsx` |
| Shortcut card | `src/features/shortcuts/components/ShortcutCard.tsx` |
| GIF toggle / replay | `src/features/shortcuts/components/ShortcutDemo.tsx`, `GifPlayer.tsx` |
| Expand and collapse all | `src/features/shortcuts/components/ShortcutList.tsx` |
| Search matching | `src/features/search/utils/filterShortcuts.ts` |
| Clipboard feedback | `src/features/shortcuts/hooks/useClipboard.ts` |
| Video empty state | `src/features/videos/components/VideoTutorials.tsx` |
| Metadata | `src/config/site.config.ts` |
| Shared UI primitives | `src/components/ui/` |

The approved CSS is retained in `dashboard-base.css`, `dashboard-theme.css`, and `dashboard-components.css` (imported by `dashboard.css`) to minimize visual changes. Shared UI components use local source code and Radix primitives (Sheet/Dialog, Collapsible, Tooltip and Slot); they are adaptations of shadcn's component patterns, not an unmodified CLI-generated registry. `components.json` and Tailwind configuration allow future shadcn component additions. Review changes before overwriting customized components.

## 8. Testing

```bash
npm run lint
npm test                 # Node test runner + TypeScript compilation of pure logic
npm run build            # creates out/
npm run typecheck
npm run verify:export
npx playwright install chromium
npm run test:e2e          # serves out/ and runs browser tests
```

See `docs/TESTING.md` for individual cases and how to write new tests. After adding new content, run these checks before pushing.

## 9. GitHub Pages (static export)

`next.config.ts` uses `output: "export"`, `trailingSlash: true` and unoptimized images. For custom domain hosting or the root GitHub Pages site:

```bash
npm run build
npm run preview
```

For a repository site at `username.github.io/vscode-shortcuts/` (macOS/Linux):

```bash
NEXT_PUBLIC_BASE_PATH=/vscode-shortcuts npm run build
NEXT_PUBLIC_BASE_PATH=/vscode-shortcuts npm run preview
```

Preview URL: http://127.0.0.1:4173/vscode-shortcuts/. Use the same base path for build, verification and browser tests. For production, push the source to `main` and select **Settings → Pages → Source → GitHub Actions**. The workflow uses `actions/configure-pages` to obtain the correct base path, tests, builds, and publishes `out/`. Set up a custom domain in Pages settings if needed. Do not use `next start` for static export.

## 10. Verification status for this delivery

All 16 unit tests passed using available TypeScript tooling. The GIF asset inventory was verified. npm installation, full framework typecheck, lint, Next.js build and Playwright browser tests could not be run in the authoring environment because npm DNS resolution failed. Run the commands in section 8 after installation. The standalone HTML preview demonstrates the approved design separately; exact React render parity remains unverified.

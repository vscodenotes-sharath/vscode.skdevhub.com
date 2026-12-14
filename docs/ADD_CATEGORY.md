# Add a category

Create `src/content/shortcuts/git.ts`:

```ts
import type { Category } from "../../types/shortcut.types";
export const git: Category = {
  id: "git", title: "Git", description: "Git-related shortcuts.",
  shortcuts: [{ keys: ["⌃", "⇧", "G"], description: "Open Source Control" }],
};
```

Register `import { git } from "./git";` and append `git` to the `categories` array in `index.ts`. Use unique lowercase URL-safe IDs. The order determines sidebar and pagination. The route `/shortcuts/git/` is generated on the next build, and the introduction grid, counts and search update automatically. Run `npm test` and `npm run build`.

# Testing guide

Unit tests are in `tests/unit/`, using `node:test` and `node:assert/strict`. `npm test` compiles pure TypeScript content and helpers into `.test-build/` and runs the tests. Browser tests use Playwright against the actual static export, not the standalone design preview.

| Area | Test case | Expected result |
| --- | --- | --- |
| Data | Unique category IDs, valid entries | All categories valid; counts match |
| Data | Original shortcuts and key formatting | Original entries available |
| Search | Case, whitespace, notes, keys | Matching results |
| Search | cmd/ctrl/shift/option and multiple terms | Matching keyboard shortcuts |
| Search | Unknown query | Empty state |
| Navigation | Category registry and URL normalization | Every registered route resolves |
| Pagination | First and last categories | Correct boundaries |
| Video data | Draft or valid ID | No malformed ID |
| GIFs | Unique local paths and search metadata | Data preserved |
| GIFs | File header and existence | Valid bundled GIFs |
| GIF URLs | Repository prefix and external URL | Correct path, no duplicated prefix |
| GIF URLs | Unsafe paths and invalid URL | Rejected |
| Browser | Desktop collapse and resize | Sidebar width changes |
| Browser | 320, 390, 768, 1024, 1440 px | No document horizontal overflow |
| Browser | Mobile drawer and Escape | Opens, closes, restores focus |
| Browser | Select a category and reload | Static route works |
| Browser | Copy shortcut | Exact text in clipboard, feedback |
| Browser | Ctrl+K and search | Focus and matching results |
| Browser | Missing GIF | Fallback; other cards still usable |
| Browser | Expand/collapse individual demo | Image mounts only when expanded |
| Browser | Expand all, collapse all, replay | All visible or removed; replay image loads |
| Browser | Videos page with draft entries | Coming Soon, no iframe |

## Add a unit test

Example `tests/unit/new-feature.test.cjs`:

```js
const { test } = require('node:test');
const assert = require('node:assert/strict');
const { filterShortcuts } = require('../../.test-build/features/search/utils/filterShortcuts');

test('find copy actions', () => {
  assert.ok(filterShortcuts('copy').length > 0);
});
```

If testing a new pure TypeScript helper, include its source in `tsconfig.test.json` and require its compiled output. Do not put UI/browser code into this unit compilation.

## Add a browser test

Create a `.spec.ts` file in `tests/browser/specs/`:

```ts
import { test, expect } from '@playwright/test';

test('video section shows Coming Soon', async ({ page }) => {
  await page.goto('./videos/');
  await expect(page.getByRole('heading', { name: 'Coming Soon' })).toBeVisible();
});
```

Once you publish a video, update the video expectation to check the published iframe instead. Use relative `page.goto('./...')` URLs so tests work on both root and repository Pages sites. Run `npm test`, `npm run build`, `npm run verify:export`, then `npm run test:e2e`. For a repository build, set `NEXT_PUBLIC_BASE_PATH` to the same value throughout.

The 16 unit tests passed during preparation; browser tests are included but unexecuted against the Next.js build because dependencies could not be installed.

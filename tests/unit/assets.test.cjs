const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const { categories } = require('../../.test-build/content/shortcuts');
const { ASSET_BASE_URL } = require(
  "../../.test-build/config/assets.config"
);
const {
  filterShortcuts,
} = require('../../.test-build/features/search/utils/filterShortcuts');
test(
  "bundled local GIF files exist and have valid GIF headers",
  { skip: Boolean(ASSET_BASE_URL) },
  () => {
    for (const category of categories) {
      for (const shortcut of category.shortcuts) {
        if (shortcut.gif?.startsWith("/gifs/")) {
          const buffer = fs.readFileSync(
            "public" + shortcut.gif
          );

          assert.match(
            buffer.subarray(0, 6).toString(),
            /^GIF8[79]a$/
          );

          assert.ok(buffer.length > 100);
        }
      }
    }
  }
);
test('search supports key aliases and multiple terms', () => {
  assert.ok(
    filterShortcuts('cmd shift t').some(
      (s) => s.description === 'Reopen last closed tab',
    ),
  );
  assert.ok(filterShortcuts('terminal panel').length > 0);
});

const {test}=require('node:test');
const assert=require('node:assert/strict');
const {categories}=require('../../.test-build/content/shortcuts');
const {allShortcuts}=require('../../.test-build/features/search/utils/filterShortcuts');
const { resolveGifUrl } = require('../../.test-build/features/shortcuts/utils/resolveGifUrl');

test('all original commands have unique stable GIF paths in the correct category',()=>{
  const paths=categories.flatMap(c=>c.shortcuts.map(s=>{
    if(s.gif){assert.ok(s.gif.startsWith(`/gifs/${c.id}/`) || /^https?:\/\//i.test(s.gif));}
    return s.gif;
  })).filter(Boolean);
  assert.ok(paths.length>=68);assert.equal(new Set(paths).size,paths.length);
});
test('search results retain the GIF path',()=>{
  for(const c of categories) for(const [i,s] of c.shortcuts.entries()) assert.equal(allShortcuts.find(x=>x.id===`${c.id}-${i}`).gif,s.gif);
});
test("local GIF resolves for root and repository hosting", () => {
  assert.equal(
    resolveGifUrl("/gifs/basic-editing/copy.gif", "", ""),
    "/gifs/basic-editing/copy.gif"
  );

  assert.equal(
    resolveGifUrl(
      "/gifs/basic-editing/copy.gif",
      "/vscode-shortcuts",
      ""
    ),
    "/vscode-shortcuts/gifs/basic-editing/copy.gif"
  );

  assert.equal(
    resolveGifUrl(
      "gifs/panels/go-back.gif",
      "/repo/",
      ""
    ),
    "/repo/gifs/panels/go-back.gif"
  );
});
test('external CDN URLs are unchanged',()=>{
  const url='https://assets.skdevhub.com/vscode/gifs/basic-editing/copy.gif?v=2';
  assert.equal(resolveGifUrl(url,'/repo'),url);
});
test('invalid and unsafe GIF URLs are rejected',()=>{
  for(const url of ['', 'javascript:alert(1)', '//example.com/a.gif','https://','/gifs/../a.gif','https://user:pass@example.com/a.gif']) assert.equal(resolveGifUrl(url,'/repo'),undefined);
});

test("local GIF resolves for root and repository hosting", () => {
  assert.equal(
    resolveGifUrl("/gifs/basic-editing/copy.gif", "", ""),
    "/gifs/basic-editing/copy.gif"
  );

  assert.equal(
    resolveGifUrl(
      "/gifs/basic-editing/copy.gif",
      "/vscode-shortcuts",
      ""
    ),
    "/vscode-shortcuts/gifs/basic-editing/copy.gif"
  );

  assert.equal(
    resolveGifUrl(
      "gifs/panels/go-back.gif",
      "/repo/",
      ""
    ),
    "/repo/gifs/panels/go-back.gif"
  );
});
test("GIF resolves using the CloudFront CDN", () => {
  assert.equal(
    resolveGifUrl("/gifs/basic-editing/copy.gif"),
    "https://assets.skdevhub.com/vscode/gifs/basic-editing/copy.gif"
  );
});

test("GitHub base path does not affect CDN URLs", () => {
  assert.equal(
    resolveGifUrl(
      "/gifs/basic-editing/copy.gif",
      "/vscode-shortcuts"
    ),
    "https://assets.skdevhub.com/vscode/gifs/basic-editing/copy.gif"
  );
});

test("existing external URLs remain unchanged", () => {
  const url = "https://example.com/demo.gif";

  assert.equal(resolveGifUrl(url), url);
});

test("GIF resolves using CloudFront CDN", () => {
  assert.equal(
    resolveGifUrl("/gifs/basic-editing/copy.gif"),
    "https://assets.skdevhub.com/vscode/gifs/basic-editing/copy.gif"
  );
});
test("GitHub base path does not affect CDN URL", () => {
  assert.equal(
    resolveGifUrl(
      "/gifs/basic-editing/copy.gif",
      "/vscode-shortcuts"
    ),
    "https://assets.skdevhub.com/vscode/gifs/basic-editing/copy.gif"
  );
});
test("external GIF URL remains unchanged", () => {
  const url = "https://example.com/demo.gif";

  assert.equal(resolveGifUrl(url), url);
});
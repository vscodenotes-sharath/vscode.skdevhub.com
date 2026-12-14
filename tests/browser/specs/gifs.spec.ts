import {test,expect} from '@playwright/test';
const gif = Buffer.from('R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7','base64');
test('GIF is requested only when expanded, then removed on collapse',async({page})=>{
  let requests=0;
  await page.route('**/gifs/editor-tabs/reopen-closed-tab.gif',async route=>{
    requests++; await route.fulfill({contentType:'image/gif',body:gif});
  });
  await page.goto('./');
  const toggle=page.getByRole('button',{name:'View demonstration: Reopen last closed tab'});
  const img=page.getByAltText('VS Code demonstration: Reopen last closed tab');
  await expect(toggle).toHaveAttribute('aria-expanded','false');
  await expect(img).toHaveCount(0);expect(requests).toBe(0);
  await toggle.focus();await page.keyboard.press('Enter');
  await expect(img).toHaveAttribute('data-ready','true');
  expect(requests).toBe(1);
  const hide=page.getByRole('button',{name:'Hide demonstration: Reopen last closed tab'});
  await expect(hide).toHaveAttribute('aria-expanded','true');
  await hide.click();await expect(img).toHaveCount(0);
  await expect(toggle).toHaveAttribute('aria-expanded','false');
});
test('missing GIF shows a fallback; other shortcuts remain usable',async({page})=>{
  await page.route('**/gifs/basic-editing/copy.gif',route=>route.fulfill({status:404,body:'Not found'}));
  await page.goto('./shortcuts/basic-editing/');
  await page.getByRole('button',{name:'View demonstration: Copy selected text'}).click();
  await expect(page.getByText('Demonstration unavailable')).toBeVisible();
  await expect(page.getByRole('button',{name:'Copy Copy selected text'})).toBeVisible();
  await expect(page.getByRole('button',{name:'View demonstration: Cut selected text'})).toHaveAttribute('aria-expanded','false');
});
test('search results support responsive GIF demonstrations',async({page})=>{
  await page.setViewportSize({width:390,height:844});
  await page.route('**/gifs/basic-editing/copy.gif',route=>route.fulfill({contentType:'image/gif',body:gif}));
  await page.goto('./');
  await page.getByRole('textbox',{name:'Search shortcuts'}).fill('Copy selected text');
  await page.getByRole('button',{name:'View demonstration: Copy selected text'}).click();
  await expect(page.getByAltText('VS Code demonstration: Copy selected text')).toHaveAttribute('data-ready','true');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

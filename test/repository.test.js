import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, access } from 'node:fs/promises';

const apps = ['restaurant', 'cafe', 'bookstore', 'fashion', 'events'];

test('each application has its own product README and Figma handoff', async () => {
  for (const app of apps) {
    await access(new URL(`../apps/${app}/README.md`, import.meta.url));
    const figmaPath = new URL(`../apps/${app}/design/figma/README.md`, import.meta.url);
    await access(figmaPath);
    const handoff = await readFile(figmaPath, 'utf8');
    assert.match(handoff, /Figma Design File/);
    assert.match(handoff, /\*\*(?:File )?status:\*\*.*(?:Not created|verification)/i);
  }
});

test('architecture explicitly requires five independent Figma files', async () => {
  const architecture = await readFile(new URL('../docs/ARCHITECTURE.md', import.meta.url), 'utf8');
  assert.match(architecture, /MUST have its own editable Figma design file/);
});

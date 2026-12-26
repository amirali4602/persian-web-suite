import { access, readFile } from 'node:fs/promises';

const required = [
  'README.md', 'package.json', 'LICENSE',
  'docs/ARCHITECTURE.md', 'docs/ROADMAP.md',
  'docs/PROJECT_STATE.md', 'docs/SPRINT_STATUS.md',
  'docs/CHATGPT_HANDOFF.md', '.github/workflows/ci.yml',
];
for (const app of ['restaurant', 'cafe', 'bookstore', 'fashion', 'events']) {
  required.push(`apps/${app}/README.md`, `apps/${app}/design/figma/README.md`);
}
const failures = [];
for (const path of required) {
  try { await access(new URL(`../${path}`, import.meta.url)); }
  catch { failures.push(`Missing required file: ${path}`); }
}
const architecture = await readFile(new URL('../docs/ARCHITECTURE.md', import.meta.url), 'utf8');
if (!architecture.includes('MUST have its own editable Figma design file')) failures.push('Missing per-app Figma requirement.');
if (failures.length) { console.error(failures.join('\n')); process.exitCode = 1; }
else console.log(`Repository structure valid: ${required.length} required files checked.`);

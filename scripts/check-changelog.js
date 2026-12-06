import { readFileSync } from 'node:fs';

const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url)));
const changelog = readFileSync(new URL('../CHANGELOG.md', import.meta.url), 'utf8');
const escaped = version.replace(/\./g, '\\.');

if (!new RegExp(`^## \\[${escaped}\\] - \\d{4}-\\d{2}-\\d{2}$`, 'm').test(changelog)) {
  console.error(`CHANGELOG.md has no "## [${version}] - YYYY-MM-DD" entry.`);
  process.exit(1);
}
console.log(`CHANGELOG.md has the ${version} entry.`);

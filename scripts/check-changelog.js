// Falla si CHANGELOG.md no tiene una seccion "## [<version>] - YYYY-MM-DD" para la version de package.json.
import { readFileSync } from 'node:fs';

const { version } = JSON.parse(readFileSync(new URL('../package.json', import.meta.url)));
const changelog = readFileSync(new URL('../CHANGELOG.md', import.meta.url), 'utf8');
const escaped = version.replace(/\./g, '\\.');

if (!new RegExp(`^## \\[${escaped}\\] - \\d{4}-\\d{2}-\\d{2}$`, 'm').test(changelog)) {
  console.error(`CHANGELOG.md no tiene una entrada "## [${version}] - YYYY-MM-DD".`);
  process.exit(1);
}
console.log(`CHANGELOG.md tiene la entrada de ${version}.`);

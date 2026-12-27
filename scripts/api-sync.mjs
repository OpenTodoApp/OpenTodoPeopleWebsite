// Copies People's OpenAPI description into src/data/openapi.json, from which /docs/api/ is built.
// Source: docs/openapi.json of a release, of the app's main branch (without an argument) or of a checkout: npm run api:sync [-- v0.1.0 | ../OpenTodoPeople]
import fs from 'node:fs';
import path from 'node:path';
const from = process.argv[2] ?? 'main';
const get = async () => {
  if (fs.existsSync(from)) return JSON.parse(fs.readFileSync(path.join(from, 'docs/openapi.json'), 'utf8'));
  const url = `https://raw.githubusercontent.com/OpenTodoApp/OpenTodoPeople/${from}/docs/openapi.json`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`${url}: ${res.status}`);
  return res.json();
};
const doc = await get();
if (!doc.openapi || !doc.paths) throw new Error('not an OpenAPI description');
fs.mkdirSync(new URL('../src/data/', import.meta.url), { recursive: true });
fs.writeFileSync(new URL('../src/data/openapi.json', import.meta.url), JSON.stringify(doc, null, 2) + '\n');
console.log(`openapi.json: ${Object.keys(doc.paths).length} paths, version ${doc.info?.version}`);

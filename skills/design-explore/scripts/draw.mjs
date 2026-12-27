// Sample questions, never settings. Read only the packaged field guide.
import {readFileSync} from 'node:fs';

const directory = new URL('../../design-router/references/design-parameters/', import.meta.url);
const {domains} = JSON.parse(readFileSync(new URL('manifest.json', directory), 'utf8'));
const pick = items => items[Math.floor(Math.random() * items.length)];
const requested = process.argv.slice(2);

function draw() {
  const first = pick(domains);
  const other = pick(domains.filter(d => d.id !== first.id));
  return [pick(first.parameters).id, pick(other.parameters).id];
}

function entry(id) {
  const domain = domains.find(d => d.parameters.some(p => p.id === id));
  if (!domain) throw new Error('Unknown fieldbook ID: ' + id);
  const text = readFileSync(new URL(domain.file, directory), 'utf8');
  const section = text.split(/^## /m).find(s => s.startsWith(id + ': '));
  if (!section) throw new Error('Missing fieldbook entry: ' + id);
  return '## ' + section.trim();
}

if (requested.length > 2) {
  console.error('Usage: node draw.mjs [parameter-id [parameter-id]]');
  process.exitCode = 2;
} else {
  try {
    const ids = requested.length ? requested : draw();
    console.log(ids.map(entry).join('\n\n'));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

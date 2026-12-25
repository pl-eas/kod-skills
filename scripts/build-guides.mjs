// Junta todas las fichas (<área>/skills/<nombre>/SKILL.md) en guides.json, el índice que KOD lee
// para mostrar la guía que corresponde a cada pedido sin que nadie tenga que instalarla.
// Uso: node scripts/build-guides.mjs        (escribe guides.json)
//      node scripts/build-guides.mjs --check (falla si guides.json no está al día)
import { readdirSync, readFileSync, writeFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');

// Título de cada área, de la tabla del README.
const areaTitles = {};
for (const line of readFileSync(join(root, 'README.md'), 'utf8').split('\n')) {
  const match = line.match(/^\| \[([^\]]+)\]\(([^/)]+)\/\) \|/);
  if (match) areaTitles[match[2]] = match[1];
}

function frontmatter(text) {
  const match = text.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!match) return { data: {}, body: text };
  const data = {};
  for (const line of match[1].split('\n')) {
    const pair = line.match(/^([a-zA-Z_-]+):\s*(.*)$/);
    if (pair) data[pair[1]] = pair[2].trim().replace(/^["']|["']$/g, '');
  }
  return { data, body: text.slice(match[0].length).trim() };
}

// Áreas para quien construye apps, no para atender clientes: no se ofrecen a las IA conectadas a KOD.
const notGuides = new Set(['apps']);

const guides = [];
for (const area of readdirSync(root).sort()) {
  if (notGuides.has(area)) continue;
  const skillsDir = join(root, area, 'skills');
  if (!existsSync(skillsDir) || !statSync(skillsDir).isDirectory()) continue;
  for (const name of readdirSync(skillsDir).sort()) {
    const file = join(skillsDir, name, 'SKILL.md');
    if (!existsSync(file)) continue;
    const { data, body } = frontmatter(readFileSync(file, 'utf8'));
    if (!data.name || !data.description) throw new Error(`${file}: falta name o description`);
    guides.push({
      name: data.name,
      area,
      areaTitle: areaTitles[area] ?? area,
      base: data.name.endsWith('-base'),
      description: data.description,
      path: `${area}/skills/${name}/SKILL.md`,
      body,
    });
  }
}

const out = `${JSON.stringify({ version: 1, guides }, null, 2)}\n`;
const target = join(root, 'guides.json');
if (process.argv.includes('--check')) {
  const current = existsSync(target) ? readFileSync(target, 'utf8') : '';
  if (current !== out) {
    console.error('guides.json no está al día: corre node scripts/build-guides.mjs');
    process.exit(1);
  }
  console.log(`guides.json al día (${guides.length} fichas)`);
} else {
  writeFileSync(target, out);
  console.log(`guides.json: ${guides.length} fichas`);
}

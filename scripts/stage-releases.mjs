import { mkdir, readFile, readdir, unlink, writeFile } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
const bundle = new URL('../.release-build/', import.meta.url);
const planPath = new URL('release-plan.json', dist);
const plan = JSON.parse(await readFile(planPath, 'utf8'));
const releases = {};

for (const { id, at, ready } of plan) {
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(id) || !Number.isFinite(Date.parse(at))) {
    throw new Error('Invalid release information for ' + id);
  }

  const page = new URL('blog/' + id + '/index.html', dist);
  const html = await readFile(page, 'utf8');
  releases[id] = { at: Date.parse(at), html: ready ? html : null };
  await unlink(page);
}

const notFound = await readFile(new URL('404.html', dist), 'utf8');
const feeds = {};
for (const name of await readdir(dist)) {
  if (name !== 'rss.xml' && !/^sitemap-\d+\.xml$/.test(name)) continue;
  const file = new URL(name, dist);
  feeds['/' + name] = await readFile(file, 'utf8');
  await unlink(file);
}

await unlink(planPath);
await mkdir(bundle, { recursive: true });
await writeFile(new URL('release-data.mjs', bundle),
  'export const releases = ' + JSON.stringify(releases) + ';\n' +
  'export const feeds = ' + JSON.stringify(feeds) + ';\n' +
  'export const notFound = ' + JSON.stringify(notFound) + ';\n');

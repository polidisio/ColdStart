#!/usr/bin/env node
/**
 * Sincroniza el contenido del vault de Obsidian con el blog.
 *
 *   Proyectos:  <VAULT>/notes/projects/apps/*.md  -> src/content/projects/<slug>.md  (+ public/images/projects/<slug>/)
 *   Artículos:  <VAULT>/notes/projects/blog/*.md  -> src/content/posts/<slug>.md     (+ public/images/posts/<slug>/)
 *
 * Solo se publican las notas con `blog.publish: true`.
 *
 * Uso:   npm run sync:vault
 * Env:   VAULT_DIR            raíz del vault (por defecto, el vault Saraiba en iCloud)
 *        VAULT_PROJECTS_DIR   subcarpeta de proyectos (por defecto notes/projects/apps)
 *        VAULT_POSTS_DIR      subcarpeta de artículos (por defecto notes/projects/blog)
 *
 * Los ficheros generados se sobrescriben: la fuente de verdad es la nota del vault.
 * El build de Cloudflare NO necesita el vault; se sincroniza en local y se hace commit.
 */
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { parse as parseYaml } from 'yaml';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const VAULT =
  process.env.VAULT_DIR ??
  path.join(os.homedir(), 'Library/Mobile Documents/iCloud~md~obsidian/Documents/Saraiba');
const SRC_PROJECTS = path.join(VAULT, process.env.VAULT_PROJECTS_DIR ?? 'notes/projects/apps');
const SRC_POSTS = path.join(VAULT, process.env.VAULT_POSTS_DIR ?? 'notes/projects/blog');
const OUT = {
  projects: { md: path.join(ROOT, 'src/content/projects'), img: path.join(ROOT, 'public/images/projects'), url: '/images/projects' },
  posts: { md: path.join(ROOT, 'src/content/posts'), img: path.join(ROOT, 'public/images/posts'), url: '/images/posts' },
};
const MANIFEST = path.join(ROOT, 'scripts/.vault-sync-manifest.json');

const STATUSES = ['activo', 'en desarrollo', 'archivado'];
const URL_FIELDS = ['repoUrl', 'appStoreUrl', 'websiteUrl', 'privacyUrl'];
const q = (v) => JSON.stringify(String(v));
const isDate = (v) => /^\d{4}-\d{2}-\d{2}$/.test(String(v));

if (!fs.existsSync(SRC_PROJECTS)) {
  console.error(`No existe la carpeta de proyectos del vault: ${SRC_PROJECTS}\nDefine VAULT_DIR o VAULT_PROJECTS_DIR.`);
  process.exit(1);
}

/** Misma regla que github-slugger (ids de encabezados de Astro). */
const slugify = (text) =>
  text.trim().toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, '').replace(/ /g, '-');

const errors = [];

/** Lee las notas publicables (blog.publish: true) de una carpeta. */
function readNotes(dir) {
  const notes = [];
  if (!fs.existsSync(dir)) return notes;
  for (const file of fs.readdirSync(dir).filter((f) => f.endsWith('.md')).sort()) {
    const raw = fs.readFileSync(path.join(dir, file), 'utf8');
    const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
    if (!m) continue;
    let fm;
    try {
      fm = parseYaml(m[1]) ?? {};
    } catch (e) {
      errors.push(`${file}: frontmatter YAML inválido (${e.message})`);
      continue;
    }
    if (!fm.blog || fm.blog.publish !== true) continue;
    const slug = String(fm.blog.slug ?? file.replace(/\.md$/, ''));
    if (!/^[a-z0-9-]+$/.test(slug)) errors.push(`${file}: slug inválido "${slug}"`);
    const title = String(fm.blog.title ?? fm.title ?? '');
    if (!title) errors.push(`${file}: falta title`);
    notes.push({ file, dir, slug, title, blog: fm.blog, body: m[2] });
  }
  return notes;
}

const projects = readNotes(SRC_PROJECTS);
const posts = readNotes(SRC_POSTS);

for (const n of projects) {
  for (const key of ['summary', 'platform']) if (!n.blog[key]) errors.push(`${n.file}: falta blog.${key}`);
  if (!STATUSES.includes(n.blog.status)) errors.push(`${n.file}: blog.status debe ser ${STATUSES.join(' | ')}`);
  for (const key of URL_FIELDS) {
    if (n.blog[key]) {
      try { new URL(n.blog[key]); } catch { errors.push(`${n.file}: blog.${key} no es una URL válida`); }
    }
  }
}
const projectSlugs = projects.map((n) => n.slug);
for (const n of posts) {
  if (!n.blog.description) errors.push(`${n.file}: falta blog.description`);
  if (!isDate(n.blog.pubDate)) errors.push(`${n.file}: blog.pubDate debe ser AAAA-MM-DD`);
  if (n.blog.updatedDate && !isDate(n.blog.updatedDate)) errors.push(`${n.file}: blog.updatedDate debe ser AAAA-MM-DD`);
  if (!projectSlugs.includes(String(n.blog.project))) {
    errors.push(`${n.file}: blog.project "${n.blog.project}" no es un proyecto publicado (${projectSlugs.join(', ')})`);
  }
  if (n.blog.tags !== undefined && !Array.isArray(n.blog.tags)) errors.push(`${n.file}: blog.tags debe ser una lista`);
}
for (const [label, list] of [['proyecto', projects], ['artículo', posts]]) {
  const s = list.map((n) => n.slug);
  for (const dup of new Set(s.filter((x, i) => s.indexOf(x) !== i))) errors.push(`slug de ${label} duplicado: ${dup}`);
}
if (errors.length) {
  console.error('Errores en las notas del vault:\n- ' + errors.join('\n- '));
  process.exit(1);
}

/** Copia un asset del vault a public/ y devuelve su URL pública (o null si no existe). */
function publishAsset(kind, note, ref, warn) {
  if (/^(https?:|\/|data:)/i.test(ref)) return ref;
  const clean = decodeURI(ref).replace(/^\.\//, '');
  const abs = path.join(note.dir, clean);
  if (!fs.existsSync(abs)) {
    warn(`asset no encontrado: ${ref}`);
    return null;
  }
  const dir = path.join(OUT[kind].img, note.slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(abs, path.join(dir, path.basename(abs)));
  return `${OUT[kind].url}/${note.slug}/${encodeURI(path.basename(abs))}`;
}

function transformBody(kind, note, dupText, warn) {
  // Protege bloques de código y código en línea: no se transforma nada dentro
  const saved = [];
  const protect = (m) => `\u0000${saved.push(m) - 1}\u0000`;
  let out = note.body
    .replace(/^(```|~~~)[\s\S]*?^\1[ \t]*$/gm, protect)
    .replace(/`[^`\n]+`/g, protect);
  out = out.replace(/^\s*# .*\r?\n/, '');                  // el H1 lo pinta la cabecera
  out = out.replace(/%%[\s\S]*?%%/g, '');                  // comentarios de Obsidian
  // Si el primer párrafo repite el resumen (ya está en la cabecera), se quita
  out = out.replace(/^\s*([^\n]+)\r?\n/, (m, first) => (first.trim() === String(dupText).trim() ? '' : m));
  out = out.replace(/!\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g, (_, r) => `![](${r.trim().replace(/ /g, '%20')})`);
  out = out.replace(/\[\[#([^\]|]+)\|([^\]]+)\]\]/g, (_, h, t) => `[${t}](#${slugify(h)})`);
  out = out.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2');  // enlaces a otras notas -> solo texto
  out = out.replace(/\[\[([^\]]+)\]\]/g, (_, t) => t.replace(/^#/, ''));
  out = out.replace(/\]\(#([^)]+)\)/g, (_, h) => `](#${slugify(decodeURIComponent(h))})`);
  out = out.replace(/(!\[[^\]]*\]\()([^)\s]+)(\))/g, (all, a, ref, c) => {
    const url = publishAsset(kind, note, ref, warn);
    return url ? a + url + c : all;
  });
  out = out.replace(/\u0000(\d+)\u0000/g, (_, i) => saved[Number(i)]);
  return out.trim() + '\n';
}

// Limpieza de lo generado en la sincronización anterior
let previous = { projects: [], posts: [] };
try {
  const prev = JSON.parse(fs.readFileSync(MANIFEST, 'utf8'));
  previous = { projects: prev.projects ?? prev.slugs ?? [], posts: prev.posts ?? [] };
} catch {}
const current = { projects: projectSlugs, posts: posts.map((n) => n.slug) };
for (const kind of ['projects', 'posts']) {
  fs.mkdirSync(OUT[kind].md, { recursive: true });
  fs.mkdirSync(OUT[kind].img, { recursive: true });
  for (const slug of new Set([...previous[kind], ...current[kind]])) {
    fs.rmSync(path.join(OUT[kind].md, `${slug}.md`), { force: true });
    fs.rmSync(path.join(OUT[kind].img, slug), { recursive: true, force: true });
  }
}

const warnings = [];
const header = (kind, note) =>
  `# GENERADO por scripts/sync-vault.mjs desde ${kind === 'projects' ? 'notes/projects/apps' : 'notes/projects/blog'}/${note.file}. No editar: se sobrescribe.`;

for (const note of projects) {
  const warn = (msg) => warnings.push(`${note.file}: ${msg}`);
  const { blog, slug } = note;
  const lines = [
    '---', header('projects', note),
    `title: ${q(note.title)}`, `slug: ${q(slug)}`, `summary: ${q(blog.summary)}`,
    `status: ${q(blog.status)}`, `platform: ${q(blog.platform)}`,
  ];
  for (const key of URL_FIELDS) if (blog[key]) lines.push(`${key}: ${q(blog[key])}`);
  for (const key of ['icon', 'cover']) {
    if (!blog[key]) continue;
    const url = publishAsset('projects', note, blog[key], warn);
    if (url) lines.push(`${key}: ${q(url)}`);
  }
  lines.push(`order: ${Number.isInteger(blog.order) ? blog.order : 0}`, '---', '');
  fs.writeFileSync(path.join(OUT.projects.md, `${slug}.md`), lines.join('\n') + '\n' + transformBody('projects', note, blog.summary, warn));
}

for (const note of posts) {
  const warn = (msg) => warnings.push(`${note.file}: ${msg}`);
  const { blog, slug } = note;
  const lines = [
    '---', header('posts', note),
    `title: ${q(note.title)}`, `description: ${q(blog.description)}`,
    `pubDate: ${String(blog.pubDate)}`,
  ];
  if (blog.updatedDate) lines.push(`updatedDate: ${String(blog.updatedDate)}`);
  lines.push(`project: ${q(blog.project)}`);
  lines.push(`tags: [${(blog.tags ?? []).map(q).join(', ')}]`);
  lines.push(`draft: ${blog.draft === true ? 'true' : 'false'}`);
  if (blog.cover) {
    const url = publishAsset('posts', note, blog.cover, warn);
    if (url) lines.push(`cover: ${q(url)}`);
  }
  lines.push('---', '');
  fs.writeFileSync(path.join(OUT.posts.md, `${slug}.md`), lines.join('\n') + '\n' + transformBody('posts', note, blog.description, warn));
}

fs.writeFileSync(MANIFEST, JSON.stringify({ projects: current.projects.sort(), posts: current.posts.sort() }, null, 2) + '\n');

console.log(`Sincronizados ${projects.length} proyectos (${SRC_PROJECTS})`);
for (const n of projects) console.log(`  ${n.blog.status.padEnd(13)} ${n.slug}`);
console.log(`Sincronizados ${posts.length} artículos (${SRC_POSTS})`);
for (const n of posts) console.log(`  ${n.blog.draft === true ? 'borrador    ' : 'publicado   '} ${n.slug}  [${n.blog.project}]`);
if (warnings.length) console.warn('\nAvisos:\n- ' + warnings.join('\n- '));

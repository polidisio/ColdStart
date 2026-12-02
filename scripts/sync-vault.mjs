#!/usr/bin/env node
/**
 * Sincroniza los proyectos del vault de Obsidian con el blog.
 *
 * Fuente:  <VAULT>/notes/projects/apps/*.md  (solo notas con `blog.publish: true`)
 * Destino: src/content/projects/<slug>.md  +  public/images/projects/<slug>/*
 *
 * Uso:   npm run sync:vault
 * Env:   VAULT_DIR            raíz del vault (por defecto, el vault Saraiba en iCloud)
 *        VAULT_PROJECTS_DIR   subcarpeta con las notas (por defecto notes/projects/apps)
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
const SRC = path.join(VAULT, process.env.VAULT_PROJECTS_DIR ?? 'notes/projects/apps');
const OUT_MD = path.join(ROOT, 'src/content/projects');
const OUT_IMG = path.join(ROOT, 'public/images/projects');
const MANIFEST = path.join(ROOT, 'scripts/.vault-sync-manifest.json');

const STATUSES = ['activo', 'en desarrollo', 'archivado'];
const URL_FIELDS = ['repoUrl', 'appStoreUrl', 'websiteUrl', 'privacyUrl'];
const q = (v) => JSON.stringify(String(v));

if (!fs.existsSync(SRC)) {
  console.error(`No existe la carpeta del vault: ${SRC}\nDefine VAULT_DIR o VAULT_PROJECTS_DIR.`);
  process.exit(1);
}

/** Misma regla que github-slugger (ids de encabezados de Astro). */
const slugify = (text) =>
  text.trim().toLowerCase().replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, '').replace(/ /g, '-');

const errors = [];
const notes = [];

for (const file of fs.readdirSync(SRC).filter((f) => f.endsWith('.md')).sort()) {
  const raw = fs.readFileSync(path.join(SRC, file), 'utf8');
  const m = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!m) continue;
  let fm;
  try {
    fm = parseYaml(m[1]) ?? {};
  } catch (e) {
    errors.push(`${file}: frontmatter YAML inválido (${e.message})`);
    continue;
  }
  const blog = fm.blog;
  if (!blog || blog.publish !== true) continue;

  const slug = String(blog.slug ?? file.replace(/\.md$/, ''));
  if (!/^[a-z0-9-]+$/.test(slug)) errors.push(`${file}: slug inválido "${slug}"`);
  const title = String(blog.title ?? fm.title ?? '');
  if (!title) errors.push(`${file}: falta title`);
  for (const key of ['summary', 'platform']) if (!blog[key]) errors.push(`${file}: falta blog.${key}`);
  if (!STATUSES.includes(blog.status)) errors.push(`${file}: blog.status debe ser ${STATUSES.join(' | ')}`);
  for (const key of URL_FIELDS) {
    if (blog[key]) {
      try { new URL(blog[key]); } catch { errors.push(`${file}: blog.${key} no es una URL válida`); }
    }
  }
  notes.push({ file, slug, title, blog, body: m[2] });
}

const slugs = notes.map((n) => n.slug);
for (const s of new Set(slugs.filter((s, i) => slugs.indexOf(s) !== i))) errors.push(`slug duplicado: ${s}`);
if (errors.length) {
  console.error('Errores en las notas del vault:\n- ' + errors.join('\n- '));
  process.exit(1);
}

fs.mkdirSync(OUT_MD, { recursive: true });
fs.mkdirSync(OUT_IMG, { recursive: true });

/** Copia un asset del vault a public/ y devuelve su URL pública (o null si no existe). */
function publishAsset(slug, ref, warn) {
  if (/^(https?:|\/|data:)/i.test(ref)) return ref;
  const clean = decodeURI(ref).replace(/^\.\//, '');
  const abs = path.join(SRC, clean);
  if (!fs.existsSync(abs)) {
    warn(`asset no encontrado: ${ref}`);
    return null;
  }
  const dir = path.join(OUT_IMG, slug);
  fs.mkdirSync(dir, { recursive: true });
  fs.copyFileSync(abs, path.join(dir, path.basename(abs)));
  return `/images/projects/${slug}/${encodeURI(path.basename(abs))}`;
}

function transformBody(body, note, warn) {
  // Protege bloques de código y código en línea: no se transforma nada dentro
  const saved = [];
  const protect = (m) => `\u0000${saved.push(m) - 1}\u0000`;
  let out = body
    .replace(/^(```|~~~)[\s\S]*?^\1[ \t]*$/gm, protect)
    .replace(/`[^`\n]+`/g, protect);
  out = out.replace(/^\s*# .*\r?\n/, '');                 // el H1 lo pinta la cabecera
  out = out.replace(/%%[\s\S]*?%%/g, '');                  // comentarios de Obsidian
  // Si el primer párrafo repite el resumen (ya está en la cabecera), se quita
  out = out.replace(/^\s*([^\n]+)\r?\n/, (m, first) => (first.trim() === String(note.blog.summary).trim() ? '' : m));
  out = out.replace(/!\[\[([^\]|]+)(?:\|[^\]]*)?\]\]/g, (_, r) => `![](${r.trim().replace(/ /g, '%20')})`);
  out = out.replace(/\[\[#([^\]|]+)\|([^\]]+)\]\]/g, (_, h, t) => `[${t}](#${slugify(h)})`);
  out = out.replace(/\[\[([^\]|]+)\|([^\]]+)\]\]/g, '$2');  // enlaces a otras notas -> solo texto
  out = out.replace(/\[\[([^\]]+)\]\]/g, (_, t) => t.replace(/^#/, ''));
  out = out.replace(/\]\(#([^)]+)\)/g, (_, h) => `](#${slugify(decodeURIComponent(h))})`);
  out = out.replace(/(!\[[^\]]*\]\()([^)\s]+)(\))/g, (all, a, ref, c) => {
    const url = publishAsset(note.slug, ref, warn);
    return url ? a + url + c : all;
  });
  out = out.replace(/\u0000(\d+)\u0000/g, (_, i) => saved[Number(i)]);
  return out.trim() + '\n';
}

// Limpieza de lo generado en la sincronización anterior
let previous = [];
try { previous = JSON.parse(fs.readFileSync(MANIFEST, 'utf8')).slugs ?? []; } catch {}
for (const slug of new Set([...previous, ...slugs])) {
  fs.rmSync(path.join(OUT_MD, `${slug}.md`), { force: true });
  fs.rmSync(path.join(OUT_IMG, slug), { recursive: true, force: true });
}

const warnings = [];
for (const note of notes) {
  const warn = (msg) => warnings.push(`${note.file}: ${msg}`);
  const { blog, slug } = note;
  const lines = [
    '---',
    `# GENERADO por scripts/sync-vault.mjs desde notes/projects/apps/${note.file}. No editar: se sobrescribe.`,
    `title: ${q(note.title)}`,
    `slug: ${q(slug)}`,
    `summary: ${q(blog.summary)}`,
    `status: ${q(blog.status)}`,
    `platform: ${q(blog.platform)}`,
  ];
  for (const key of URL_FIELDS) if (blog[key]) lines.push(`${key}: ${q(blog[key])}`);
  for (const key of ['icon', 'cover']) {
    if (!blog[key]) continue;
    const url = publishAsset(slug, blog[key], warn);
    if (url) lines.push(`${key}: ${q(url)}`);
  }
  lines.push(`order: ${Number.isInteger(blog.order) ? blog.order : 0}`, '---', '');
  fs.writeFileSync(path.join(OUT_MD, `${slug}.md`), lines.join('\n') + '\n' + transformBody(note.body, note, warn));
}

fs.writeFileSync(MANIFEST, JSON.stringify({ slugs: slugs.sort() }, null, 2) + '\n');

console.log(`Sincronizados ${notes.length} proyectos desde ${SRC}`);
for (const n of notes) console.log(`  ${n.blog.status.padEnd(13)} ${n.slug}`);
if (warnings.length) console.warn('\nAvisos:\n- ' + warnings.join('\n- '));

import { getCollection, type CollectionEntry } from 'astro:content';

export type ProjectEntry = CollectionEntry<'projects'>;
export type PostEntry = CollectionEntry<'posts'>;

/**
 * Returns all projects sorted by `order` ascending, then by title.
 */
export async function getAllProjects(): Promise<ProjectEntry[]> {
  const projects = await getCollection('projects');
  return projects.sort((a, b) => {
    if (a.data.order !== b.data.order) {
      return a.data.order - b.data.order;
    }
    return a.data.title.localeCompare(b.data.title, 'es');
  });
}

/**
 * Returns all published (non-draft) posts sorted by `pubDate` descending.
 */
export async function getPublishedPosts(): Promise<PostEntry[]> {
  const posts = await getCollection('posts', ({ data }) => !data.draft);
  return posts.sort(
    (a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime(),
  );
}

export type PostLang = PostEntry['data']['lang'];

export interface PostGroup {
  /** Clave común del par ES/EN (id del original). */
  key: string;
  es?: PostEntry;
  en?: PostEntry;
  /** Versión por defecto en listados: ES si existe. */
  primary: PostEntry;
  variants: PostEntry[];
}

/** Clave de emparejado: `translationOf` si existe; si no, sufijo `-en`. */
export function translationKey(post: PostEntry): string {
  if (post.data.translationOf) return post.data.translationOf;
  if (post.data.lang === 'en' && post.id.endsWith('-en')) return post.id.slice(0, -3);
  return post.id;
}

/**
 * Agrupa pares ES/EN en una sola entrada de listado, conservando el orden
 * (fecha descendente) de la primera variante que aparece.
 */
export function groupPostsByTranslation(posts: PostEntry[]): PostGroup[] {
  const groups = new Map<string, PostGroup>();
  for (const post of posts) {
    const key = translationKey(post);
    let group = groups.get(key);
    if (!group) {
      group = { key, primary: post, variants: [] };
      groups.set(key, group);
    }
    group.variants.push(post);
    if (post.data.lang === 'es') group.es = post;
    else group.en = post;
    group.primary = group.es ?? group.en ?? post;
  }
  return [...groups.values()];
}

/** Cuenta artículos sin duplicar traducciones, por proyecto. */
export function countPostGroupsByProject(posts: PostEntry[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const group of groupPostsByTranslation(posts)) {
    const pid = group.primary.data.project.id;
    counts.set(pid, (counts.get(pid) ?? 0) + 1);
  }
  return counts;
}

/**
 * Formats a Date into a readable Spanish date string.
 */
export function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('es-ES', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
    timeZone: 'UTC', // pubDate es medianoche UTC: sin esto la fecha se desplaza según la zona del build
  }).format(date);
}

/**
 * Estimates reading time in minutes from Markdown body text.
 */
export function getReadingTime(body: string | undefined): number {
  if (!body) return 1;
  const words = body.trim().split(/\s+/).length;
  return Math.max(1, Math.ceil(words / 200));
}

export const STATUS_BADGE_CLASSES: Record<ProjectEntry['data']['status'], string> = {
  activo:
    'bg-emerald-500/10 text-emerald-700 ring-emerald-600/20 dark:bg-emerald-400/10 dark:text-emerald-300 dark:ring-emerald-400/20',
  'en desarrollo':
    'bg-amber-500/10 text-amber-700 ring-amber-600/20 dark:bg-amber-400/10 dark:text-amber-300 dark:ring-amber-400/20',
  archivado:
    'bg-zinc-500/10 text-zinc-600 ring-zinc-500/20 dark:bg-zinc-400/10 dark:text-zinc-400 dark:ring-zinc-400/20',
};

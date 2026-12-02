import type { APIRoute } from 'astro';
import { SITE } from '../config/site';
import { getAllProjects, getPublishedPosts } from '../lib/content';

export const GET: APIRoute = async () => {
  const [projects, posts] = await Promise.all([
    getAllProjects(),
    getPublishedPosts(),
  ]);

  const staticPaths = ['/', '/proyectos', '/articulos', '/etiquetas'];
  const projectPaths = projects.map((p) => `/proyectos/${p.data.slug}`);
  const postPaths = posts.map((p) => `/articulos/${p.id}`);

  const allUrls = [...staticPaths, ...projectPaths, ...postPaths].map(
    (path) => `  <url><loc>${SITE.url}${path}</loc></url>`,
  );

  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...allUrls,
    '</urlset>',
  ].join('\n');

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};

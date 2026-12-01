import { getCollection } from 'astro:content';

const byOrder = (a: { data: { order: number; title: string } }, b: { data: { order: number; title: string } }) =>
  a.data.order - b.data.order || a.data.title.localeCompare(b.data.title);

export async function getProjects() {
  return (await getCollection('projects', ({ data }) => import.meta.env.DEV || !data.draft)).sort(byOrder);
}

export async function getResearch() {
  return (await getCollection('research', ({ data }) => import.meta.env.DEV || !data.draft)).sort(byOrder);
}

/** A research entry gets its own page when it has body text; otherwise it links out. */
export function researchHref(entry: { id: string; body?: string; data: { doi?: string; url?: string } }) {
  if (entry.body?.trim()) return `/research/${entry.id}`;
  if (entry.data.doi) return `https://doi.org/${entry.data.doi}`;
  return entry.data.url;
}

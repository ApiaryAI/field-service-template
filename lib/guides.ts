import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { marked } from 'marked';
import { copy } from '../content/copy';
import { site } from '../content/site';
import { allServicePages } from './service-pages';

/* Guides are Markdown files in content/guides/<slug>.md with a small front matter block.
   Drafts are visible in `next dev` only; a production build includes published guides alone,
   and refuses to publish a guide that still carries an editorial note (copy.guides.notes,
   e.g. a paragraph starting "VERIFY: "). */

const DIR = join(process.cwd(), 'content', 'guides');
const NOTES = copy.guides.notes;
const MARKERS = NOTES.map((n) => n.marker.replace(/[^A-Za-z0-9_-]/g, '')).join('|');
const NOTE = new RegExp(`^(${MARKERS}): `, 'm');
const MARKER_LIST = NOTES.map((n) => `${n.marker}:`).join(' or ');

export interface Guide {
  slug: string;
  title: string;
  description: string;
  status: 'draft' | 'published';
  published: string;
  updated: string;
  services: string[];
  /** Service page slugs for the guide's help box, in order; without them, the first page for each service. */
  servicePages: string[];
  related: string[];
  image: string;
  imageAlt: string;
  imageCaption: string;
  html: string;
  hasNotes: boolean;
}

export function frontMatter(raw: string, file: string) {
  const m = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/);
  if (!m) throw new Error(`${file}: missing front matter`);
  const data: Record<string, string> = {};
  for (const line of m[1].split('\n')) {
    const i = line.indexOf(':');
    if (i > 0) data[line.slice(0, i).trim()] = line.slice(i + 1).trim().replace(/^"(.*)"$/, '$1');
  }
  return { data, body: m[2] };
}

const list = (v = '') => v.split(',').map((s) => s.trim()).filter(Boolean);

/** Editorial notes (questions for the expert, facts to verify) render as highlighted boxes in drafts. */
function render(body: string) {
  return (marked.parse(body, { async: false }) as string).replace(
    new RegExp(`<p>(${MARKERS}): ([\\s\\S]*?)<\\/p>`, 'g'),
    (_, kind: string, text: string) => {
      // Styled by position in copy.guides.notes (hk-note--1, hk-note--2), so the engine names no marker.
      const index = NOTES.findIndex((n) => n.marker === kind);
      return `<aside class="hk-note hk-note--${index + 1}"><strong>${NOTES[index].label}</strong> ${text}</aside>`;
    },
  );
}

function load(): Guide[] {
  // A site with no guides may have no content/guides folder at all.
  if (!existsSync(DIR)) return [];
  return readdirSync(DIR)
    .filter((f) => f.endsWith('.md'))
    .map((file) => {
      const { data, body } = frontMatter(readFileSync(join(DIR, file), 'utf8'), file);
      const guide: Guide = {
        slug: file.replace(/\.md$/, ''),
        title: data.title,
        description: data.description,
        status: data.status === 'published' ? 'published' : 'draft',
        published: data.published,
        updated: data.updated || data.published,
        services: list(data.services),
        servicePages: list(data.service_pages),
        related: list(data.related),
        image: data.image || '',
        imageAlt: data.image_alt || '',
        imageCaption: data.image_caption || '',
        html: render(body),
        hasNotes: NOTE.test(body),
      };
      if (!guide.title || !guide.description) throw new Error(`${file}: title and description are required`);
      if (guide.image && (!/^\/guides\/[a-z0-9-]+(?:\.svg|-1440\.webp)$/.test(guide.image) || !guide.imageAlt || !guide.imageCaption)) {
        throw new Error(`${file}: guide image needs a local SVG or -1440.webp photo, alternative text and caption`);
      }
      const unknown = guide.servicePages.filter((slug) => !allServicePages.some((p) => p.slug === slug));
      if (unknown.length) throw new Error(`${file}: unknown service_pages: ${unknown.join(', ')}`);
      if (guide.status === 'published' && guide.hasNotes) {
        throw new Error(`${file}: published but still has ${MARKER_LIST} notes. Resolve them or set status: draft.`);
      }
      return guide;
    });
}

const showDrafts = process.env.NODE_ENV !== 'production';

/** Guides visible in this build, newest first. */
export function getGuides(): Guide[] {
  return load()
    .filter((g) => showDrafts || g.status === 'published')
    .sort((a, b) => b.updated.localeCompare(a.updated));
}

export function getGuide(slug: string): Guide | undefined {
  return getGuides().find((g) => g.slug === slug);
}

/** The Guides section is only linked and indexed once it has enough real content. */
export const MIN_PUBLISHED = 3;
export const publishedCount = () => load().filter((g) => g.status === 'published').length;

/** Dates are stored as YYYY-MM-DD and shown the way the site's language (content/site.ts) writes them. */
export const formatDate = (iso: string) =>
  new Date(`${iso}T00:00:00`).toLocaleDateString(site.language, { day: 'numeric', month: 'long', year: 'numeric' });

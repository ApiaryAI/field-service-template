import Link from 'next/link';
import type { ReactNode } from 'react';
import { site } from '../content/site';

/** Replaces {name}, {phone} and {email} (and any extra tokens given) in content wording. */
export function fill(text: string, extra: Record<string, string> = {}) {
  const values: Record<string, string> = { name: site.name, phone: site.phone, email: site.email, ...extra };
  return text.replace(/\{(\w+)\}/g, (token, key: string) => (key in values ? values[key] : token));
}

/** Renders *words* in content wording in the accent colour. */
export function hl(text: string): ReactNode {
  const parts = text.split(/\*([^*]+)\*/);
  if (parts.length === 1) return text;
  return <>{parts.map((part, i) => (i % 2 ? <span key={i} className="hk-hl">{part}</span> : part))}</>;
}

/** Renders [link text](/path/) in content wording as a link to that page of the site. */
export function withLinks(text: string) {
  return text.split(/(\[[^\]]+\]\(\/[^)\s]*\))/).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\((\/[^)\s]*)\)$/);
    return link ? <Link key={i} href={link[2]}>{link[1]}</Link> : part;
  });
}

/** A photo from content/copy.ts: copy.home.heroPhoto, copy.home.intro.photo, copy.about.experience.photo.
    Leave it out (or null) for a business with no photo; the caption is optional. */
export interface SectionPhoto { src: string; srcSet?: string; alt: string; width: number; height: number; caption?: string }

import Link from 'next/link';
import { site } from '../content/site';

/** A second logo file for narrow screens, e.g. a stacked version of a wide one-line logo. */
interface NarrowLogo { src: string; width: number; height: number; maxWidth: number }
const narrowLogo = (site as { logoNarrow?: NarrowLogo | null }).logoNarrow;

/** The business logo from content/site.ts. With `narrow`, screens up to logoNarrow.maxWidth get that file instead. */
export function Logo({ className = '', priority = false, narrow = false }: { className?: string; priority?: boolean; narrow?: boolean }) {
  if (!site.logo) {
    return className.includes('hk-hero-logo')
      ? <img className={className} src="/logo.svg" width={480} height={126} alt="" />
      : <span className="hk-brand__label">Home</span>;
  }
  const img = (
    <img
      className={`hk-logo ${className}`}
      src={site.logo.src}
      alt={site.logo.alt}
      width={site.logo.width}
      height={site.logo.height}
      decoding="async"
      fetchPriority={priority ? 'high' : undefined}
    />
  );
  if (!narrow || !narrowLogo) return img;
  return (
    <picture>
      <source media={`(max-width: ${narrowLogo.maxWidth}px)`} srcSet={narrowLogo.src} width={narrowLogo.width} height={narrowLogo.height} />
      {img}
    </picture>
  );
}

/** Home link carrying the official logo, for the header and footer. */
export function Brand({ size = 'md', showName = false }: { size?: 'md' | 'lg'; showName?: boolean }) {
  return (
    <Link href="/" className={`hk-brand hk-brand--${size}`} aria-label={site.homeLinkLabel}>
      {(!showName || site.logo) && <Logo priority={size === 'md'} narrow />}
      {showName && <span className="hk-brand__label">{site.name}</span>}
    </Link>
  );
}

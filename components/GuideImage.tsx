import type { Guide } from '../lib/guides';

export function GuideImage({ guide, thumbnail = false }: { guide: Guide; thumbnail?: boolean }) {
  if (!guide.image) return null;
  const photo = guide.image.endsWith('.webp');
  const widths = thumbnail ? [360, 720] : [720, 1440];
  return (
    <img
      className={thumbnail ? 'hk-guide-card__image' : undefined}
      src={guide.image}
      srcSet={photo ? widths.map((width) => guide.image.replace('-1440.webp', `-${width}.webp ${width}w`)).join(', ') : undefined}
      sizes={photo ? (thumbnail ? '(max-width: 760px) 90vw, (max-width: 1150px) 45vw, 360px' : '(max-width: 760px) 94vw, 720px') : undefined}
      width={photo ? 1440 : 760}
      height={photo ? 960 : 620}
      alt={thumbnail ? '' : guide.imageAlt}
      loading={thumbnail ? 'lazy' : undefined}
      decoding="async"
    />
  );
}

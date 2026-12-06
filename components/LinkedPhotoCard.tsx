import Link from 'next/link';
import type { ReactNode } from 'react';
import { Arrow } from './blocks';

type Props = {
  href: string;
  image: ReactNode;
  kind: string;
  title: string;
  /** A short line under the title, such as where a person is based. */
  place?: string;
  summary?: string;
  action: string;
  heading?: 'h2' | 'h3' | 'h4';
};

export function LinkedPhotoCard({ href, image, kind, title, place, summary, action, heading: Heading = 'h3' }: Props) {
  return (
    <Link className="hk-project" href={href}>
      {image}
      <div className="hk-project__body">
        <p className="hk-project__kind">{kind}</p>
        <Heading className="hk-project__title">{title}</Heading>
        {place && <p className="hk-project__place">{place}</p>}
        {summary && <p className="hk-project__summary">{summary}</p>}
        <span className="btn btn--small hk-project__more">{action} <Arrow /></span>
      </div>
    </Link>
  );
}

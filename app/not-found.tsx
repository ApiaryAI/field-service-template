import Link from 'next/link';
import { copy } from '../content/copy';
import { company } from '../lib/content';

export default function NotFound() {
  return (
    <section className="hk-404">
      <div className="container">
        <p className="hk-404__display" aria-hidden="true"><span>{copy.notFound.display}</span>404</p>
        <h1>{copy.notFound.title}</h1>
        <p className="lede">{copy.notFound.text}</p>
        <div className="hk-hero__actions">
          <Link className="btn" href="/">{copy.notFound.homeButton}</Link>
          <a className="btn btn--ghost" href={company.phoneHref}>Call {company.phone}</a>
        </div>
      </div>
    </section>
  );
}

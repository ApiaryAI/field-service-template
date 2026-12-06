import { copy } from '../content/copy';
import { teamProfile } from '../lib/content';

import type { Employee } from '../lib/employees';

export function EmployeePortrait({ member, card = false }: { member: Employee; card?: boolean }) {
  const className = card ? 'hk-project__image employee-portrait' : undefined;
  if (!member.photo) {
    const initials = member.name.split(/\s+/).map(word => word[0]).slice(0, 2).join('');
    return <span className={`employee-initials ${className ?? ''}`} aria-hidden="true">{initials}</span>;
  }
  return (
    <img className={className} src={member.photo} srcSet={member.photoSrcSet}
      sizes={card ? '(max-width: 580px) 100vw, (max-width: 1280px) 50vw, 610px' : '320px'}
      alt={card ? '' : `Portrait of ${member.name}`} width={360} height={360} loading="lazy" decoding="async" />
  );
}

export function CareerTimeline({ entries, label }: { entries: NonNullable<Employee['career']>; label: string }) {
  return (
    <ol className="hk-timeline" aria-labelledby={label}>
      {entries.map((entry, index) => (
        <li key={index} className="hk-timeline__item">
          <span className="hk-timeline__years">{entry.years}</span>
          <span className="hk-timeline__employer">{[entry.role, entry.employer].filter(Boolean).join(' · ')}</span>
        </li>
      ))}
    </ol>
  );
}

/** Full profile with career timeline, shown on About at /about/#team. */
export function TeamProfile() {
  // content/business.ts may set teamProfile to null for a business that shows no profile.
  if (!teamProfile) return null;
  const { name, role, portrait, summary, career } = teamProfile;
  return (
    <article className="hk-team__card reveal" aria-labelledby="hk-team-role">
      <div className="hk-team__portrait">
        <img
          src={portrait.src}
          srcSet={portrait.srcSet}
          sizes={portrait.sizes}
          alt={portrait.alt}
          width={portrait.width}
          height={portrait.height}
          loading="lazy"
          decoding="async"
        />
      </div>
      <div className="hk-team__body">
        <h3 id="hk-team-role" className="hk-team__role">{role}</h3>
        <p className="hk-team__name">{name}</p>
        <p className="hk-team__summary">{summary}</p>
        <h4 id="hk-team-career" className="hk-team__subhead">{copy.about.team.careerTitle}</h4>
        <CareerTimeline entries={career} label="hk-team-career" />
      </div>
    </article>
  );
}

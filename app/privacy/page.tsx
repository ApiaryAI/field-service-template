import type { Metadata } from 'next';
import { PolicyLayout } from '../../components/Policy';
import { POLICY_UPDATED, privacy as policy } from '../../content/policies';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata('/privacy/', policy.title, policy.description);

export default function Privacy() {
  return (
    <PolicyLayout eyebrow={policy.eyebrow} title={policy.heading} intro={policy.intro} updated={POLICY_UPDATED}>
      <policy.Body />
    </PolicyLayout>
  );
}

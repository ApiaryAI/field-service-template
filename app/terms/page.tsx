import type { Metadata } from 'next';
import { PolicyLayout } from '../../components/Policy';
import { POLICY_UPDATED, terms as policy } from '../../content/policies';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata('/terms/', policy.title, policy.description);

export default function Terms() {
  return (
    <PolicyLayout eyebrow={policy.eyebrow} title={policy.heading} intro={policy.intro} updated={POLICY_UPDATED}>
      <policy.Body />
    </PolicyLayout>
  );
}

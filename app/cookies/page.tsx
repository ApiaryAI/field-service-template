import type { Metadata } from 'next';
import { PolicyLayout } from '../../components/Policy';
import { POLICY_UPDATED, cookies as policy } from '../../content/policies';
import { pageMetadata } from '../../lib/seo';

export const metadata: Metadata = pageMetadata('/cookies/', policy.title, policy.description);

export default function Cookies() {
  return (
    <PolicyLayout eyebrow={policy.eyebrow} title={policy.heading} intro={policy.intro} updated={POLICY_UPDATED}>
      <policy.Body />
    </PolicyLayout>
  );
}

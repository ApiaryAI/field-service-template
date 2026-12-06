import { BusinessPolicy, type BusinessPolicyRecord } from '../../components/BusinessPolicy';
import policies from '../../content/business-policies.json';
import { notFound } from 'next/navigation';
import { company } from '../../lib/content';
import { on } from '../../lib/sections';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('/privacy-policy/', 'Business privacy policy', `Privacy policy for ${company.name} and its services.`);

export default function BusinessPrivacy() {
  // An empty content/business-policies.json is allowed while the section is off.
  const policy = (policies as BusinessPolicyRecord[])[0];
  if (!on('businessPolicies') || !policy) notFound();
  return <BusinessPolicy title="Privacy policy" blocks={policy.blocks} websitePolicy="/privacy/" websiteLabel="Read how this website handles your information" />;
}

import { BusinessPolicy, type BusinessPolicyRecord } from '../../components/BusinessPolicy';
import policies from '../../content/business-policies.json';
import { notFound } from 'next/navigation';
import { company } from '../../lib/content';
import { on } from '../../lib/sections';
import { pageMetadata } from '../../lib/seo';

export const metadata = pageMetadata('/terms-of-service/', 'Terms of service', `Terms of service for ${company.name}.`);

export default function ServiceTerms() {
  // An empty content/business-policies.json is allowed while the section is off.
  const policy = (policies as BusinessPolicyRecord[])[1];
  if (!on('businessPolicies') || !policy) notFound();
  return <BusinessPolicy title="Terms of service" blocks={policy.blocks} websitePolicy="/terms/" websiteLabel="Read the terms for using this website" />;
}

import { contactHref } from '../lib/demo';
import Link from 'next/link';
import { company } from '../lib/content';
import { PageHero } from './blocks';

type Block = { type: string; text: string };
/** One entry in content/business-policies.json: the privacy policy first, the terms of service second. */
export type BusinessPolicyRecord = { title: string; blocks: Block[] };

function policyText(text: string) {
  return text.split(/([A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,})/gi).map((part, i) =>
    part.includes('@') ? <a key={i} href={contactHref(`mailto:${part}`)}>{part}</a> : part,
  );
}

/** Preserves the existing service policies at their original public addresses. */
export function BusinessPolicy({ title, blocks, websitePolicy, websiteLabel }: {
  title: string;
  blocks: Block[];
  websitePolicy: string;
  websiteLabel: string;
}) {
  const content = [];
  for (let i = 0; i < blocks.length; i++) {
    const block = blocks[i];
    if (block.type === 'list-item') {
      const items = [];
      do {
        items.push(<li key={i}>{policyText(blocks[i].text)}</li>);
        i++;
      } while (blocks[i]?.type === 'list-item');
      i--;
      content.push(<ul key={`list-${i}`}>{items}</ul>);
    } else if (block.type === 'heading') {
      content.push(<h2 key={i}>{block.text}</h2>);
    } else {
      content.push(<p key={i}>{policyText(block.text)}</p>);
    }
  }
  return (
    <>
      <PageHero eyebrow={company.name} title={title} />
      <section className="section">
        <div className="container hk-policy">
          <p><Link href={websitePolicy}>{websiteLabel}</Link></p>
          <div className="hk-policy__body">{content}</div>
        </div>
      </section>
    </>
  );
}

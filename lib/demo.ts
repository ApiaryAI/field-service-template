// Only the example deployment sets this switch. Real business sites leave it unset.
export const IS_TEMPLATE_DEMO = process.env.NEXT_PUBLIC_TEMPLATE_DEMO === '1';

export function contactHref(href: string) {
  return IS_TEMPLATE_DEMO ? undefined : href;
}

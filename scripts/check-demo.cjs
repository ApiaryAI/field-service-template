// Check a running production demo build, without using any personal data.
const assert = require('node:assert/strict');

const origin = process.argv[2] ?? 'http://localhost:3000';
const routes = ['/', '/contact/', '/services/maintenance-yourtown/', '/about/capability-statement/'];

async function main() {
  for (const route of routes) {
    const response = await fetch(new URL(route, origin));
    assert.equal(response.status, 200, route);
    assert.match(response.headers.get('x-robots-tag') ?? '', /\bnoindex\b/, route);
    const html = await response.text();
    assert.match(html, /name="robots" content="noindex, nofollow"/, route);
    assert.match(html, /This is a fictional business/, route);
    assert.match(html, /<a href="https:\/\/danielnajda\.com\/" rel="nofollow">danielnajda\.com<\/a>/, route);
    assert.doesNotMatch(html, /href="(?:tel|mailto):/i, route);
    if (route.includes('/contact/') || route.includes('/services/')) {
      assert.match(html, /<details class="hk-demo-enquiry">/, route);
      assert.match(html, /Demo complete\. No enquiry was sent\./, route);
      assert.doesNotMatch(html, /<form\b/i, route);
    }
  }
  const robots = await (await fetch(new URL('/robots.txt', origin))).text();
  assert.match(robots, /Allow: \/(?:\r?\n|$)/i);
  assert.doesNotMatch(robots, /Sitemap:/i);
  const sitemap = await (await fetch(new URL('/sitemap.xml', origin))).text();
  assert.doesNotMatch(sitemap, /<loc>/i);
  // The endpoint must reject requests even if someone bypasses the example UI.
  const response = await fetch(new URL('/api/enquiries/', origin), { method: 'POST' });
  assert.equal(response.status, 404);
  console.log('Demo checks passed: pages, credit, contact controls, indexing and disabled endpoint.');
}

main().catch(error => { console.error(error); process.exitCode = 1; });

const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { transformSync } = require('next/dist/build/swc');

// Run after `npm run build`; production builds must set VERCEL_ENV=production.
// Default checks a preview build. --production checks Google-indexable metadata.
const root = process.cwd();
const production = process.argv.includes('--production');
const failures = [];
let checks = 0;
function check(name, fn) {
  checks++;
  try { fn(); console.log('PASS ' + name); }
  catch (error) { failures.push(name); console.error('FAIL ' + name + ': ' + error.message); }
}
function read(relative) { return fs.readFileSync(path.join(root, relative), 'utf8'); }
/** Loads section settings with their local JSON data. */
function loadContent(relative) {
  const source = transformSync(read(relative), {
    filename: relative, module: { type: 'commonjs' },
    jsc: { target: 'es2022', parser: { syntax: 'typescript' } },
  }).code;
  const module = { exports: {} };
  function loadJson(name) {
    if (!/^\.\/[a-z0-9-]+\.json$/.test(name)) throw new Error('Unexpected dependency: ' + name);
    return JSON.parse(read(path.join(path.dirname(relative), name)));
  }
  vm.runInNewContext(source, { module, exports: module.exports, require: loadJson });
  return module.exports.default;
}
const projectsOn = loadContent('content/sections.ts').projects.enabled;
// The business's own expectations (which project, which facts) are in content/checks/projects.cjs.
// A site with the projects section switched off needs no such file.
const example = projectsOn ? require(path.join(root, 'content/checks/projects.cjs')) : { slug: '', origin: '' };
const projectPath = `/projects/${example.slug}/`;
const origin = example.origin;
function built(route) {
  const name = route === '/' ? 'index' : route.replace(/^\/|\/$/g, '');
  return read('.next/server/app/' + name + '.html');
}
function attributes(tag) {
  return Object.fromEntries([...tag.matchAll(/([\w-]+)="([^"]*)"/g)].map(m => [m[1], m[2]]));
}
function hasLink(html, href) {
  return [...html.matchAll(/<a\b[^>]*>/gi)].some(m => {
    const actual = attributes(m[0]).href;
    return actual === href || actual === href.replace(/\/$/, '');
  });
}
if (!projectsOn) {
  check('projects are off: the listing page answers not found', () => {
    assert.equal(JSON.parse(read('.next/server/app/projects.meta')).status, 404);
  });
  check('projects are off: no page links to a project page', () => {
    const dir = path.join(root, '.next/server/app');
    const pages = fs.readdirSync(dir, { recursive: true }).filter(f => f.endsWith('.html') && !/^projects(\/|\.html$)/.test(f));
    assert(pages.length > 0, 'No built pages found; run the build first');
    for (const page of pages) {
      const hrefs = [...fs.readFileSync(path.join(dir, page), 'utf8').matchAll(/<a\b[^>]*>/gi)].map(m => attributes(m[0]).href);
      assert(!hrefs.some(href => /^\/projects(\/|$)/.test(href || '')), `${page} links to a project page`);
    }
  });
  check('projects are off: the sitemap lists no project page', () => {
    assert.doesNotMatch(read('.next/server/app/sitemap.xml.body'), /\/projects\//);
  });
  console.log(`${checks - failures.length}/${checks} project checks passed (projects section is off).`);
  process.exit(failures.length ? 1 : 0);
}
let project;
let projects = [];
let repairPath;
check('example project record is present, published and genuine', () => {
  projects = JSON.parse(read('content/projects.json'));
  const matches = projects.filter(p => p.slug === example.slug);
  assert.equal(matches.length, 1, 'Example project must be present exactly once; other jobs are allowed');
  project = matches[0];
  assert.equal(project.status, 'published');
  assert.equal(project.example, false);
  repairPath = `/services/${project.serviceSlug}/`;
  example.facts(project, assert);
});
check('selected project JPEGs exist and have meaningful alternative text', () => {
  assert(project, 'Project record required');
  example.images(project, assert);
  for (const image of project.images) {
    assert.match(image.src, /^\/projects\//);
    assert(!image.src.includes('..'));
    const bytes = fs.readFileSync(path.join(root, 'public', image.src));
    assert(bytes.length > 4 && bytes[0] === 0xff && bytes[1] === 0xd8, 'Expected JPEG start marker');
    assert(bytes.at(-2) === 0xff && bytes.at(-1) === 0xd9, 'Expected JPEG end marker');
    assert(image.alt.length > 20, 'Alternative text must describe the photograph');
  }
});
check('project listing exposes the example project', () => {
  const html = built('/projects/');
  assert.match(html, /<h1\b[^>]*>Projects<\/h1>/i);
  assert(hasLink(html, projectPath));
  example.listing(html, assert);
  assert.doesNotMatch(html, /Example project layout|example-maintenance-project/i);
});
check('project detail renders the work and links to its matching service', () => {
  const html = built(projectPath);
  example.detail(html, assert);
  assert(hasLink(html, repairPath));
  assert(hasLink(html, '/projects/'));
  assert.match(html, project.workType === 'ongoing' ? /What the site needs/ : /The problem/);
  assert.match(html, project.workType === 'ongoing' ? /Our service scope/ : /The work/);
  assert(project.images.every(image => html.includes('src="' + image.src + '"')));
});
check('matching service page links back to the project', () => {
  assert(hasLink(built(repairPath), projectPath));
});
check('global navigation and homepage expose projects', () => {
  const home = built('/');
  const header = home.match(/<header\b[\s\S]*?<\/header>/i)?.[0];
  assert(header && hasLink(header, '/projects/'), 'Header navigation must include Projects');
  const published = projects.filter(p => p.status === 'published' && !p.example);
  assert(published.some(p => hasLink(home, `/projects/${p.slug}/`)), 'Homepage must link to a genuine published project');
  assert.match(home, /Recent projects/i);
});
check('project canonical URLs and robots metadata match the build audience', () => {
  for (const route of ['/projects/', projectPath]) {
    const html = built(route);
    const tags = [...html.matchAll(/<(?:link|meta)\b[^>]*>/gi)].map(m => attributes(m[0]));
    assert(tags.some(a => a.rel === 'canonical' && a.href === origin + route));
    const robots = tags.find(a => a.name === 'robots');
    assert(robots, 'Missing explicit robots metadata');
    const directives = new Set(robots.content.toLowerCase().split(',').map(s => s.trim()));
    if (production) {
      assert(directives.has('index') && directives.has('follow'), 'Production projects must permit indexing and following');
      assert(!directives.has('noindex') && !directives.has('nofollow'));
    } else {
      assert(directives.has('noindex'), 'Preview projects must stay noindex');
    }
  }
});
check('sitemap contains the real project and listing', () => {
  const sitemap = read('.next/server/app/sitemap.xml.body');
  assert(sitemap.includes('<loc>' + origin + '/projects/</loc>'));
  assert(sitemap.includes('<loc>' + origin + projectPath + '</loc>'));
  assert(!sitemap.includes('example-maintenance-project'));
  const listing = built('/projects/');
  const home = built('/');
  for (const entry of projects) {
    const route = `/projects/${entry.slug}/`;
    if (entry.status === 'published' && !entry.example) {
      assert(hasLink(listing, route), `Listing omits published project ${entry.slug}`);
      assert(sitemap.includes('<loc>' + origin + route + '</loc>'), `Sitemap omits published project ${entry.slug}`);
    } else {
      assert(!hasLink(listing, route) && !hasLink(home, route), `Draft/example project ${entry.slug} is publicly linked`);
      assert(!sitemap.includes('<loc>' + origin + route + '</loc>'), `Draft/example project ${entry.slug} appears in sitemap`);
    }
  }
});
check('project loader supports future jobs and excludes drafts and examples', () => {
  assert(project, 'Project record required');
  const extra = { ...project, slug: 'another-genuine-job', workType: 'ongoing' };
  const draft = { ...project, slug: 'draft-job', status: 'draft' };
  const example = { ...project, slug: 'example-job', example: true };
  const source = transformSync(read('lib/projects.ts'), {
    filename: 'lib/projects.ts', module: { type: 'commonjs' },
    jsc: { target: 'es2022', parser: { syntax: 'typescript' } },
  }).code;
  const module = { exports: {} };
  vm.runInNewContext(source, {
    module, exports: module.exports,
    require: name => {
      if (name === '../content/projects.json') return [extra, draft, project, example];
      if (name === './service-pages') return { servicePages: [{ slug: project.serviceSlug }] };
      throw new Error('Unexpected project dependency: ' + name);
    },
  });
  const loaded = module.exports.getProjects();
  assert.deepEqual(Array.from(loaded, p => p.slug), [extra.slug, project.slug]);
  assert.equal(module.exports.getProject(draft.slug), undefined);
  assert.equal(module.exports.getProject(example.slug), undefined);
});
if (production) check('production robots.txt allows crawling and advertises sitemap', () => {
  const robots = read('.next/server/app/robots.txt.body');
  assert.match(robots, /User-Agent:\s*\*/i);
  assert.match(robots, /^Allow:\s*\/\s*$/im);
  assert(!/^Disallow:\s*\S/im.test(robots), 'Production robots must not block a project discovery path');
  assert(robots.includes('Sitemap: ' + origin + '/sitemap.xml'));
});
console.log(`${checks - failures.length}/${checks} project acceptance checks passed (${production ? 'production' : 'preview'}).`);
process.exitCode = failures.length ? 1 : 0;

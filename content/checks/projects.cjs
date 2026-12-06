/* Project checks for scripts/test-projects.cjs. Not read while sections.projects is off.

   They point at the sample job for now. When the first real job is written up: put it in
   content/projects.json in place of the sample, set `origin` to the site's address and `slug` to that project, and pin the
   job's confirmed facts in the four functions below so the wording cannot drift into unconfirmed claims.
   Each function gets Node's assert; throw (or fail an assert) to fail the check. */

module.exports = {
  origin: 'https://example.com',
  slug: 'sample-job-yourtown',

  /** Facts of the project record: only confirmed ones, no invented addresses, results or timings. */
  facts(project, assert) {
    assert.equal(project.workType, 'completed');
  },

  /** The project's photos: how many, which files, and what their descriptions must and must not say. */
  images(project, assert) {
    assert(project.images.length >= 1);
  },

  /** The /projects/ listing page's HTML. */
  listing(html, assert) {
    assert.match(html, /<h1\b/i);
  },

  /** The project's own page HTML. */
  detail(html, assert) {
    assert.match(html, /<h1\b/i);
  },
};

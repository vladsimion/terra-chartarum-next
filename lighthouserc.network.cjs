/*
 * The ADR 0004 budgets on the Atlas with the printing network (spec 012 T033). The budgets live once,
 * in lighthouserc.json (Constitution IX: numeric budgets are not restated); this config reuses its
 * assertions and only says what differs: the network layer and collection are held on the real
 * registry, so the site measured is the Atlas fixture with the network overlay laid over a copy of
 * it, built exactly as playwright.network.config.ts builds it, on a port of its own. The address is
 * the Atlas's whole state (ADR 0013), so each URL opens the network as a reader would reach it.
 */
const { ci } = require('./lighthouserc.json');

const base = 'http://localhost:4329';
const network = 'l=printing-network,roads&lens=collection&c=printing-network-fixtures';

/*
 * An Atlas address with layers loads MapLibre at once, so ADR 0004's Atlas page row applies to it,
 * not the general one (decided 2026-11-30, spec 012 T033): the script budget is the Atlas row's
 * 350 KB, the figure tests/atlas/build/budget.test.ts holds the first load to; and total blocking
 * time is not asserted, since the Atlas row's interaction budget (200 ms) and its 4.5 s to an
 * interactive map are measured by tests/atlas/perf/performance.spec.ts. Everything else is as
 * lighthouserc.json says.
 */
const ATLAS_SCRIPT_BYTES = 350 * 1024;
const general = ci.assert.assertions;
const { 'total-blocking-time': _tbt, ...withoutBlocking } = general;
const atlas = { ...withoutBlocking, 'resource-summary:script:size': ['error', { maxNumericValue: ATLAS_SCRIPT_BYTES }] };

module.exports = {
  ci: {
    collect: {
      url: [
        // the collection's default layers, opened on the production places
        `${base}/atlas/?y=1550&${network}`,
        // "See on the map" from the edition page: the network, marked where the edition was made
        `${base}/atlas/?y=1510&${network}&p=fixture-press-monastery`,
        // the edition page with its place roles and the link above
        `${base}/bibliography/fixture-entry-8/`,
      ],
      numberOfRuns: 3,
      startServerCommand:
        'rm -rf tests/atlas/.network-registry && cp -R tests/atlas/fixtures/registry tests/atlas/.network-registry && cp -R tests/atlas/fixtures/network/. tests/atlas/.network-registry && REGISTRY_ROOT=tests/atlas/.network-registry ASTRO_OUT_DIR=./dist-atlas-network SHELL_FIXTURES= npx astro build && ASTRO_OUT_DIR=./dist-atlas-network npx astro preview --port 4329 --ignore-lock',
      startServerReadyPattern: 'localhost:4329',
      // the build runs before the server starts, which takes longer than the default wait
      startServerReadyTimeout: 180000,
      settings: { chromeFlags: '--no-sandbox --headless=new' },
    },
    assert: {
      assertMatrix: [
        { matchingUrlPattern: '/atlas/', assertions: atlas },
        { matchingUrlPattern: '^(?!.*/atlas/)', assertions: general },
      ],
    },
  },
};

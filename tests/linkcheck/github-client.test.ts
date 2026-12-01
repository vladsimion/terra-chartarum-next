import { describe, expect, it } from 'vitest';
import { gitHubOver } from '../../src/linkcheck/pull-request.js';

/*
 * The real GitHub client over an injected fetch (spec 010 US4). It had no test of its own; these pin
 * what it sends and how it fails, so the request code can be shared without changing either.
 */
interface Sent {
  method: string;
  url: string;
  headers: Record<string, string>;
  body: unknown;
}

function fakeFetch(answer: (sent: Sent) => Response) {
  const sent: Sent[] = [];
  const fetchImpl = (async (url: string, init: RequestInit) => {
    const call: Sent = {
      method: String(init.method),
      url,
      headers: init.headers as Record<string, string>,
      body: init.body === undefined ? undefined : JSON.parse(String(init.body)),
    };
    sent.push(call);
    return answer(call);
  }) as unknown as typeof fetch;
  return { sent, fetchImpl };
}

const json = (value: unknown, status = 200) => new Response(JSON.stringify(value), { status, headers: { 'content-type': 'application/json' } });
const HEADERS = { authorization: 'Bearer t0k', accept: 'application/vnd.github+json', 'content-type': 'application/json' };

describe('gitHubOver', () => {
  it('opens a pull request and returns its number and address', async () => {
    const { sent, fetchImpl } = fakeFetch(() => json({ number: 7, html_url: 'https://github.com/o/r/pull/7' }, 201));
    const pr = await gitHubOver(fetchImpl, 'o/r', 't0k').openPullRequest({ head: 'b', base: 'main', title: 'T', body: 'B' });
    expect(pr).toEqual({ number: 7, url: 'https://github.com/o/r/pull/7' });
    expect(sent).toEqual([{ method: 'POST', url: 'https://api.github.com/repos/o/r/pulls', headers: HEADERS, body: { head: 'b', base: 'main', title: 'T', body: 'B' } }]);
  });

  it('branches from the tip of the base branch', async () => {
    const { sent, fetchImpl } = fakeFetch((call) => (call.method === 'GET' ? json({ object: { sha: 'abc' } }) : json({}, 201)));
    await gitHubOver(fetchImpl, 'o/r', 't0k', 'main').createBranch('linkcheck/x');
    expect(sent.map((s) => `${s.method} ${s.url}`)).toEqual([
      'GET https://api.github.com/repos/o/r/git/ref/heads/main',
      'POST https://api.github.com/repos/o/r/git/refs',
    ]);
    expect(sent[1]?.body).toEqual({ ref: 'refs/heads/linkcheck/x', sha: 'abc' });
  });

  it('names the method, route and status when GitHub refuses', async () => {
    const { fetchImpl } = fakeFetch(() => json({ message: 'Reference already exists' }, 422));
    await expect(gitHubOver(fetchImpl, 'o/r', 't0k').openPullRequest({ head: 'b', base: 'main', title: 'T', body: 'B' })).rejects.toThrow(
      'GitHub POST /pulls answered 422',
    );
  });

  it('lists the files changed by open archived-copy pull requests, and only those (author, 2026-12-01)', async () => {
    const { sent, fetchImpl } = fakeFetch((call) => {
      if (call.url.endsWith('/pulls?state=open&per_page=100')) {
        return json([
          { number: 3, head: { ref: 'linkcheck/archived-copies-2026-11-23' } },
          { number: 4, head: { ref: 'claude/something-else' } },
        ]);
      }
      if (call.url.endsWith('/pulls/3/files?per_page=100')) return json([{ filename: 'content/evidence/evidence-000001.yaml' }, { filename: 'content/evidence/evidence-000007.yaml' }]);
      return json([], 404);
    });
    const files = await gitHubOver(fetchImpl, 'o/r', 't0k').filesInOpenArchivePullRequests();
    expect([...files].sort()).toEqual(['content/evidence/evidence-000001.yaml', 'content/evidence/evidence-000007.yaml']);
    expect(sent.map((s) => s.url)).not.toContain('https://api.github.com/repos/o/r/pulls/4/files?per_page=100');
  });

  it('dispatches the registry workflow on the branch, with an empty answer', async () => {
    const { sent, fetchImpl } = fakeFetch(() => new Response(null, { status: 204 }));
    await gitHubOver(fetchImpl, 'o/r', 't0k').runGate('linkcheck/x');
    expect(sent).toEqual([
      { method: 'POST', url: 'https://api.github.com/repos/o/r/actions/workflows/registry.yml/dispatches', headers: HEADERS, body: { ref: 'linkcheck/x' } },
    ]);
  });

  it('says it could not start the gate when the dispatch is refused', async () => {
    const { fetchImpl } = fakeFetch(() => json({ message: 'Resource not accessible by integration' }, 403));
    await expect(gitHubOver(fetchImpl, 'o/r', 't0k').runGate('linkcheck/x')).rejects.toThrow('GitHub could not start the registry workflow on linkcheck/x: 403');
  });
});

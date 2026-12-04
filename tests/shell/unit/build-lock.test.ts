import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { afterEach, describe, expect, it } from 'vitest';
import { acquireBuildLock, buildLockIntegration } from '../../../src/integrations/build-lock.js';

const temps: string[] = [];
afterEach(() => {
  for (const t of temps.splice(0)) rmSync(t, { recursive: true, force: true });
});
const lockIn = () => {
  const d = mkdtempSync(path.join(tmpdir(), 'build-lock-'));
  temps.push(d);
  return path.join(d, 'astro-build.lock');
};
const holdAs = (lock: string, pid: number) => {
  mkdirSync(lock);
  writeFileSync(path.join(lock, 'pid'), String(pid));
};

/** A clock that only moves when the lock sleeps, so waiting costs no real time. */
function fakeClock() {
  let t = 0;
  const onSleep: Array<(t: number) => void> = [];
  return {
    now: () => t,
    sleep: async (ms: number) => {
      t += ms;
      for (const f of onSleep) f(t);
    },
    onSleep,
  };
}

describe('acquireBuildLock', () => {
  it('takes a free lock, records its pid, and gives it back on release', async () => {
    const lock = lockIn();
    const release = await acquireBuildLock(lock, { pid: 4242 });
    expect(readFileSync(path.join(lock, 'pid'), 'utf8')).toBe('4242');
    release();
    expect(existsSync(lock)).toBe(false);
  });

  it('waits while a live build holds it, then takes it once that build lets go', async () => {
    const lock = lockIn();
    holdAs(lock, 1111);
    const clock = fakeClock();
    clock.onSleep.push((t) => {
      if (t >= 3000) rmSync(lock, { recursive: true, force: true });
    });
    const waited: string[] = [];
    const release = await acquireBuildLock(lock, { pid: 2222, isAlive: () => true, ...clock, log: (m) => waited.push(m) });
    expect(clock.now()).toBeGreaterThanOrEqual(3000);
    expect(readFileSync(path.join(lock, 'pid'), 'utf8')).toBe('2222');
    expect(waited).toHaveLength(1);
    expect(waited[0]).toContain('1111');
    release();
  });

  it('takes over a lock left by a build that is no longer running', async () => {
    const lock = lockIn();
    holdAs(lock, 1111);
    const release = await acquireBuildLock(lock, { pid: 2222, isAlive: (pid) => pid !== 1111, ...fakeClock() });
    expect(readFileSync(path.join(lock, 'pid'), 'utf8')).toBe('2222');
    release();
  });

  it('gives up after its time limit, naming the build that holds the lock and the folder to remove', async () => {
    const lock = lockIn();
    holdAs(lock, 1111);
    await expect(acquireBuildLock(lock, { pid: 2222, isAlive: () => true, timeoutMs: 60_000, ...fakeClock() })).rejects.toThrow(/1111.*astro-build\.lock/s);
    expect(readFileSync(path.join(lock, 'pid'), 'utf8')).toBe('1111');
  });

  it('does not remove a lock another build has taken since', async () => {
    const lock = lockIn();
    const release = await acquireBuildLock(lock, { pid: 2222 });
    writeFileSync(path.join(lock, 'pid'), '3333');
    release();
    expect(readFileSync(path.join(lock, 'pid'), 'utf8')).toBe('3333');
  });
});

describe('buildLockIntegration', () => {
  type Hooks = ReturnType<typeof buildLockIntegration>['hooks'];
  const logger = { info: () => {}, warn: () => {}, error: () => {} };

  it('holds the lock from config setup to the end of a build', async () => {
    const lock = lockIn();
    const hooks = buildLockIntegration({ lock }).hooks as Hooks;
    await hooks['astro:config:setup']!({ command: 'build', logger } as never);
    expect(existsSync(lock)).toBe(true);
    await hooks['astro:build:done']!({ logger } as never);
    expect(existsSync(lock)).toBe(false);
  });

  it('takes no lock for the dev server, preview or sync', async () => {
    const lock = lockIn();
    const hooks = buildLockIntegration({ lock }).hooks as Hooks;
    for (const command of ['dev', 'preview', 'sync']) {
      await hooks['astro:config:setup']!({ command, logger } as never);
      expect(existsSync(lock), command).toBe(false);
    }
  });

  it('is the first integration in the site config, so the lock is held before any other hook writes', async () => {
    const config = readFileSync('astro.config.mjs', 'utf8');
    expect(config).toMatch(/integrations:\s*\[\s*buildLockIntegration\(\)/);
  });
});

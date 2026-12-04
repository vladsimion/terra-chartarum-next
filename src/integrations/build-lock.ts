import { mkdtempSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import type { AstroIntegration } from 'astro';

/*
 * One `astro build` at a time per checkout. Every build writes `.astro/content-modules.mjs` (the
 * modules of the registry it is building; Astro offers no setting to move it), the content store in
 * the cache folder and, for an output folder outside the project, `.astro/.prerender/`. Two builds at
 * once, say `npm test` beside a Playwright suite, rendered each other's registry or lost each other's
 * chunks (spec 012 T046). The lock makes the second build wait for the first.
 *
 * The lock is a folder holding the pid of the build that owns it. It is put in place whole with a
 * rename, so no build ever sees it without its pid. A lock whose build is no longer running is taken
 * over; so is one left by this same process, which can only be an in-process build that failed
 * before `astro:build:done`.
 */
export const DEFAULT_LOCK = path.join('node_modules', '.astro-build.lock');
const POLL_MS = 500;
const TIMEOUT_MS = 15 * 60 * 1000;

export interface LockOptions {
  pid?: number;
  isAlive?: (pid: number) => boolean;
  now?: () => number;
  sleep?: (ms: number) => Promise<void>;
  timeoutMs?: number;
  log?: (message: string) => void;
}

function processIsAlive(pid: number): boolean {
  try {
    process.kill(pid, 0);
    return true;
  } catch (error) {
    return (error as NodeJS.ErrnoException).code === 'EPERM';
  }
}

function holderOf(lock: string): number | undefined {
  try {
    const pid = Number(readFileSync(path.join(lock, 'pid'), 'utf8'));
    return Number.isInteger(pid) && pid > 0 ? pid : undefined;
  } catch {
    return undefined;
  }
}

function tryTake(lock: string, pid: number): boolean {
  const staging = mkdtempSync(`${lock}.staging-`);
  writeFileSync(path.join(staging, 'pid'), String(pid));
  try {
    renameSync(staging, lock);
    return true;
  } catch (error) {
    rmSync(staging, { recursive: true, force: true });
    const code = (error as NodeJS.ErrnoException).code;
    if (code === 'ENOTEMPTY' || code === 'EEXIST' || code === 'EPERM' || code === 'EACCES') return false;
    throw error;
  }
}

/** Waits for the lock and takes it; the function it returns gives it back. */
export async function acquireBuildLock(lock: string, options: LockOptions = {}): Promise<() => void> {
  const pid = options.pid ?? process.pid;
  const isAlive = options.isAlive ?? processIsAlive;
  const now = options.now ?? Date.now;
  const sleep = options.sleep ?? ((ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms)));
  const timeoutMs = options.timeoutMs ?? TIMEOUT_MS;
  const log = options.log ?? (() => {});
  const started = now();
  let announced = false;

  while (!tryTake(lock, pid)) {
    const holder = holderOf(lock);
    if (holder !== undefined && (holder === pid || !isAlive(holder))) {
      rmSync(lock, { recursive: true, force: true });
      continue;
    }
    if (now() - started >= timeoutMs) {
      throw new Error(`another astro build (pid ${holder ?? 'unknown'}) has held the build lock for ${Math.round(timeoutMs / 1000)} s; if no build is running, remove ${lock}`);
    }
    if (!announced) {
      log(`waiting for another astro build in this checkout (pid ${holder ?? 'unknown'}) to finish`);
      announced = true;
    }
    await sleep(POLL_MS);
  }

  const release = () => {
    process.off('exit', release);
    if (holderOf(lock) === pid) rmSync(lock, { recursive: true, force: true });
  };
  // a build that fails never reaches astro:build:done; the lock goes when its process does
  process.on('exit', release);
  return release;
}

export function buildLockIntegration(options: { lock?: string } = {}): AstroIntegration {
  const lock = options.lock ?? path.join(process.cwd(), DEFAULT_LOCK);
  let release: (() => void) | undefined;
  return {
    name: 'terra-chartarum:build-lock',
    hooks: {
      'astro:config:setup': async ({ command, logger }) => {
        if (command !== 'build' || release) return;
        release = await acquireBuildLock(lock, { log: (m) => logger.info(m) });
      },
      'astro:build:done': () => {
        release?.();
        release = undefined;
      },
    },
  };
}

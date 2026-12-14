import { isHydronymRow, type HydronymFile } from '../../registry/hydronyms.js';
import { projectPublic } from '../../registry/project.js';
import type { RegistryRecord } from '../../registry/types.js';
import { isObject } from '../../registry/values.js';

/*
 * Hydronym forms (ADR 0031 §3, §7; TCX-113): a layer built from the hydronym file and the
 * registry. It draws nothing yet: a river's course gets drawn only from a named basis, decided
 * later, never from a pin (Principle III). Each river with a public form is listed as not drawn;
 * a form whose river or source is held is left off and counted. Only the public view is read.
 * Pure: rows and records in, features out.
 */

const text = (value: unknown): string | undefined => (typeof value === 'string' && value.trim() !== '' ? value : undefined);

/** A record's name in words: its title, else its first name, else its id. */
function nameOf(record: Record<string, unknown>, id: string): string {
  const first = Array.isArray(record.names) ? record.names.find(isObject) : undefined;
  return text(record.title) ?? text(first?.name) ?? id;
}

export function hydronymFeatures(file: HydronymFile, records: readonly RegistryRecord[]): { features: never[]; withheld: number; unlocated: string[] } {
  const publicById = new Map(projectPublic(records).map((r) => [r.id, r]));
  const rivers = new Map<string, string>();
  let withheld = 0;
  for (const row of file.forms) {
    const riverId = isHydronymRow(row) ? text(row.river) : undefined;
    const sourceId = isHydronymRow(row) ? text(row.source) : undefined;
    const river = riverId ? publicById.get(riverId) : undefined;
    const source = sourceId ? publicById.get(sourceId) : undefined;
    if (!riverId || river?.family !== 'place' || source?.family !== 'source') {
      withheld += 1;
      continue;
    }
    rivers.set(riverId, `${riverId} (${nameOf(river, riverId)})`);
  }
  return { features: [], withheld, unlocated: [...rivers.values()].sort() };
}

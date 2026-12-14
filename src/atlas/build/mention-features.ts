import { parseDate } from '../../registry/dates.js';
import { isMentionRow, type MentionLayer } from '../../registry/mentions.js';
import { projectPublic } from '../../registry/project.js';
import type { RegistryRecord } from '../../registry/types.js';
import { isObject } from '../../registry/values.js';

/*
 * Ethnonym mentions (ADR 0030 §6–7, TCX-112): a layer built from its mentions file and the
 * registry, never drawn by hand. A mention whose place is located is a point there, so no
 * coordinate is stored twice (Principle V). A mention at an unlocated place (a region, a disputed
 * site) is listed by name and never pinned (Principle III). Only the public view is read: a mention
 * whose place, or every passage, is held is left off and counted. Pure: rows and records in,
 * features out.
 */

export interface MentionFeature {
  type: 'Feature';
  geometry: { type: 'Point'; coordinates: [number, number] };
  properties: Record<string, unknown> & { id: string; kind: string; place: string; label: string };
}

const text = (value: unknown): string | undefined => (typeof value === 'string' && value.trim() !== '' ? value : undefined);

function locationOf(place: Record<string, unknown>): [number, number] | null {
  const location = place.location;
  if (!isObject(location) || typeof location.lon !== 'number' || typeof location.lat !== 'number') return null;
  return [location.lon, location.lat];
}

/** A record's name in words: its title, else its first name, else its id. */
function nameOf(record: Record<string, unknown>, id: string): string {
  const first = Array.isArray(record.names) ? record.names.find(isObject) : undefined;
  return text(record.title) ?? text(first?.name) ?? id;
}

const byDate = (a: string, b: string) => (parseDate(a)?.earliest ?? 0) - (parseDate(b)?.earliest ?? 0);

export function mentionFeatures(
  layer: MentionLayer,
  layerId: string,
  rows: readonly unknown[],
  records: readonly RegistryRecord[],
): { features: MentionFeature[]; withheld: number; unlocated: string[] } {
  const publicRecords = projectPublic(records);
  const publicById = new Map(publicRecords.map((r) => [r.id, r]));
  const composedBy = new Map<string, string[]>();
  for (const e of publicRecords) {
    const target = e.target as { entity?: unknown; feature?: unknown } | undefined;
    const composed = text(e.valid_from);
    if (e.family !== 'evidence' || e.evidence_type !== 'textual' || target?.entity !== layerId || typeof target.feature !== 'string' || !composed) continue;
    composedBy.set(target.feature, [...(composedBy.get(target.feature) ?? []), composed]);
  }

  const features: MentionFeature[] = [];
  const unlocated: string[] = [];
  let withheld = 0;

  for (const row of rows) {
    const id = isMentionRow(row) ? text(row.id) : undefined;
    const kind = isMentionRow(row) ? text(row.kind) : undefined;
    const placeId = isMentionRow(row) ? text(row.place) : undefined;
    const place = placeId ? publicById.get(placeId) : undefined;
    const composed = [...new Set(id ? composedBy.get(id) ?? [] : [])].sort(byDate);
    if (!isMentionRow(row) || !id || !kind || !placeId || place?.family !== 'place' || composed.length === 0) {
      withheld += 1;
      continue;
    }
    const placeName = nameOf(place, placeId);
    const coordinates = locationOf(place);
    if (!coordinates) {
      unlocated.push(`${id} (${placeName})`);
      continue;
    }
    const from = String(row.valid_from);
    const to = String(row.valid_to);
    const contested = row.contested === true;
    const reconstruction = row.reconstruction === true;
    const what = kind === 'speech' ? 'Romance speech recorded' : `${layer.people} named`;
    const when = from === to ? from : `${from} to ${to}`;
    const qualifiers = [String(row.confidence), ...(contested ? ['contested'] : []), ...(reconstruction ? ['reconstructed'] : [])].join(', ');
    const label = `${what} at ${placeName}, reported ${when}; source${composed.length > 1 ? 's' : ''} composed ${composed.join(', ')} (${qualifiers})`;
    features.push({
      type: 'Feature',
      geometry: { type: 'Point', coordinates },
      properties: {
        id,
        kind,
        place: placeId,
        place_name: placeName,
        valid_from: from,
        valid_to: to,
        composed,
        confidence: String(row.confidence),
        contested,
        reconstruction,
        label,
        // the feature table and every list that names a feature read `name` (spec 005 FR-016)
        name: label,
      },
    });
  }

  features.sort((a, b) => (a.properties.id < b.properties.id ? -1 : a.properties.id > b.properties.id ? 1 : 0));
  return { features, withheld, unlocated: unlocated.sort() };
}

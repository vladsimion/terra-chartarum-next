import { projectPublic } from '../../registry/project.js';
import { isRow } from '../../registry/residence-intervals.js';
import type { RegistryRecord } from '../../registry/types.js';
import { isObject } from '../../registry/values.js';

/*
 * Residence intervals (ADR 0029 §8, TCX-85): a layer built from the interval rows and the registry,
 * never drawn by hand. Each interval is a point at its seat's location, so no coordinate is stored
 * twice (Principle V). Only the public view is read: an interval whose seat or prince is held is
 * not drawn, and the count of those comes back so the build can say so. The gate (RESIDENCE-*)
 * judges the rows; a row it would refuse is withheld here, never drawn. Pure: rows and records in,
 * features out.
 */

export interface ResidenceFeature {
  type: 'Feature';
  geometry: { type: 'Point'; coordinates: [number, number] };
  properties: Record<string, unknown> & { id: string; place: string; prince: string; label: string };
}

const text = (value: unknown): string | undefined => (typeof value === 'string' && value.trim() !== '' ? value : undefined);

function locationOf(place: Record<string, unknown> | undefined): [number, number] | null {
  const location = place?.location;
  if (!isObject(location) || typeof location.lon !== 'number' || typeof location.lat !== 'number') return null;
  return [location.lon, location.lat];
}

/** A record's name in words: its title, else its first name, else its id. */
function nameOf(record: Record<string, unknown>, id: string): string {
  const first = Array.isArray(record.names) ? record.names.find(isObject) : undefined;
  return text(record.title) ?? text(first?.name) ?? id;
}

export function residenceFeatures(rows: readonly unknown[], records: readonly RegistryRecord[]): { features: ResidenceFeature[]; withheld: number } {
  const publicById = new Map(projectPublic(records).map((r) => [r.id, r]));
  const features: ResidenceFeature[] = [];
  let withheld = 0;

  for (const row of rows) {
    const id = isRow(row) ? text(row.id) : undefined;
    const placeId = isRow(row) ? text(row.place) : undefined;
    const princeId = isRow(row) ? text(row.prince) : undefined;
    const place = placeId ? publicById.get(placeId) : undefined;
    const prince = princeId ? publicById.get(princeId) : undefined;
    const coordinates = place?.family === 'place' ? locationOf(place) : null;
    if (!isRow(row) || !id || !placeId || !princeId || !coordinates || prince?.family !== 'person') {
      withheld += 1;
      continue;
    }
    const from = String(row.valid_from);
    const to = String(row.valid_to);
    const reconstruction = row.reconstruction === true;
    const placeName = nameOf(place!, placeId);
    const princeName = nameOf(prince, princeId);
    const when = from === to ? from : `${from} to ${to}`;
    const label = `${princeName} at ${placeName}, ${when} (${String(row.confidence)}${reconstruction ? ', reconstructed' : ''})`;
    features.push({
      type: 'Feature',
      geometry: { type: 'Point', coordinates },
      properties: {
        id,
        place: placeId,
        place_name: placeName,
        prince: princeId,
        prince_name: princeName,
        valid_from: from,
        valid_to: to,
        confidence: String(row.confidence),
        reconstruction,
        label,
        // the feature table and every list that names a feature read `name` (spec 005 FR-016)
        name: label,
      },
    });
  }

  features.sort((a, b) => (a.properties.id < b.properties.id ? -1 : a.properties.id > b.properties.id ? 1 : 0));
  return { features, withheld };
}

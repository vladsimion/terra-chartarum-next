import { HYDRONYM_ASSET, HYDRONYM_PATH } from '../hydronyms.js';
import { mentionLayerFor } from '../mentions.js';
import { DERIVED_RESIDENCE_INTERVALS } from '../residence-intervals.js';
import { defineRule, type Finding } from './framework.js';
import { hydronymIds } from './hydronyms.js';
import { mentionIds } from './mentions.js';
import { intervalIds } from './residence.js';

/**
 * Evidence about a single feature must point at a feature that exists in the geometry file of its
 * target (FR-003). Without a feature index the file contents cannot be judged, so only the missing
 * geometry path is reported. The residence-intervals layer has no geometry file: its features are
 * the rows of the interval file (ADR 0029), judged when the loader read them. Likewise a mentions
 * layer's features are the rows of its mentions file (ADR 0030), and the hydronym layer's the rows of
 * the hydronym file (ADR 0031).
 */
export const refFeature = defineRule({
  id: 'REF-FEATURE',
  from: 'always',
  check: (ctx) => {
    const { records, index, options } = ctx;
    const intervals = intervalIds(ctx);
    const findings: Finding[] = [];
    for (const record of records) {
      if (record.family !== 'evidence') continue;
      const target = record.target as { entity?: unknown; feature?: unknown } | undefined;
      if (!target || typeof target.feature !== 'string' || typeof target.entity !== 'string') continue;
      const entity = index.get(target.entity);
      if (!entity) continue; // a dangling target is REF-UNKNOWN's to report

      if (entity.family === 'layer' && entity.asset === DERIVED_RESIDENCE_INTERVALS) {
        if (intervals && !intervals.has(target.feature)) {
          findings.push({ record, field: 'target.feature', value: target.feature, expected: 'the id of an interval in the residence-intervals file' });
        }
        continue;
      }
      if (entity.family === 'layer' && entity.asset === HYDRONYM_ASSET) {
        const ids = hydronymIds(ctx);
        if (ids && !ids.has(target.feature)) {
          findings.push({ record, field: 'target.feature', value: target.feature, expected: `the id of a form or a derivation in ${HYDRONYM_PATH}` });
        }
        continue;
      }
      const mentions = entity.family === 'layer' ? mentionLayerFor(entity.asset) : undefined;
      if (mentions) {
        const ids = mentionIds(ctx, mentions.asset);
        if (ids && !ids.has(target.feature)) {
          findings.push({ record, field: 'target.feature', value: target.feature, expected: `the id of a mention in ${mentions.path}` });
        }
        continue;
      }

      const geometry = entity.geometry;
      if (typeof geometry !== 'string') {
        findings.push({
          record,
          field: 'target.feature',
          value: target.feature,
          expected: `a target with a geometry file; ${target.entity} has none`,
        });
        continue;
      }
      if (!options.featureIndex) continue;
      const features = options.featureIndex.get(geometry);
      if (!features) {
        findings.push({
          record,
          field: 'target.feature',
          value: target.feature,
          expected: `a readable geometry file at ${geometry}`,
        });
      } else if (!features.has(target.feature)) {
        findings.push({
          record,
          field: 'target.feature',
          value: target.feature,
          expected: `a feature id present in ${geometry}`,
        });
      }
    }
    return findings;
  },
});

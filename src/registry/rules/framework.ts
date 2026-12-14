import type { HydronymFile } from '../hydronyms.js';
import type { Severity, Violation } from '../report.js';
import type { ProvenanceStep } from '../schemas/provenance-step.js';
import type { LifecycleValue } from '../schemas/shared.js';
import type { Vocabulary } from '../vocab-map.js';
import type { RegistryRecord } from '../types.js';

/** Lowest lifecycle at which a rule is an error; below it the same finding is a warning (research R6). */
/** `never` is a finding that stays a warning at every lifecycle: a gap to see, never a block (spec 012 EDITION-SURVIVAL). */
export type Threshold = 'always' | 'ready_for_build' | 'publishable' | 'published' | 'never';

/*
 * Position of every lifecycle value, typed against the vocabulary so that adding or misspelling a
 * value is a compile error rather than a silent fall back to the lowest rank.
 *
 * Side states have no place on the main line. `blocked` is not progressing, so it ranks as
 * `proposed`. `superseded` was public: provenance and rights still bind it (rank of
 * `ready_for_build`), but publication checks such as asset availability do not. Recorded in
 * data-model.md "Lifecycle behaviour".
 */
const RANK: Record<LifecycleValue, number> = {
  proposed: 0,
  researching: 1,
  verified: 2,
  ready_for_build: 3,
  in_build: 4,
  qa: 5,
  publishable: 6,
  published: 7,
  blocked: 0,
  superseded: 3,
};

const THRESHOLD_RANK: Record<Threshold, number> = {
  always: Number.NEGATIVE_INFINITY,
  ready_for_build: 3,
  publishable: 6,
  published: 7,
  never: Number.POSITIVE_INFINITY,
};

/** A missing or unknown lifecycle ranks lowest; LIFE-VALUE reports it as an error of its own. */
function rankOf(lifecycle: string | undefined): number {
  return lifecycle !== undefined && Object.hasOwn(RANK, lifecycle) ? RANK[lifecycle as LifecycleValue] : 0;
}

export function severityFor(from: Threshold, lifecycle: string | undefined): Severity {
  return rankOf(lifecycle) >= THRESHOLD_RANK[from] ? 'error' : 'warning';
}

/**
 * What a finding is about. Usually a record; for a record that should exist but does not (a
 * missing room), just the id and the file it was expected in.
 */
export interface Subject {
  id: string | null;
  file: string;
  lifecycle?: string;
}

/** What a rule reports; the framework turns it into a Violation with the right severity. */
export interface Finding {
  record: Subject;
  /** Overrides the rule's threshold for this finding, for a rule whose parts become errors at different lifecycles. */
  from?: Threshold;
  field: string | null;
  value: unknown;
  expected: string;
}

export interface RuleContext {
  records: readonly RegistryRecord[];
  /** Canonical id -> record. First record wins when ids are duplicated. */
  index: ReadonlyMap<string, RegistryRecord>;
  options: ValidateOptions;
}

export interface ValidateOptions {
  now?: Date;
  commit?: string;
  /** Also run registry-level completeness rules such as `ROOM-SET`. The CLI turns this on. */
  completeness?: boolean;
  /** Logged automated steps by id, for the AUTO-* rules. Without it a provenance_chain cannot be judged. */
  provenanceIndex?: ReadonlyMap<string, ProvenanceStep>;
  /** feature ids per geometry file path, for `REF-FEATURE`. */
  featureIndex?: ReadonlyMap<string, ReadonlySet<string>>;
  /** asset paths that exist, for `LIFE-AVAILABILITY`. */
  assetIndex?: ReadonlySet<string>;
  /** Bytes per asset path, for `LAYER-ASSET-SIZE`. Read by the loader, so the rule itself stays pure. */
  assetSizes?: ReadonlyMap<string, number>;
  /** The text of each entry's CSL-JSON file by the path the entry names, for `BIB-CSL`. Read by the loader, so the rule itself stays pure. Absent means the files were not read. */
  cslFiles?: ReadonlyMap<string, string>;
  /** The bias-audit sheets (repository paths) that Sources name and that exist, for `ESSAY-BIAS-AUDIT` (ADR 0027). Absent means the files were not read. */
  researchFiles?: ReadonlySet<string>;
  /** The rows of the residence-intervals file (ADR 0029), for the RESIDENCE-* rules and REF-FEATURE. Read by the loader; absent means the file was not read. */
  residenceIntervals?: readonly unknown[];
  /** The rows of each mentions file by the asset of its layer (ADR 0030), for the MENTION-* rules and REF-FEATURE. Read by the loader; absent means the files were not read. */
  mentions?: ReadonlyMap<string, readonly unknown[]>;
  /** The rows of the hydronym file (ADR 0031), for the HYDRONYM-* rules and REF-FEATURE. Read by the loader; absent means the file was not read. */
  hydronyms?: HydronymFile;
  /** Specialist vocabularies by name, for records that carry `vocabulary` (TC-D016). */
  vocabularies?: ReadonlyMap<string, Vocabulary>;
}

export interface Rule {
  id: string;
  from: Threshold;
  /** Registry-level rule that needs the whole registry to be present; skipped unless requested. */
  completeness?: boolean;
  /**
   * The fields this rule reports missing on a bare record of each family, at the rule's own `from`
   * (spec 010 research R1). Declarative only: `check` never reads it. `registry new <family>` writes
   * the stub's checklist from these, and a test holds them to what `check` actually reports.
   */
  requires?: readonly Requirement[];
  check(ctx: RuleContext): Finding[];
}

/** One field a rule demands of a family; `field` is the path its finding names (`rights`, `place_type`). */
export interface Requirement {
  family: string;
  field: string;
}

export function defineRule(rule: Rule): Rule {
  return rule;
}

/** A finding about the record being checked; `record` defaults to it. */
export type RecordFinding = Omit<Finding, 'record'> & { record?: Subject };

/** A rule judged one record at a time: no state is carried from one record to the next. */
export interface RecordRule extends Omit<Rule, 'check'> {
  /** Only records of these families are checked; omitted, every record is. */
  families?: readonly string[];
  check(record: RegistryRecord, ctx: RuleContext): RecordFinding | readonly RecordFinding[] | undefined;
}

/**
 * The shared per-record loop (spec 001 T112): walks the records in order, skips families the rule
 * does not name, and fills in each finding's record. Rules that compare records with each other
 * (duplicates, collisions, sets) keep `defineRule`.
 */
export function defineRecordRule({ families, check, ...rule }: RecordRule): Rule {
  const only = families ? new Set(families) : null;
  return {
    ...rule,
    check: (ctx) => {
      const findings: Finding[] = [];
      for (const record of ctx.records) {
        if (only && !only.has(record.family)) continue;
        const result = check(record, ctx);
        if (result === undefined) continue;
        for (const finding of Array.isArray(result) ? (result as readonly RecordFinding[]) : [result as RecordFinding]) {
          findings.push({ ...finding, record: finding.record ?? record });
        }
      }
      return findings;
    },
  };
}

export function toViolation(rule: Rule, finding: Finding): Violation {
  return {
    rule: rule.id,
    severity: severityFor(finding.from ?? rule.from, finding.record.lifecycle),
    entity: finding.record.id,
    file: finding.record.file,
    field: finding.field,
    value: finding.value,
    expected: finding.expected,
  };
}

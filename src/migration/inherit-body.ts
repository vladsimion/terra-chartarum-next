import { BODY_TAGS } from '../registry/essay-body.js';

/*
 * Spec 008 US5 scenario 3 (ADR 0026 §2): convert a first-edition essay's MDX body for inheritance.
 * The prose is kept word for word. Only the first edition's own components change: a `<Section>`
 * becomes a second-level heading, an `<EssayLink>` a plain link, and every other capitalised
 * component (an interactive island) an `<Interaction id>` holding a static equivalent, declared by
 * id and component only, which an inherited essay is allowed until it is upgraded.
 */

export interface LegacyInteraction {
  id: string;
  component: string;
}

export interface ConvertedBody {
  body: string;
  interactions: LegacyInteraction[];
}

const OWN = new Set<string>(BODY_TAGS);

const kebab = (name: string) => name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase();

/** The index just past the `>` that closes the opening tag starting at `start`, skipping quotes and `{…}`. */
function endOfOpeningTag(text: string, start: number): { end: number; selfClosing: boolean } {
  let depth = 0;
  let quote: string | null = null;
  for (let i = start + 1; i < text.length; i++) {
    const c = text[i]!;
    if (quote) {
      if (c === quote) quote = null;
      continue;
    }
    if (c === '"' || c === "'" || c === '`') quote = c;
    else if (c === '{') depth++;
    else if (c === '}') depth--;
    else if (c === '>' && depth === 0) return { end: i + 1, selfClosing: text[i - 1] === '/' };
  }
  throw new Error(`an unclosed <${text.slice(start + 1, start + 30)} tag in the legacy body`);
}

const attr = (tag: string, name: string): string | undefined => new RegExp(`\\b${name}="([^"]*)"`).exec(tag)?.[1];

function stripFrontmatterAndImports(text: string): string {
  let out = text.replace(/^﻿/, '');
  if (out.startsWith('---')) {
    const close = out.indexOf('\n---', 3);
    if (close !== -1) out = out.slice(out.indexOf('\n', close + 4) + 1);
  }
  return out
    .split('\n')
    .filter((line) => !/^import\s.+\sfrom\s+['"].+['"];?\s*$/.test(line))
    .join('\n');
}

/** The static text that stands in for an island: a note, then its caption, labels and image descriptions. */
function staticEquivalent(name: string, element: string, opening: string): string {
  const lines = [`*An interactive figure from the first edition (a ${kebab(name).replace(/-/g, ' ')}), not yet rebuilt.*`];
  const caption = attr(opening, 'caption');
  if (caption) lines.push(caption);
  const before = attr(opening, 'beforeLabel');
  const after = attr(opening, 'afterLabel');
  if (before || after) lines.push([before && `Before: ${before}.`, after && `After: ${after}.`].filter(Boolean).join(' '));
  const alts = [...element.matchAll(/\balt="([^"]+)"/g)].map((m) => m[1]!);
  if (alts.length > 0) lines.push(`Images: ${alts.join('; ')}.`);
  return lines.join('\n\n');
}

export function convertLegacyBody(legacy: string): ConvertedBody {
  const text = stripFrontmatterAndImports(legacy);
  const interactions: LegacyInteraction[] = [];
  const counts = new Map<string, number>();
  let out = '';
  let i = 0;
  const tag = /<(\/?)([A-Z][A-Za-z0-9]*)/g;
  while (i < text.length) {
    tag.lastIndex = i;
    const m = tag.exec(text);
    if (!m) {
      out += text.slice(i);
      break;
    }
    const [, closing, name] = m as unknown as [string, string, string];
    out += text.slice(i, m.index);
    if (OWN.has(name)) {
      // a successor body tag: not the adapter's to change
      out += m[0];
      i = m.index + m[0].length;
      continue;
    }
    if (closing) {
      // `</Section>` and `</EssayLink>` are handled with their openings; an island's closing tag never reaches here
      const close = text.indexOf('>', m.index);
      i = close + 1;
      continue;
    }
    const { end, selfClosing } = endOfOpeningTag(text, m.index);
    const opening = text.slice(m.index, end);
    if (name === 'Section') {
      out += `## ${attr(opening, 'title') ?? ''}`.trimEnd();
      i = end;
      continue;
    }
    if (name === 'EssayLink') {
      const closeAt = text.indexOf('</EssayLink>', end);
      const label = text.slice(end, closeAt);
      out += `[${label}](/essays/${attr(opening, 'slug') ?? ''}/)`;
      i = closeAt + '</EssayLink>'.length;
      continue;
    }
    // an island: the element runs to its own closing tag unless it closes itself
    let elementEnd = end;
    if (!selfClosing) {
      const closeAt = text.indexOf(`</${name}>`, end);
      if (closeAt === -1) throw new Error(`<${name}> has no closing tag in the legacy body`);
      elementEnd = closeAt + `</${name}>`.length;
    }
    const component = kebab(name);
    const n = (counts.get(component) ?? 0) + 1;
    counts.set(component, n);
    const id = `legacy-${component}-${n}`;
    interactions.push({ id, component });
    out += `<Interaction id="${id}">\n\n${staticEquivalent(name, text.slice(m.index, elementEnd), opening)}\n\n</Interaction>`;
    i = elementEnd;
  }
  return { body: `${out.replace(/^\n+/, '').replace(/\n{3,}/g, '\n\n').trimEnd()}\n`, interactions };
}

// Astro's own Markdown renderer (a dependency of astro, hoisted to node_modules), so the pages render as the site would.
import { hastToHtml, markdownToHast } from 'satteri';

type Node = { type: string; value?: string; children?: Node[] };

/**
 * Raw HTML in a spec is always a placeholder such as `<date>` or `<repository>` written outside a code span: the specs
 * carry no real HTML. Passed through verbatim it becomes a tag (`<date></date>`) that Confluence shows as text, so the
 * page and its generated copy disagree. Each raw node becomes a text node and is escaped on output.
 */
const rawToText = (node: Node): void => {
  if (node.type === 'raw') node.type = 'text';
  node.children?.forEach(rawToText);
};

/** One spec document as Confluence-ready HTML: raw HTML shown as text, task boxes as ☑ / ☐. */
export const renderSpecMarkdown = (source: string): string => {
  const tree = markdownToHast(source) as Node;
  rawToText(tree);
  // markdownToHtml ends the document with a newline; hastToHtml does not.
  return `${hastToHtml(tree as Parameters<typeof hastToHtml>[0])}\n`
    .replace(/<input type="checkbox" checked disabled>\s*/g, '☑ ')
    .replace(/<input type="checkbox" disabled>\s*/g, '☐ ');
};

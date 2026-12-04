import { defineMdastPlugin, markdownToHtml } from 'satteri';

/*
 * Raw HTML written in a spec's Markdown is shown as text. Specs use angle brackets for placeholders
 * (`reachable again on <date>`, `<repository>`), and the renderer otherwise passes them through as tags, which the
 * page then closes (`<date></date>`) and Confluence shows as literal text. An allow-list of real tags would not do:
 * placeholders such as `<slot>`, `<source>` or `<label>` are element names too. The renderer has no switch to turn
 * raw HTML off (its `rawHtml` option parses it further), so this plugin rewrites each raw HTML node as text.
 * Only the author's Markdown is touched; the HTML the renderer and `scripts/sdd-pages.ts` emit is not.
 */
const rawHtmlAsText = defineMdastPlugin({
  name: 'sdd-raw-html-as-text',
  html(node, ctx) {
    ctx.replaceNode(node, { type: 'text', value: node.value });
  },
});

/** Spec Markdown to HTML for the `[SDD]` pages (`scripts/sdd-pages.ts`), with Astro's own renderer. */
export function renderSpecMarkdown(markdown: string): string {
  return markdownToHtml(markdown, { mdastPlugins: [rawHtmlAsText] }).html;
}

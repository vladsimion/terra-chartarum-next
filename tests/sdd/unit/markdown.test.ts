import { describe, expect, it } from 'vitest';
import { renderSpecMarkdown } from '../../../src/sdd/markdown.js';

/*
 * `npm run sdd:pages` renders specs/ for Confluence. An angle-bracket placeholder written in plain text
 * (`reachable again on <date>`) must come out as text, not as a tag the browser closes for us.
 */
describe('renderSpecMarkdown', () => {
  it('escapes a placeholder in a table cell', () => {
    const html = renderSpecMarkdown('| When | Note |\n| --- | --- |\n| later | reachable again on <date> |\n');
    expect(html).toContain('<td>reachable again on &lt;date&gt;</td>');
    expect(html).not.toContain('<date>');
    expect(html).not.toContain('</date>');
  });

  it('escapes a placeholder in a paragraph and on a line of its own', () => {
    const html = renderSpecMarkdown('Clone <repository> first.\n\n<repository>\n');
    expect(html).toContain('<p>Clone &lt;repository&gt; first.</p>');
    expect(html).not.toMatch(/<\/?repository>/);
  });

  it('escapes a placeholder that happens to share its name with an HTML element', () => {
    expect(renderSpecMarkdown('Set `--accent` from <slot>.\n')).toContain('from &lt;slot&gt;.');
  });

  it('leaves a placeholder inside a code span as the code span already shows it', () => {
    expect(renderSpecMarkdown('Run `registry mint <family>`.\n')).toContain('<code>registry mint &lt;family&gt;</code>');
  });

  it('keeps the HTML the renderer itself produces: tables, code, links and task boxes', () => {
    const html = renderSpecMarkdown('- [x] done\n- [ ] open\n\n**bold** [link](https://example.org)\n\n| a |\n| - |\n| b |\n');
    expect(html).toContain('<strong>bold</strong>');
    expect(html).toContain('<a href="https://example.org">link</a>');
    expect(html).toContain('<table>');
    expect(html).toContain('<input type="checkbox" checked disabled>');
    expect(html).toContain('<input type="checkbox" disabled>');
  });
});

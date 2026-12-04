import { describe, expect, it } from 'vitest';
import { renderSpecMarkdown } from '../../src/sdd/render.js';

describe('SDD page Markdown', () => {
  it('shows an angle-bracket placeholder in table text as text, not as a tag', () => {
    const html = renderSpecMarkdown('| status | action |\n|---|---|\n| ok | a comment "reachable again on <date>" |\n');
    expect(html).toContain('reachable again on &lt;date&gt;');
    expect(html).not.toContain('<date>');
    expect(html).not.toContain('</date>');
  });

  it('shows a placeholder in a paragraph as text', () => {
    expect(renderSpecMarkdown('Clone <repository> first.\n')).toBe('<p>Clone &lt;repository&gt; first.</p>\n');
  });

  it('shows block-level HTML as its source text', () => {
    expect(renderSpecMarkdown('<details>\n<summary>x</summary>\n</details>\n')).toContain('&lt;details&gt;');
  });

  it('renders the Markdown itself as before', () => {
    expect(renderSpecMarkdown('A `<root>` path, **bold** and [a link](x.md).\n')).toBe(
      '<p>A <code>&lt;root&gt;</code> path, <strong>bold</strong> and <a href="x.md">a link</a>.</p>\n',
    );
  });

  it('turns task boxes into ticks', () => {
    expect(renderSpecMarkdown('- [x] T001 done\n- [ ] T002 open\n')).toMatch(/☑ T001 done[\s\S]*☐ T002 open/);
  });
});

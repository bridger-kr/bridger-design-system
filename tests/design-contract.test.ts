import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { typography } from '../packages/tokens/src/index';

function read(path: string) {
  return readFileSync(new URL('../' + path, import.meta.url), 'utf8');
}

const design = read('DESIGN.md');
const guide = read('docs/brand-guide.md');
const contract = read('packages/tokens/css/contract.css');

function token(name: string) {
  const declaration = contract.match(new RegExp('^\\s*' + name + ':\\s*([^;]+);', 'm'));
  if (!declaration) throw new Error('Missing CSS token ' + name);
  return declaration[1].trim();
}

describe('Design contract', () => {
  it.each(['3.2', '15.3'])('links section %s to the brand guide', (section) => {
    const content = design.split('### ' + section + ' ')[1]?.split(/^#{2,3} /m)[0];
    expect(content).toContain('](docs/brand-guide.md)');
  });

  it('uses declared CSS tokens in the brand guide', () => {
    const names = new Set(guide.match(/--dt-[a-z0-9-]+/g));
    expect(names.size).toBeGreaterThan(0);
    for (const name of names) token(name);
  });

  it('resolves the brand guide links and eight distinct logo examples', () => {
    const links = Array.from(guide.matchAll(/\]\((\.\.\/[^)#]+)/g), match => match[1]);
    expect(links).toContain('../DESIGN.md');
    const examples = links.filter(path => path.startsWith('../assets/brand/usage/'));
    expect(new Set(examples).size).toBe(8);
    for (const path of links) expect(read('docs/' + path).length).toBeGreaterThan(0);
  });

  it.each(['--dt-duration-fast', '--dt-duration-base', '--dt-border', '--dt-tabular'])(
    'documents the CSS value of %s',
    (name) => {
      expect(design).toContain('`' + name + ': ' + token(name) + '`');
    },
  );

  it('enables tabular figures in CSS and TypeScript', () => {
    expect(token('--dt-tabular')).toBe("'tnum' 1");
    expect(typography.fontFeatures.tabular).toBe(token('--dt-tabular'));
  });

  it.each([
    'DESIGN.md',
    'SKILL.md',
    'packages/react/src/components/product/BrandLogo.prompt.md',
    'components/product/BrandLogo.prompt.md',
  ])('mentions the old period only in retirement notes in %s', (path) => {
    const activeGuidance = read(path)
      .replace(/the persimmon period is retired/gi, '')
      .replace(/Every other mark is retired: the `Bridger\.` Figma vector wordmark with the persimmon period/i, '');
    expect(activeGuidance).not.toMatch(/persimmon\s+period/i);
  });
});

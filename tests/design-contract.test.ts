import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { typography } from '../packages/tokens/src/index';

function read(path: string) {
  return readFileSync(new URL('../' + path, import.meta.url), 'utf8');
}

const design = read('DESIGN.md');
const contract = read('packages/tokens/css/contract.css');

function token(name: string) {
  const declaration = contract.match(new RegExp('^\\s*' + name + ':\\s*([^;]+);', 'm'));
  if (!declaration) throw new Error('Missing CSS token ' + name);
  return declaration[1].trim();
}

describe('Design contract', () => {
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

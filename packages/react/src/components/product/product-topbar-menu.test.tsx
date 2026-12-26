// @vitest-environment jsdom
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { ProductTopbarMenu } from './ProductTopbar';

describe('ProductTopbarMenu panelScroll', () => {
  it('only marks the open panel when opted in', () => {
    const menu = (panelScroll?: boolean) => (
      <ProductTopbarMenu defaultOpen panelScroll={panelScroll}>
        <a href="#last">Last</a>
      </ProductTopbarMenu>
    );
    const { rerender } = render(menu());
    const panel = screen.getByRole('navigation').parentElement!;
    expect(panel.hasAttribute('data-panel-scroll')).toBe(false);
    rerender(menu(true));
    expect(panel).toMatchSnapshot();
    rerender(menu(false));
    expect(panel.hasAttribute('data-panel-scroll')).toBe(false);
  });

  it('scopes the height limit and overflow to scrollable panels', () => {
    const css = readFileSync(resolve(import.meta.dirname, '../../styles.css'), 'utf8');
    const selector = '.dt-product-topbar-menu-panel';
    const rule = (name: string) => css.split(`\n${name} {`)[1]?.split('}')[0];
    expect(rule(selector)).not.toMatch(/max-height|overflow/);
    const scroll = rule(`${selector}[data-panel-scroll='true']`);
    expect(scroll).toContain('max-height: calc(100svh - 88px)');
    expect(scroll).toContain('overflow-y: auto');
  });

  it('wraps focus to the last enabled item and restores it on Escape', () => {
    render(
      <ProductTopbarMenu panelScroll>
        <a href="#first">First</a>
        <a href="#last">Last</a>
        <button disabled>Unavailable</button>
      </ProductTopbarMenu>,
    );
    const trigger = screen.getByRole('button', { name: 'Menu' });
    trigger.focus();
    fireEvent.click(trigger);
    fireEvent.keyDown(trigger, { key: 'Tab', shiftKey: true });
    expect(document.activeElement).toBe(screen.getByText('Last'));
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(screen.queryByRole('navigation')).toBeNull();
    expect(document.activeElement).toBe(trigger);
  });
});

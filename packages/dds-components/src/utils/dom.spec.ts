import { afterEach, describe, expect, it } from 'vitest';

import { cn, defaultPortalTarget, optAttr } from './dom';

describe('dom utils', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  describe('cn', () => {
    it('joins truthy class names and filters out falsy values', () => {
      expect(cn('a', false, null, undefined, '', 'b', 0, 'c')).toBe('a b c');
    });

    it('returns undefined when all values are falsy', () => {
      expect(cn(false, null, undefined, '')).toBeUndefined();
    });
  });

  describe('defaultPortalTarget', () => {
    it('returns the first element with class "dds-themed"', () => {
      const first = document.createElement('div');
      first.className = 'dds-themed';
      const second = document.createElement('div');
      second.className = 'dds-themed';
      document.body.append(first, second);

      expect(defaultPortalTarget()).toBe(first);
    });

    it('returns undefined when no element has class "dds-themed"', () => {
      expect(defaultPortalTarget()).toBeUndefined();
    });
  });

  describe('optAttr', () => {
    it('returns the value when truthy and undefined when falsy', () => {
      expect(optAttr('hello')).toBe('hello');
      expect(optAttr(42)).toBe(42);
      expect(optAttr('')).toBeUndefined();
      expect(optAttr(null)).toBeUndefined();
      expect(optAttr(undefined)).toBeUndefined();
      expect(optAttr(0)).toBeUndefined();
    });

    it('returns 0 when keepZero is true', () => {
      expect(optAttr(0, true)).toBe(0);
    });
  });
});

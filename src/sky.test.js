import { expect, test } from 'vitest';
import { clock, hourInIstanbul, isNight, skyStyle, timeFromHour } from './sky.js';

test('the clock runs from nine in the morning to midnight', () => {
  expect(clock(0)).toBe('09:00');
  expect(clock(0.6, '.')).toBe('18.00');
  expect(clock(1)).toBe('00:00');
});

test('visitors land in the part of the day it is in Istanbul', () => {
  expect(hourInIstanbul(new Date('2026-12-18T18:30:00Z'))).toBe(21.5);
  expect(isNight(timeFromHour(21.5))).toBe(true);
  expect(isNight(timeFromHour(2))).toBe(true);
  expect(isNight(timeFromHour(7))).toBe(false);
  expect(isNight(timeFromHour(14))).toBe(false);
  expect(isNight(timeFromHour(17.9))).toBe(false);
  expect(isNight(timeFromHour(18))).toBe(true);
});

test('colours start and end on the palette', () => {
  expect(skyStyle(0)['--page']).toBe('rgb(255, 255, 255)');
  expect(skyStyle(1)['--page']).toBe('rgb(13, 28, 40)');
  expect(skyStyle(0)['--late']).toBe(0);
  expect(skyStyle(1)['--late']).toBe(1);
});

test('text stays readable at every stop of the slider', () => {
  const luminance = (colour) => {
    const rgb = colour.startsWith('#')
      ? [1, 3, 5].map((i) => parseInt(colour.slice(i, i + 2), 16))
      : colour.match(/\d+/g).map(Number);
    const [r, g, b] = rgb.map((v) => (v / 255 <= 0.03928 ? v / 255 / 12.92 : ((v / 255 + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a, b) => {
    const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
    return (light + 0.05) / (dark + 0.05);
  };
  for (let stop = 0; stop <= 100; stop += 1) {
    const style = skyStyle(stop / 100);
    for (const background of ['--page', '--sky-top', '--sky-low']) {
      expect(contrast(style['--ink'], style[background]), `${background} at ${stop}`).toBeGreaterThanOrEqual(4.5);
    }
  }
});

// The whole site runs on one number: `t`, the time of day.
// 0 is 09:00, 1 is midnight. Everything else (sky, sea, text colour,
// which projects are listed) is derived from it here.

const START_HOUR = 9;
const HOURS = 15;

/** From this point on it is night: the clock reads 18:00, the working day is over. */
export const NIGHT_FROM = 0.6;

// Colour stops: morning, sunset, the last light before 18:00, 18:00, midnight.
// The text turns from dark to light at 18:00, so the backgrounds (--page and
// the two sky colours) take a small step there to stay readable on both sides.
const STOPS = [0, 0.5, 0.595, NIGHT_FROM, 1];
const COLOURS = {
  '--page': ['#ffffff', '#fff3e2', '#a88f86', '#5f6470', '#0d1c28'],
  '--sky-top': ['#8fd0ea', '#f0a868', '#b98a78', '#6a6573', '#0d1c28'],
  '--sky-low': ['#e4f4f4', '#fbdcae', '#b98876', '#80656a', '#1d3a4a'],
  '--far': ['#a3c9cf', '#cf9a7c', '#86706f', '#806c6d', '#18323f'],
  '--near': ['#4d8b92', '#8a5e55', '#4a3f47', '#473d46', '#091720'],
  '--sea': ['#4fa9c4', '#c77f5e', '#7f6468', '#7a6167', '#10303f'],
  '--sun': ['#fff2b8', '#ff7a4d', '#ff7a4d', '#ff7a4d', '#ff7a4d'],
  '--pane': ['#cfe6e8', '#b98a78', '#5a4c50', '#584b50', '#13262f'],
};

const clamp = (n) => Math.max(0, Math.min(1, n));
const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));

function mix(colours, t) {
  let i = 0;
  while (i < STOPS.length - 2 && t > STOPS[i + 1]) i += 1;
  const k = clamp((t - STOPS[i]) / (STOPS[i + 1] - STOPS[i]));
  const to = channels(colours[i + 1]);
  return `rgb(${channels(colours[i])
    .map((from, n) => Math.round(from + (to[n] - from) * k))
    .join(', ')})`;
}

export const isNight = (t) => t >= NIGHT_FROM;

/** CSS custom properties for the given time of day. */
export function skyStyle(t) {
  const style = {
    '--t': t,
    '--late': clamp((t - 0.55) / 0.3),
    '--ink': isNight(t) ? '#f4f1e8' : '#10222b',
  };
  for (const [name, colours] of Object.entries(COLOURS)) style[name] = mix(colours, t);
  return style;
}

/** The clock for a given `t`, rounded to five minutes: "18.00" or "18:00". */
export function clock(t, separator = ':') {
  const minutes = Math.round((START_HOUR * 60 + t * HOURS * 60) / 5) * 5;
  const pad = (n) => String(n).padStart(2, '0');
  return pad(Math.floor(minutes / 60) % 24) + separator + pad(minutes % 60);
}

/** Turns an hour of the day into `t`. The small hours count as night, early morning as 09:00. */
export function timeFromHour(hour) {
  if (hour < 6) return 1;
  return clamp((hour - START_HOUR) / HOURS);
}

export function hourInIstanbul(date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Europe/Istanbul',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type) => Number(parts.find((p) => p.type === type).value);
  return get('hour') + get('minute') / 60;
}

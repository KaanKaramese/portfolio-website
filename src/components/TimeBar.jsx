import { clock, isNight } from '../sky.js';

export default function TimeBar({ t, text, onSlide, onGo }) {
  const night = isNight(t);
  const now = clock(t, text.clockSeparator);
  return (
    <div className="timebar">
      <div className="wrap">
        <button type="button" aria-pressed={!night} onClick={() => onGo(0)}>
          {text.day}
        </button>
        <label>
          <span>
            {text.time} {now}
          </span>
          <input
            type="range"
            min="0"
            max="100"
            value={Math.round(t * 100)}
            aria-label={text.time}
            aria-valuetext={now}
            onChange={(e) => onSlide(Number(e.target.value) / 100)}
          />
        </label>
        <button type="button" aria-pressed={night} onClick={() => onGo(1)}>
          {text.night}
        </button>
      </div>
    </div>
  );
}

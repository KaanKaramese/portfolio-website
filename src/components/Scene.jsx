import { memo } from 'react';

// Each window has the time of day (`on`) at which its light is switched on.
const TOWER_WINDOWS = [
  [208, 462, 0.5],
  [234, 462, 0.66],
  [221, 520, 0.58],
];
const HOUSE_WINDOWS = [
  [30, 572, 0.52],
  [54, 572, 0.72],
  [94, 554, 0.6],
  [114, 574, 0.47],
  [150, 578, 0.8],
  [282, 572, 0.56],
  [304, 572, 0.64],
  [344, 594, 0.69],
];
const STARS = [
  [120, 90, 2],
  [300, 50, 1.6],
  [470, 130, 2],
  [640, 60, 2.2],
  [790, 150, 1.6],
  [900, 70, 2],
  [1180, 60, 1.8],
  [1300, 180, 2.2],
  [1390, 90, 1.6],
  [690, 240, 1.6],
];
const CABLES = [
  [680, 520],
  [760, 492],
  [800, 524],
  [840, 544],
  [880, 556],
  [930, 560],
  [980, 556],
  [1020, 544],
  [1060, 524],
  [1100, 492],
  [1185, 520],
];
const CARS = [0, 2.5, 4.2, 7, 9.4, 11.8];

const arch = ([x, y]) => `M${x} ${y}a7 7 0 0 1 14 0v16h-14z`;
const pane = ([x, y]) => `M${x} ${y}h10v12h-10z`;

function Windows({ list, shape }) {
  return list.map((w) => (
    <g key={w.join()}>
      <path className="pane" d={shape(w)} />
      <path className="lamp" style={{ '--on': w[2] }} d={shape(w)} />
    </g>
  ));
}

/** The Bosphorus. It never re-renders: the sky variables on the page root drive it. */
export default memo(function Scene() {
  return (
    <svg className="scene" aria-hidden="true" viewBox="0 0 1440 780" preserveAspectRatio="xMidYMax slice">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" style={{ stopColor: 'var(--sky-top)' }} />
          <stop offset="0.8" style={{ stopColor: 'var(--sky-low)' }} />
        </linearGradient>
      </defs>
      <rect width="1440" height="780" fill="url(#sky)" />

      <g className="stars">
        {STARS.map(([x, y, r]) => (
          <circle key={x} cx={x} cy={y} r={r} />
        ))}
      </g>
      <circle className="sun" r="56" />
      <path className="moon" d="M12-42A44 44 0 1 0 42 14A36 36 0 1 1 12-42Z" />

      <g className="far">
        <path d="M0 560C120 520 210 515 330 535C430 500 560 505 660 530C800 488 930 500 1050 528C1180 495 1320 500 1440 530V780H0Z" />
        <path d="M480 515c0-34 26-52 52-52s52 18 52 52z" />
        <path d="M466 430l3.5-16 3.5 16v90h-7zM591 430l3.5-16 3.5 16v90h-7z" />
      </g>

      <g className="bridge">
        <path strokeWidth="5" d="M560 596H1440" />
        <path strokeWidth="3" d="M560 590Q660 560 720 452Q930 640 1140 452Q1230 570 1440 592" />
        <path strokeWidth="1.5" d={CABLES.map(([x, y]) => `M${x} ${y}V596`).join('')} />
        <path strokeWidth="14" d="M720 446V636M1140 446V636" />
      </g>
      <g className="cars">
        {CARS.map((delay, i) => (
          <circle key={delay} className={i % 2 ? 'car away' : 'car'} r="3" style={{ animationDelay: `-${delay}s` }} />
        ))}
      </g>

      <rect className="sea" y="618" width="1440" height="162" />
      <path
        className="waves"
        d="M640 650h90M820 672h130M1010 644h70M560 700h120M1180 690h160M900 720h90M430 716h70"
      />

      <g className="near">
        <path d="M0 596C80 570 170 566 250 590C340 600 420 625 520 660C440 690 300 700 0 712Z" />
        <path d="M20 560h60v60H20zM84 540h50v80H84zM138 566h52v50h-52zM270 558h56v60h-56zM330 580h60v50h-60z" />
        <Windows list={HOUSE_WINDOWS} shape={pane} />
        <g transform="translate(45.6 120) scale(0.8)">
          <path d="M196 440h64v160h-64zM188 432h80v14h-80zM196 432L228 352l32 80z" />
          <Windows list={TOWER_WINDOWS} shape={arch} />
        </g>
      </g>

      <g className="ferry">
        <g className="bob">
          <path fill="#f7f7f2" d="M0 22h190l-14 26H18zM30 4h126v18H30z" />
          <path fill="#e2533a" d="M12 40h168l-5 8H18zM84-18h20V4H84z" />
          <path fill="#10222b" d="M84-18h20v6H84z" />
          <path fill="#7fb7c6" d="M38 9h12v8H38zM56 9h12v8H56zM74 9h12v8H74zM92 9h12v8H92zM110 9h12v8h-12zM128 9h12v8h-12z" />
          <path className="lamp" style={{ '--on': 0.5 }} d="M38 9h12v8H38zM56 9h12v8H56zM74 9h12v8H74zM92 9h12v8H92zM110 9h12v8h-12zM128 9h12v8h-12z" />
        </g>
      </g>
    </svg>
  );
});

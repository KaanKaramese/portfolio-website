const CELL = 26;
const STEP = 30;

// The old building, row by row: s = still in place, r = next to leave, . = already gone.
const BUILDING = ['s.r.', 'ss.r', 'srss', 'ssss', 'ssss'];
const FILL = { s: '#4fa9c4', r: '#e2533a', '.': '#24404f' };

// The new buildings on the other shore: x position and number of floors.
const SERVICES = [
  [486, 1],
  [536, 3],
  [586, 2],
];
const BARGES = [0, 1, 2];

/**
 * One big building crosses the Bosphorus piece by piece and becomes several small ones.
 * It stands for the move to microservices and does not show the bank's real architecture.
 */
function Crossing() {
  return (
    <svg className="crossing" aria-hidden="true" viewBox="0 0 640 360">
      <rect width="640" height="360" fill="#d5ebef" />
      <path fill="#a3c9cf" d="M0 250V190C120 150 220 190 320 176C430 160 520 130 640 170V250Z" />
      <rect y="246" width="640" height="114" fill="#4fa9c4" />
      <path
        fill="none"
        stroke="#ffffff"
        strokeWidth="3"
        strokeLinecap="round"
        opacity="0.5"
        d="M236 292h60M340 312h74M270 334h46"
      />
      {BARGES.map((n) => (
        <g key={n} className="barge" style={{ '--n': n }}>
          <rect x="19" y="222" width={CELL} height={CELL} fill="#e2533a" />
          <path fill="#f7f7f2" d="M0 248h64l-9 20H9z" />
          <path fill="#10222b" d="M6 261h52l-3 7H9z" />
        </g>
      ))}
      <path fill="#4d8b92" d="M0 215H170L205 360H0ZM470 215H640V360H435Z" />
      <rect x="30" y="61" width="124" height="154" fill="#10222b" />
      {BUILDING.flatMap((row, y) =>
        [...row].map((cell, x) => (
          <rect key={`${x}-${y}`} x={34 + x * STEP} y={65 + y * STEP} width={CELL} height={CELL} fill={FILL[cell]} />
        )),
      )}
      {SERVICES.map(([x, floors]) => (
        <g key={x}>
          <rect x={x} y={211 - floors * STEP} width="34" height={floors * STEP + 4} fill="#10222b" />
          {Array.from({ length: floors }, (_, i) => (
            <rect key={i} x={x + 4} y={215 - (i + 1) * STEP} width={CELL} height={CELL} fill="#e2533a" />
          ))}
        </g>
      ))}
    </svg>
  );
}

export default function DayJob({ text }) {
  const { job } = text;
  return (
    <>
      <h2>{text.dayWork}</h2>
      <article className="project wide job">
        <Crossing />
        <div>
          <h3>{job.name}</h3>
          <p>{job.text}</p>
          <p className="tools">{job.tools}</p>
        </div>
      </article>
      <dl className="rows">
        {job.parts.map(([name, description]) => (
          <div key={name}>
            <dt>{name}</dt>
            <dd>{description}</dd>
          </div>
        ))}
      </dl>
    </>
  );
}

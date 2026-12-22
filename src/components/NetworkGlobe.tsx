// Example routes over the orthographic projection in network-globe.svg.
const routes = [
  'M126 133 Q200 10 283 146',
  'M126 133 Q-5 240 131 391',
  'M126 133 Q274 48 455 222',
  'M131 391 Q132 190 284 323',
  'M131 391 Q368 81 455 222',
  'M283 146 Q208 200 284 323',
  'M283 146 Q437 10 499 224',
  'M283 146 Q390 128 455 222',
  'M284 323 Q384 226 415 338',
  'M455 222 Q496 340 374 426',
  'M374 426 Q305 447 284 323',
  'M415 338 Q530 296 499 224',
];

const nodes = [
  [126, 133], [131, 391], [283, 146], [284, 323], [455, 222], [499, 224], [415, 338], [374, 426],
];

export function NetworkGlobe() {
  return (
    <div className="relative mx-auto w-full max-w-[620px] select-none" aria-hidden>
      <div className="absolute inset-y-[5.77%] inset-x-[11.67%] rounded-full shadow-[0_0_100px_15px_#115bfd55]" />
      <img src="/network-globe.svg" alt="" width={600} height={520} className="relative w-full" />
      <svg viewBox="0 0 600 520" className="absolute inset-0 w-full">
        <defs>
          <radialGradient id="beacon">
            <stop stopColor="#fff" />
            <stop offset=".24" stopColor="#44efff" stopOpacity=".85" />
            <stop offset="1" stopColor="#208bff" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="route-line" x2=".8" y2="1">
            <stop stopColor="#7cecff" />
            <stop offset=".5" stopColor="#2dcfff" />
            <stop offset="1" stopColor="#3e6aff" />
          </linearGradient>
        </defs>
        {routes.map((d, i) => (
          <g key={d} fill="none">
            <path d={d} stroke="#047aff" strokeWidth="5" opacity=".18" />
            <path d={d} stroke="url(#route-line)" strokeWidth="1.5" opacity=".85" />
            <path d={d} pathLength="100" stroke="white" strokeWidth="2" strokeLinecap="round" strokeDasharray="3 97"
              className="motion-dot animate-[route-pulse_2s_linear_infinite]" style={{ animationDelay: `-${i * 0.71}s`, animationDuration: `${2 + i % 3}s` }} />
          </g>
        ))}
        {nodes.map(([x,y]) => (
          <g key={x} transform={`translate(${x} ${y})`}>
            <circle r="23" fill="url(#beacon)" />
            <circle r="10" fill="#059ffc" fillOpacity=".4" stroke="#7aefff" />
            <circle r="4" fill="white" />
          </g>
        ))}
        {[
          { label: 'New York', x: 24, y: 95 },
          { label: 'London', x: 231, y: 94 },
          { label: 'Dubai', x: 448, y: 169 },
          { label: 'São Paulo', x: 38, y: 411 },
          { label: 'Nairobi', x: 431, y: 347 },
        ].map(({ label, x, y }) => (
          <g key={label} transform={`translate(${x} ${y})`}>
            <rect width="104" height="34" rx="10" fill="#061733" fillOpacity=".94" stroke="#5789c1" strokeOpacity=".6" />
            <circle cx="15" cy="17" r="3.5" fill="#4ae3ff" />
            <text x="27" y="22" fill="white" fontSize="14" fontWeight="550">{label}</text>
          </g>
        ))}
      </svg>
    </div>
  );
}

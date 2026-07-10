// src/components/BeakerVisual.jsx
// Simple graduated cylinder/jug with a liquid fill level marking a value.
export default function BeakerVisual({ value = 500, max = 1000, step = 100, animated = false }) {
  const W = 200, H = 180;
  const topY = 14, botY = 160;
  const leftX = 60, rightX = 140;
  const usableH = botY - topY;
  const yForVal = (v) => botY - (v / max) * usableH;
  const fillY = yForVal(value);

  const ticks = [];
  for (let v = 0; v <= max; v += step) {
    const y = yForVal(v);
    ticks.push(<line key={v} x1={rightX} y1={y} x2={rightX + 10} y2={y} stroke="#2E5C8A" strokeWidth="1.5" />);
    if (v % (step * 2) === 0) {
      ticks.push(
        <text key={`t${v}`} x={rightX + 14} y={y + 3} className="diagram-label" style={{ fontSize: '8px' }}>{v}</text>
      );
    }
  }

  return (
    <svg viewBox={`0 0 ${W + 30} ${H}`} className={`instrument-diagram${animated ? ' animated' : ''}`}
      role="img" aria-label="Graduated container showing a volume reading">
      {/* container outline */}
      <path d={`M ${leftX} ${topY} L ${leftX} ${botY} L ${rightX} ${botY} L ${rightX} ${topY}`}
        fill="none" stroke="#2E5C8A" strokeWidth="3" strokeLinejoin="round" />
      {/* liquid fill */}
      <rect x={leftX + 2} y={fillY} width={rightX - leftX - 4} height={botY - fillY}
        fill="#4FC3F7" opacity="0.85" />
      {ticks}
      <text x={(leftX + rightX) / 2} y={fillY - 10} textAnchor="middle" className="diagram-num" style={{ fontSize: '1.05rem' }}>
        ?
      </text>
    </svg>
  );
}

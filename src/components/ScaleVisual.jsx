// src/components/ScaleVisual.jsx
// Simple semi-circular dial scale (0–max kg) with a needle marking a value.
export default function ScaleVisual({ value = 5, max = 10, unit = 'kg', animated = false }) {
  const W = 280, H = 160;
  const cx = W / 2, cy = 128, r = 84;
  const angleForVal = (v) => Math.PI - (v / max) * Math.PI; // 180deg (left) -> 0deg (right)

  const ticks = [];
  for (let i = 0; i <= max; i++) {
    const isMajor = i % (max >= 10 ? 2 : 1) === 0;
    const a = angleForVal(i);
    const x1 = cx + Math.cos(a) * (r - 2);
    const y1 = cy - Math.sin(a) * (r - 2);
    const x2 = cx + Math.cos(a) * (r - (isMajor ? 14 : 8));
    const y2 = cy - Math.sin(a) * (r - (isMajor ? 14 : 8));
    ticks.push(<line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2E5C8A" strokeWidth={isMajor ? 2 : 1} />);
  }

  const needleAngle = angleForVal(value);
  const needleX = cx + Math.cos(needleAngle) * (r - 20);
  const needleY = cy - Math.sin(needleAngle) * (r - 20);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`instrument-diagram${animated ? ' animated' : ''}`}
      role="img" aria-label={`Scale showing a mass reading in ${unit}`}>
      <path d={`M ${cx - r} ${cy} A ${r} ${r} 0 0 1 ${cx + r} ${cy}`} fill="none" stroke="#FFB300" strokeWidth="3" />
      {ticks}
      <text x={cx - r + 4} y={cy + 20} className="diagram-label" style={{ fontSize: '9px' }}>0</text>
      <text x={cx + r - 12} y={cy + 20} className="diagram-label" style={{ fontSize: '9px' }}>{max}</text>
      {/* needle */}
      <line x1={cx} y1={cy} x2={needleX} y2={needleY} stroke="#E65C00" strokeWidth="4" strokeLinecap="round" />
      <circle cx={cx} cy={cy} r="7" fill="#E65C00" />
      {/* base */}
      <rect x={cx - 46} y={cy} width="92" height="14" rx="3" fill="#FFF9C4" stroke="#FFB300" strokeWidth="2" />
      <text x={cx} y={cy - 34} textAnchor="middle" className="diagram-num" style={{ fontSize: '1.05rem' }}>?</text>
      <text x={cx} y={cy + 32} textAnchor="middle" className="diagram-label" style={{ fontSize: '10px' }}>{unit}</text>
    </svg>
  );
}

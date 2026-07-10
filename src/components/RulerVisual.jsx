// src/components/RulerVisual.jsx
// Simple horizontal ruler (0–20 cm) with a pointer marking a value.
export default function RulerVisual({ value = 10, max = 20, animated = false }) {
  const W = 280, H = 150;
  const padL = 20, padR = 20;
  const rulerY = 70;
  const usableW = W - padL - padR;
  const xForVal = (v) => padL + (v / max) * usableW;

  const ticks = [];
  for (let i = 0; i <= max; i++) {
    const isMajor = i % 5 === 0;
    ticks.push(
      <line key={i}
        x1={xForVal(i)} y1={rulerY}
        x2={xForVal(i)} y2={rulerY + (isMajor ? 18 : 10)}
        stroke="#2E5C8A" strokeWidth={isMajor ? 2 : 1}
      />
    );
    if (isMajor) {
      ticks.push(
        <text key={`l${i}`} x={xForVal(i)} y={rulerY + 32} textAnchor="middle" className="diagram-label" style={{ fontSize: '9px' }}>
          {i}
        </text>
      );
    }
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className={`instrument-diagram${animated ? ' animated' : ''}`}
      role="img" aria-label={`Ruler showing ${value} centimetres`}>
      {/* ruler body */}
      <rect x={padL} y={rulerY - 6} width={usableW} height="12" rx="3" fill="#FFF9C4" stroke="#FFB300" strokeWidth="2" />
      {ticks}
      {/* pointer */}
      <line x1={xForVal(value)} y1={rulerY - 40} x2={xForVal(value)} y2={rulerY - 4} stroke="#E65C00" strokeWidth="3" />
      <polygon points={`${xForVal(value) - 7},${rulerY - 40} ${xForVal(value) + 7},${rulerY - 40} ${xForVal(value)},${rulerY - 26}`} fill="#E65C00" />
      <text x={xForVal(value)} y={rulerY - 48} textAnchor="middle" className="diagram-num" style={{ fontSize: '1.05rem' }}>
        ?
      </text>
    </svg>
  );
}

// src/components/MeasureDiagram.jsx
// Bond-style diagram for measurement conversions: Value × Factor = Result
// Same SVG structure/rhythm as a classic part-part-whole diagram, relabelled
// for unit conversion so the visual language stays consistent across phases.

export default function MeasureDiagram({
  value,
  factor,
  result,
  missing = 'none',
  unitBig = '',
  unitSmall = '',
  animated = false,
}) {
  const isMissing = (slot) => missing === slot;
  const display = (val, slot) => (isMissing(slot) ? '?' : val);
  const fillFor = (slot) => (isMissing(slot) ? '#FFF9C4' : slot === 'result' ? '#4A90D9' : '#FF8A50');
  const strokeFor = (slot) => (isMissing(slot) ? '#FFB300' : slot === 'result' ? '#2E5C8A' : '#E65C00');
  const dashFor = (slot) => (isMissing(slot) ? '6 4' : 'none');

  return (
    <svg
      viewBox="0 0 280 230"
      className={`measure-diagram${animated ? ' animated' : ''}`}
      role="img"
      aria-label={`Conversion diagram: ${value} ${unitBig} times ${factor} equals ${result} ${unitSmall}`}
    >
      {/* Branch lines */}
      <line x1="140" y1="78" x2="75" y2="152" stroke="#9B8AC4" strokeWidth="3" />
      <line x1="140" y1="78" x2="205" y2="152" stroke="#9B8AC4" strokeWidth="3" />

      {/* Result — top circle */}
      <circle cx="140" cy="52" r="44" fill={fillFor('result')} stroke={strokeFor('result')}
        strokeWidth="3" strokeDasharray={dashFor('result')} />
      <text x="140" y="59" textAnchor="middle" className="diagram-num">{display(result, 'result')}</text>
      <text x="140" y="18" textAnchor="middle" className="diagram-label">Result{unitSmall ? ` (${unitSmall})` : ''}</text>

      {/* Value — bottom-left */}
      <circle cx="75" cy="178" r="36" fill={fillFor('value')} stroke={strokeFor('value')}
        strokeWidth="3" strokeDasharray={dashFor('value')} />
      <text x="75" y="185" textAnchor="middle" className="diagram-num">{display(value, 'value')}</text>
      <text x="75" y="224" textAnchor="middle" className="diagram-label">Value{unitBig ? ` (${unitBig})` : ''}</text>

      {/* Factor — bottom-right */}
      <circle cx="205" cy="178" r="36" fill={fillFor('factor')} stroke={strokeFor('factor')}
        strokeWidth="3" strokeDasharray={dashFor('factor')} />
      <text x="205" y="185" textAnchor="middle" className="diagram-num">{display(factor, 'factor')}</text>
      <text x="205" y="224" textAnchor="middle" className="diagram-label">× Factor</text>
    </svg>
  );
}

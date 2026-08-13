// src/features/simulate/simulations/ArrayBuilder.jsx
// "Conversion Builder" — find the missing value in a Value × Factor = Result
// bond diagram, using real metric unit pairs.
import React, { useState, useEffect } from 'react';
import Button from '../../../components/Button.jsx';
import MeasureDiagram from '../../../components/MeasureDiagram.jsx';
import { sounds } from '../../../utils/audio.js';

const ROUNDS = 3;
const SLOTS  = ['result', 'value', 'factor'];
const UNITS = [
  { big: 'cm', small: 'mm', factor: 10 },
  { big: 'm',  small: 'cm', factor: 100 },
  { big: 'kg', small: 'g',  factor: 1000 },
  { big: 'l',  small: 'ml', factor: 1000 },
];

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function genRound() {
  const unit = pick(UNITS);
  const value = randInt(2, 9);
  const missing = pick(SLOTS);
  return { unit, value, factor: unit.factor, result: value * unit.factor, missing };
}

function correctFor(s) {
  return s.missing === 'result' ? s.result : s.missing === 'value' ? s.value : s.factor;
}

function genOptions(correct, max) {
  const opts = new Set([correct]);
  for (const off of [1, 2, -1, -2, 3, -3]) {
    if (opts.size >= 4) break;
    const c = correct + off;
    if (c > 0 && c <= max) opts.add(c);
  }
  while (opts.size < 4) opts.add(randInt(1, max));
  return [...opts].sort(() => Math.random() - 0.5);
}

export default function ArrayBuilder({ onComplete }) {
  const [round, setRound]         = useState(0);
  const [setup, setSetup]         = useState(null);
  const [options, setOptions]     = useState([]);
  const [selected, setSelected]   = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore]         = useState(0);

  const newRound = () => {
    const s       = genRound();
    const correct = correctFor(s);
    setSetup(s);
    setOptions(genOptions(correct, s.missing === 'result' ? Math.max(s.result * 2, 100) : s.missing === 'factor' ? 1000 : 12));
    setSelected(null);
    setConfirmed(false);
  };
  useEffect(() => { newRound(); }, []);
  if (!setup) return null;

  const correct   = correctFor(setup);
  const isCorrect = selected === correct;

  const handleConfirm = () => {
    if (!selected || confirmed) return;
    setConfirmed(true);
    isCorrect ? (sounds.correct(), setScore(s => s + 1)) : sounds.wrong();
  };
  const handleNext = () => {
    const next = round + 1;
    if (next >= ROUNDS) { onComplete?.(score); return; }
    setRound(next); newRound();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', flex: 1, minHeight: 0 }}>

      {/* ── Header ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6,
        fontSize: '0.95rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
        <span>Round {round + 1} / {ROUNDS}</span>
        <span>Score: {score}/{round}</span>
      </div>

      <p className="sim-instruction">Find the missing number!</p>

      {/* ── Hint strip ── */}
      <div style={{ fontSize: '0.9rem', fontWeight: 800, textAlign: 'center', color: 'var(--gold)', marginBottom: 8 }}>
        🔢 Use Value × Factor = Result to find the missing number!
      </div>

      {/* ── Diagram ── */}
      <MeasureDiagram
        value={setup.value}
        factor={setup.factor}
        result={setup.result}
        missing={setup.missing}
        unitBig={setup.unit.big}
        unitSmall={setup.unit.small}
        animated
      />

      {/* ── Options ── */}
      <div className="options-grid">
        {options.map(opt => {
          let cls = 'option-btn';
          if (confirmed) {
            if (opt === correct) cls += ' correct';
            else if (opt === selected) cls += ' wrong';
            else cls += ' disabled';
          } else if (selected === opt) cls += ' selected';
          return (
            <button key={opt} className={cls} onClick={() => !confirmed && setSelected(opt)}>
              {opt}
            </button>
          );
        })}
      </div>

      {/* ── Action — always at bottom ── */}
      <div style={{ marginTop: 'auto', paddingTop: 8, flexShrink: 0 }}>
        {!confirmed ? (
          <Button variant="primary" size="sm" onClick={handleConfirm} disabled={!selected} style={{ width: '100%' }}>
            Check Answer ✓
          </Button>
        ) : (
          <>
            <div style={{
              padding: '10px 14px', borderRadius: 'var(--radius-md)', marginBottom: 8,
              background: isCorrect ? 'rgba(0,230,118,0.12)' : 'rgba(255,82,82,0.12)',
              border: `1px solid ${isCorrect ? 'rgba(0,230,118,0.4)' : 'rgba(255,82,82,0.4)'}`,
              fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', textAlign: 'center',
            }}>
              {isCorrect ? '🎉 Correct! Value × Factor = Result!' : `❌ Answer: ${correct}`}
            </div>
            <Button variant="primary" size="sm" onClick={handleNext} style={{ width: '100%' }}>
              {round + 1 >= ROUNDS ? 'Finish ⭐' : 'Next Round →'}
            </Button>
          </>
        )}
      </div>
    </div>
  );
}

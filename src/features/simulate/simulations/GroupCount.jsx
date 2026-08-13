// src/features/simulate/simulations/GroupCount.jsx
// "Fill the Containers" — tap containers to fill them with a fixed amount,
// then find the total measurement (reinforces value × amount = total).
import React, { useState, useEffect } from 'react';
import Button from '../../../components/Button.jsx';
import { sounds } from '../../../utils/audio.js';

const ROUNDS = 3;

const CONTEXTS = [
  { emoji: '🧴', unit: 'ml', label: 'bottles',  singular: 'bottle',  amtRange: [50, 300] },
  { emoji: '🎒', unit: 'g',  label: 'bags',     singular: 'bag',     amtRange: [50, 400] },
  { emoji: '🧵', unit: 'cm', label: 'ribbons',  singular: 'ribbon',  amtRange: [5, 40] },
];

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function genRound() {
  const ctx = pick(CONTEXTS);
  const groups = randInt(3, 5);
  const size = randInt(ctx.amtRange[0], ctx.amtRange[1]);
  return { ctx, groups, size, total: groups * size };
}

function genOptions(total) {
  const opts = new Set([total]);
  for (const off of [1, 2, 3, -1, -2, -3].sort(() => Math.random() - 0.5)) {
    if (opts.size >= 4) break;
    const c = total + off;
    if (c > 0) opts.add(c);
  }
  while (opts.size < 4) opts.add(total + randInt(4, 8));
  return [...opts].sort(() => Math.random() - 0.5);
}

export default function GroupCount({ onComplete }) {
  const [round, setRound]         = useState(0);
  const [setup, setSetup]         = useState(null);
  const [filled, setFilled]       = useState(0);
  const [options, setOptions]     = useState([]);
  const [selected, setSelected]   = useState(null);
  const [confirmed, setConfirmed] = useState(false);
  const [score, setScore]         = useState(0);

  const newRound = () => {
    const s = genRound();
    setSetup(s); setFilled(0); setSelected(null); setConfirmed(false);
    setOptions(genOptions(s.total));
  };
  useEffect(() => { newRound(); }, []);
  if (!setup) return null;

  const allFilled = filled >= setup.groups;
  const isCorrect = selected === setup.total;

  const tapBasket = (i) => {
    if (i === filled) { sounds.click(); setFilled(f => f + 1); }
  };
  const handleConfirm = () => {
    if (!selected || confirmed) return;
    setConfirmed(true);
    isCorrect ? (sounds.correct(), setScore(s => s + 1)) : sounds.wrong();
  };
  const handleNext = () => {
    const next = round + 1;
    if (next >= ROUNDS) { onComplete?.(score + (confirmed && isCorrect ? 0 : 0)); return; }
    setRound(next); newRound();
  };

  return (
    /* Full-height flex column — action area is always at the bottom */
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', flex: 1, minHeight: 0 }}>

      {/* ── Header ── */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6,
        fontSize: '0.95rem', color: 'var(--color-text-muted)', fontFamily: 'var(--font-display)', fontWeight: 700 }}>
        <span>Round {round + 1} / {ROUNDS}</span>
        <span>Score: {score}/{round}</span>
      </div>

      {/* ── Instruction ── */}
      <p className="sim-instruction">
        {allFilled ? `How many ${setup.ctx.unit} in total?` : `Tap each ${setup.ctx.singular} to fill it with ${setup.size} ${setup.ctx.unit}!`}
      </p>

      {/* ── Hint strip ── */}
      <div style={{ fontSize: '0.9rem', fontWeight: 800, textAlign: 'center', color: 'var(--gold)', marginBottom: 8 }}>
        🧴 Tap each container to fill it up, then count the total!
      </div>

      {/* ── Containers ── */}
      <div className="basket-row">
        {Array.from({ length: setup.groups }).map((_, i) => (
          <div key={i} className={`basket-item${i < filled ? ' filled' : ''}`} onClick={() => tapBasket(i)}>
            <div className="basket-icon">{setup.ctx.emoji}</div>
            <div className="basket-count">{i < filled ? `${setup.size}${setup.ctx.unit}` : '?'}</div>
          </div>
        ))}
      </div>

      {/* ── Post-fill content (pushes to bottom when present) ── */}
      {allFilled && (
        <>
          <div className="running-sentence">{setup.groups} × {setup.size} = ?</div>

          <div className="options-grid">
            {options.map(opt => {
              let cls = 'option-btn';
              if (confirmed) {
                if (opt === setup.total) cls += ' correct';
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
        </>
      )}

      {/* ── Action area — lifted above the very bottom for mobile accessibility ── */}
      <div style={{ marginTop: 16, paddingTop: 8, paddingBottom: 8, flexShrink: 0 }}>
        {allFilled && !confirmed && (
          <Button variant="primary" size="sm" onClick={handleConfirm} disabled={!selected} style={{ width: '100%' }}>
            Check Answer ✓
          </Button>
        )}
        {confirmed && (
          <>
            <div style={{
              padding: '10px 14px', borderRadius: 'var(--radius-md)', marginBottom: 8,
              background: isCorrect ? 'rgba(0,230,118,0.12)' : 'rgba(255,82,82,0.12)',
              border: `1px solid ${isCorrect ? 'rgba(0,230,118,0.4)' : 'rgba(255,82,82,0.4)'}`,
              fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '1.05rem', textAlign: 'center',
            }}>
              {isCorrect ? `🎉 Correct! Equal amounts make totals easy to find!` : `❌ Answer: ${setup.total} ${setup.ctx.unit}`}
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

// src/features/simulate/simulations/NumberSentence.jsx
// "Conversion Equation" — two-step learning format:
//   Step 1 (anchor):  1 big = ___ small   (learn the factor)
//   Step 2 (apply):   N big = ___ small   (apply the factor)
import React, { useState, useEffect } from 'react';
import Button from '../../../components/Button.jsx';
import NumberPad from '../../../components/NumberPad.jsx';
import { sounds } from '../../../utils/audio.js';

const ROUNDS = 3;
const UNITS = [
  { big: 'cm', small: 'mm', factor: 10,   bigLabel: 'centimeter',  smallLabel: 'millimeters' },
  { big: 'm',  small: 'cm', factor: 100,  bigLabel: 'meter',       smallLabel: 'centimeters' },
  { big: 'kg', small: 'g',  factor: 1000, bigLabel: 'kilogram',    smallLabel: 'grams'       },
  { big: 'l',  small: 'ml', factor: 1000, bigLabel: 'liter',       smallLabel: 'milliliters' },
];

function randInt(min, max) { return Math.floor(Math.random() * (max - min + 1)) + min; }
function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

function genRound() {
  const unit  = pick(UNITS);
  const value = randInt(2, 9);
  return { unit, value };
}

/* ─── sub-component: one question step ─── */
function QuestionStep({ label, equation, answer, maxDigits, onConfirmed }) {
  const [input, setInput]       = useState('');
  const [confirmed, setConfirmed] = useState(false);

  const isCorrect = Number(input) === answer;

  const handleSubmit = () => {
    if (!input || confirmed) return;
    setConfirmed(true);
    isCorrect ? sounds.correct() : sounds.wrong();
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <p style={{
        fontFamily: 'var(--font-display)', fontWeight: 700,
        fontSize: '0.9rem', color: 'var(--color-text-muted)',
        textAlign: 'center', margin: 0,
      }}>
        {label}
      </p>

      {/* Equation display */}
      <div className="number-sentence" style={{ margin: '4px auto' }}>
        {equation.left.map((part, i) => (
          <span key={i} className={part.type === 'blank' ? 'ns-blank' : part.type === 'op' ? 'ns-op' : 'ns-num'}>
            {part.type === 'blank' ? (confirmed ? input : (input || '?')) : part.text}
          </span>
        ))}
      </div>

      {/* Live feedback label */}
      {!confirmed && (() => {
        const val = Number(input);
        const isMatch = !!input && val === answer;
        const isWrong = !!input && (input.length >= String(answer).length || val > answer) && !isMatch;
        let text = '\u00A0';
        let color = 'transparent';
        if (isMatch) {
          text = '✨ Perfect match!';
          color = 'var(--gold)';
        } else if (isWrong) {
          text = '🤔 Not quite right...';
          color = '#ff5252';
        } else if (input) {
          text = 'Keep typing...';
          color = 'rgba(255,255,255,0.6)';
        }
        return (
          <div style={{
            fontSize: '0.95rem',
            fontWeight: 800,
            textAlign: 'center',
            transition: 'color 0.2s',
            color,
            minHeight: '1.4em',
            margin: '2px 0 4px',
          }}>
            {text}
          </div>
        );
      })()}

      {/* Number pad */}
      {!confirmed && <NumberPad value={input} onChange={setInput} onSubmit={handleSubmit} maxDigits={maxDigits} />}

      {/* Feedback */}
      {confirmed && (
        <div style={{
          padding: '10px 14px', borderRadius: 'var(--radius-md)',
          background: isCorrect ? 'rgba(0,230,118,0.12)' : 'rgba(255,82,82,0.12)',
          border: `1px solid ${isCorrect ? 'rgba(0,230,118,0.4)' : 'rgba(255,82,82,0.4)'}`,
          fontFamily: 'var(--font-display)', fontWeight: 700,
          fontSize: '0.95rem', textAlign: 'center',
        }}>
          {isCorrect ? equation.successMsg : `❌ The answer is ${answer}`}
        </div>
      )}

      {/* Button */}
      {!confirmed ? (
        <Button variant="primary" size="sm" onClick={handleSubmit} disabled={!input} style={{ width: '100%' }}>
          Check Answer ✓
        </Button>
      ) : (
        <Button variant="primary" size="sm" onClick={() => onConfirmed(isCorrect)} style={{ width: '100%' }}>
          {equation.nextLabel} →
        </Button>
      )}
    </div>
  );
}

/* ─── main component ─── */
export default function NumberSentence({ onComplete }) {
  const [round, setRound]   = useState(0);
  const [setup, setSetup]   = useState(null);
  const [step, setStep]     = useState(1);   // 1 = anchor, 2 = apply
  const [score, setScore]   = useState(0);
  const [stepScore, setStepScore] = useState(0); // track correct steps per round

  const newRound = () => { setSetup(genRound()); setStep(1); setStepScore(0); };
  useEffect(() => { newRound(); }, []);
  if (!setup) return null;

  const { unit, value } = setup;

  /* ── Step 1: anchor — "1 meter = ___ centimeters" ── */
  const anchorEquation = {
    left: [
      { type: 'num',  text: `1 ${unit.big}` },
      { type: 'op',   text: '=' },
      { type: 'blank' },
      { type: 'num',  text: unit.small },
    ],
    successMsg: `✅ Yes! 1 ${unit.bigLabel} = ${unit.factor} ${unit.smallLabel}.`,
    nextLabel: 'Now Apply It',
  };

  /* ── Step 2: apply — "2 m = ___ cm" ── */
  const applyEquation = {
    left: [
      { type: 'num',  text: `${value} ${unit.big}` },
      { type: 'op',   text: '=' },
      { type: 'blank' },
      { type: 'num',  text: unit.small },
    ],
    successMsg: `🎉 Since 1 ${unit.bigLabel} = ${unit.factor} ${unit.smallLabel}, ${value} × ${unit.factor} = ${value * unit.factor} ${unit.smallLabel}!`,
    nextLabel: round + 1 >= ROUNDS ? 'Finish ⭐' : 'Next Round',
  };

  const handleStepConfirmed = (correct) => {
    const newStepScore = stepScore + (correct ? 1 : 0);
    setStepScore(newStepScore);

    if (step === 1) {
      setStep(2);
    } else {
      // Both steps done — award point only if apply step was correct
      if (correct) setScore(s => s + 1);
      const next = round + 1;
      if (next >= ROUNDS) {
        onComplete?.(score + (correct ? 1 : 0));
      } else {
        setRound(next);
        newRound();
      }
    }
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', width: '100%', flex: 1, minHeight: 0 }}>

      {/* ── Header ── */}
      <div style={{
        display: 'flex', justifyContent: 'space-between', marginBottom: 6,
        fontSize: '0.95rem', color: 'var(--color-text-muted)',
        fontFamily: 'var(--font-display)', fontWeight: 700,
      }}>
        <span>Round {round + 1} / {ROUNDS}</span>
        <span>Score: {score}/{round}</span>
      </div>

      {/* ── Step indicator ── */}
      <div style={{
        display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 10,
      }}>
        {[1, 2].map(s => (
          <div key={s} style={{
            height: 5, flex: 1, borderRadius: 3,
            background: s <= step
              ? 'var(--color-primary, #7c3aed)'
              : 'rgba(255,255,255,0.12)',
            transition: 'background 0.3s',
          }} />
        ))}
      </div>

      <p className="sim-instruction" style={{ marginBottom: 6 }}>
        {step === 1 ? '🔑 First, learn the conversion:' : '✏️ Now apply what you know:'}
      </p>

      {/* ── Active step ── */}
      {step === 1 && (
        <QuestionStep
          key={`r${round}-step1`}
          label={`How many ${unit.smallLabel} are in 1 ${unit.bigLabel}?`}
          equation={anchorEquation}
          answer={unit.factor}
          maxDigits={Math.max(3, String(unit.factor).length + 1)}
          onConfirmed={handleStepConfirmed}
        />
      )}
      {step === 2 && (
        <QuestionStep
          key={`r${round}-step2`}
          label={`If 1 ${unit.big} = ${unit.factor} ${unit.small}, then ${value} ${unit.big} = ?`}
          equation={applyEquation}
          answer={value * unit.factor}
          maxDigits={Math.max(3, String(value * unit.factor).length + 1)}
          onConfirmed={handleStepConfirmed}
        />
      )}
    </div>
  );
}

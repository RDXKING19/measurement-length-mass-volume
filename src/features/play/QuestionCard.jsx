// src/features/play/QuestionCard.jsx
import React from 'react';
import HintBubble from '../../components/HintBubble.jsx';
import MeasureDiagram from '../../components/MeasureDiagram.jsx';
import ArrayGrid from '../../components/ArrayGrid.jsx';
import RulerVisual from '../../components/RulerVisual.jsx';
import ScaleVisual from '../../components/ScaleVisual.jsx';
import BeakerVisual from '../../components/BeakerVisual.jsx';

/**
 * Renders a single question card with topic badge, visual aid,
 * question text, option grid, optional hint, and mascot row.
 */
export default function QuestionCard({
  question,
  selected,
  confirmed,
  onSelect,
  showHint,
  worldAccent,
}) {
  const { questionText, visual, options, correctAnswer, explanation,
    value, factor, result, missingSlot, unitBig, unitSmall, category,
    itemEmoji, max, unitLabel, type } = question;

  const topicLabel = type.replace(/_/g, ' ');

  return (
    <div className="question-card glass-card">
      {/* Topic badge */}
      <div className="topic-badge" style={{ borderColor: `${worldAccent}66`, color: worldAccent }}>
        {topicLabel}
      </div>

      {/* Question text */}
      <p className="question-text">{questionText}</p>

      {/* Visual aid */}
      {visual === 'diagram' && (
        <div className="question-visual">
          <MeasureDiagram value={value} factor={factor} result={result}
            missing={missingSlot || 'none'} unitBig={unitBig} unitSmall={unitSmall} animated />
        </div>
      )}
      {visual === 'instrument' && (
        <div className="question-visual">
          {category === 'length' && <RulerVisual value={value} max={max} animated />}
          {category === 'mass' && <ScaleVisual value={value} max={max} unit={unitLabel} animated />}
          {category === 'volume' && <BeakerVisual value={value} max={max} step={50} animated />}
        </div>
      )}
      {visual === 'grid' && (
        <div className="question-visual">
          <ArrayGrid groups={1} size={Math.min(value, 10)} itemEmoji={itemEmoji || '📦'} />
        </div>
      )}

      {/* Hint */}
      {showHint && !confirmed && (
        <HintBubble>{question.hint1}</HintBubble>
      )}

      {/* Options */}
      <div className="options-grid">
        {options.map((opt) => {
          let cls = 'option-btn';
          if (confirmed) {
            if (opt === correctAnswer) cls += ' correct';
            else if (opt === selected) cls += ' wrong';
            else cls += ' disabled';
          } else if (selected === opt) {
            cls += ' selected';
          }
          return (
            <button key={opt} className={cls} onClick={() => onSelect(opt)} disabled={confirmed}>
              {opt}
            </button>
          );
        })}
      </div>

      {/* Explanation shown after confirmation */}
      {confirmed && explanation && (
        <div style={{
          marginTop: 14,
          padding: '10px 14px',
          background: 'rgba(255,255,255,0.05)',
          borderRadius: 'var(--radius-md)',
          fontSize: '1rem',
          color: 'rgba(255,255,255,0.8)',
        }}>
          💡 {explanation}
        </div>
      )}

      {/* Mascot */}
      <div className="mascot-container" style={{ marginTop: 16 }}>
        <span className="mascot" aria-hidden="true">🐣</span>
        <div className="speech-bubble">
          {confirmed
            ? selected === correctAnswer
              ? "Brilliant! You got it! 🎉"
              : "Keep trying! You'll get it! 💪"
            : "Think about the units and the conversion…"}
        </div>
      </div>
    </div>
  );
}

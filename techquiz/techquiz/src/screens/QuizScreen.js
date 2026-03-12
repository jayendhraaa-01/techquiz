import React, { useState, useEffect, useRef } from 'react';
import TimerCircle from '../components/TimerCircle';
import { Q_TIME } from '../data';

export default function QuizScreen({ round, questions, onFinish }) {
  const [qIdx,     setQIdx]     = useState(0);
  const [timeLeft, setTimeLeft] = useState(Q_TIME);
  const [selected, setSelected] = useState(null);
  const [locked,   setLocked]   = useState(false);
  const scoreRef = useRef(0);
  const [displayScore, setDisplayScore] = useState(0);

  const q = questions[qIdx];

  // Timer
  useEffect(() => {
    if (locked) return;
    const id = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) { clearInterval(id); setLocked(true); return 0; }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(id);
  }, [qIdx, locked]);

  const answer = (i) => {
    if (locked) return;
    setSelected(i);
    setLocked(true);
    if (i === q.ans) {
      scoreRef.current += 10;
      setDisplayScore(scoreRef.current);
    }
  };

  const nextQ = () => {
    const nx = qIdx + 1;
    if (nx >= questions.length) {
      onFinish(scoreRef.current);
      return;
    }
    setQIdx(nx);
    setSelected(null);
    setLocked(false);
    setTimeLeft(Q_TIME);
  };

  const rCls   = round === 1 ? 'r1' : round === 2 ? 'r2' : 'r3';
  const rLabel = round === 1 ? 'ROUND 1' : round === 2 ? 'ROUND 2' : 'FINAL ROUND';

  return (
    <div className="tq-app p4 tq-content" style={{ paddingTop: '1.5rem', paddingBottom: '3rem' }}>
      <div className="scanline" />
      <div className="max-2xl mx-auto">

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
          <div className="col gap2">
            <div className={`r-badge ${rCls}`}>{rLabel}</div>
            <div style={{ fontSize: '11px', color: 'rgba(226,232,240,.35)', fontFamily: 'Orbitron', letterSpacing: '1px' }}>
              Q {qIdx + 1} / {questions.length}
            </div>
          </div>
          <TimerCircle time={timeLeft} />
          <div className="text-center">
            <div className="orb cyan" style={{ fontSize: '1.4rem', fontWeight: 700 }}>{displayScore}</div>
            <div style={{ fontSize: '9px', color: 'rgba(226,232,240,.35)', letterSpacing: '1px', fontFamily: 'Orbitron' }}>SCORE</div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="prog-wrap mb6">
          <div className="prog-fill" style={{ width: `${((qIdx + 1) / questions.length) * 100}%` }} />
        </div>

        {/* Question card */}
        <div className="card pop-in mb4">
          {round === 1 && (
            <div className="vis-box">
              <div>{q.visual}</div>
              <div style={{ fontSize: '10px', color: 'rgba(226,232,240,.35)', letterSpacing: '2px', marginTop: '8px', fontFamily: 'Orbitron' }}>
                {q.cat}
              </div>
            </div>
          )}
          <p style={{ fontSize: '1rem', lineHeight: 1.65, color: '#e2e8f0', fontFamily: 'Space Mono' }}>
            {q.q}
          </p>
        </div>

        {/* Options */}
        <div className="col gap3">
          {q.opts.map((opt, i) => {
            let cls = '';
            if (locked) {
              if (i === q.ans)                cls = 'show-correct';
              if (i === selected && i !== q.ans) cls = 'wrong';
              if (i === selected && i === q.ans) cls = 'correct';
            } else if (i === selected) cls = 'sel';

            return (
              <button key={i} className={`a-btn ${cls} fade-up`}
                style={{ animationDelay: `${i * .07}s` }}
                onClick={() => answer(i)} disabled={locked}>
                <div className="a-lbl">{String.fromCharCode(65 + i)}</div>
                <span style={{ flex: 1 }}>{opt}</span>
                {locked && i === q.ans             && <span style={{ color: '#00ff9f', fontSize: '15px' }}>✓</span>}
                {locked && i === selected && i !== q.ans && <span style={{ color: '#ff4560', fontSize: '15px' }}>✗</span>}
              </button>
            );
          })}
        </div>

        {/* Feedback + next */}
        {locked && (
          <div className="text-center mt6 fade-in">
            <div className="orb mb4" style={{
              fontSize: '.8rem', letterSpacing: '1px',
              color: selected === q.ans ? '#00ff9f' : selected === null ? '#fbbf24' : '#ff4560',
            }}>
              {selected === q.ans
                ? '✓ CORRECT! +10 POINTS'
                : selected === null
                ? "⏱ TIME'S UP — 0 POINTS"
                : '✗ WRONG ANSWER — 0 POINTS'}
            </div>
            <button className="btn btn-p" onClick={nextQ}>
              {qIdx + 1 < questions.length ? 'NEXT QUESTION →' : 'FINISH ROUND →'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

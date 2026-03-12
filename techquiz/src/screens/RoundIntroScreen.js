import React from 'react';

const INFO = {
  2: { label: 'ROUND 2',     sub: 'Technical MCQ',          qs: 10, col: '#a78bfa', cls: 'r2', emoji: '🧠' },
  3: { label: 'FINAL ROUND', sub: 'Advanced Technical MCQ', qs: 10, col: '#fbbf24', cls: 'r3', emoji: '🏆' },
};

export default function RoundIntroScreen({ round, onBegin }) {
  const info = INFO[round];
  return (
    <div className="tq-app center full p4">
      <div className="scanline" />
      <div className="tq-content max-md w-full text-center pop-in" style={{ width: '100%' }}>
        <div className="card col gap6" style={{ padding: '3rem 2rem', alignItems: 'center' }}>
          <div style={{ fontSize: '4rem' }}>{info.emoji}</div>
          <div>
            <div className={`r-badge ${info.cls} mb3`}>{info.label}</div>
            <h2 className="orb" style={{ fontSize: '1.4rem', color: info.col, letterSpacing: '2px', marginBottom: '8px' }}>
              {info.sub}
            </h2>
            <p className="dim" style={{ fontSize: '13px' }}>{info.qs} Questions · 15 seconds each</p>
          </div>
          <div style={{ background: 'rgba(0,200,255,.05)', border: '1px solid rgba(0,200,255,.15)', borderRadius: 8, padding: '12px 20px', width: '100%' }}>
            <p style={{ color: '#00c8ff', fontSize: '13px' }}>🎯 You advanced from Round {round - 1}!</p>
          </div>
          <button className="btn btn-p" onClick={onBegin}>BEGIN ROUND →</button>
        </div>
      </div>
    </div>
  );
}

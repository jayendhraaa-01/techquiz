import React from 'react';

export default function FinalScreen({ lb, onRestart }) {
  const winner = lb[0];

  return (
    <div className="tq-app p4 tq-content" style={{ paddingTop: '2rem', paddingBottom: '3rem' }}>
      <div className="scanline" />
      <div className="max-2xl mx-auto text-center">

        {/* Trophy hero */}
        <div className="fade-up mb8">
          <div style={{ fontSize: '5rem', marginBottom: '1rem', display: 'inline-block', animation: 'pulse 1.5s infinite' }}>
            🏆
          </div>
          <h1 className="orb" style={{ fontSize: '2.2rem', fontWeight: 900, color: '#fbbf24', letterSpacing: '3px', textShadow: '0 0 40px rgba(251,191,36,.6)' }}>
            QUIZ CHAMPION!
          </h1>
          <p className="dim" style={{ marginTop: '8px', fontSize: '13px' }}>College Symposium 2024 · Tech Quiz Finals</p>
        </div>

        {/* Winner card */}
        <div className="card mb6 fade-up-d1" style={{ padding: '2.5rem', borderColor: 'rgba(251,191,36,.3)', background: 'rgba(251,191,36,.04)' }}>
          <div style={{ fontSize: '10px', color: '#fbbf24', letterSpacing: '3px', fontFamily: 'Orbitron', marginBottom: '12px' }}>
            🥇 CHAMPION
          </div>
          <div className="orb" style={{ fontSize: '1.8rem', fontWeight: 700, color: '#fbbf24', marginBottom: '6px' }}>
            {winner?.name}
          </div>
          <div>
            <span className="orb" style={{ fontSize: '2.5rem', color: '#fbbf24', fontWeight: 700 }}>{winner?.score}</span>
            <span className="orb" style={{ fontSize: '1rem', color: 'rgba(251,191,36,.5)', marginLeft: '6px' }}>pts</span>
          </div>
        </div>

        {/* Full final standings */}
        <div className="card fade-up-d2">
          <h3 className="label-xs mb4">FINAL STANDINGS</h3>
          <div className="col gap2">
            {lb.map((p, i) => (
              <div key={i} className={`lb-row ${p.isMe ? 'me' : ''} ${i === 0 ? 'gold-row' : ''}`}>
                <div className="orb" style={{ width: 28, textAlign: 'center', fontSize: '13px',
                  color: i === 0 ? '#fbbf24' : i === 1 ? '#94a3b8' : i === 2 ? '#cd7f32' : 'rgba(226,232,240,.3)' }}>
                  {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}
                </div>
                <span style={{ flex: 1, fontSize: '13px', textAlign: 'left', color: p.isMe ? '#00c8ff' : '#e2e8f0' }}>
                  {p.name}
                </span>
                <span className="orb" style={{ fontSize: '13px', fontWeight: 700, color: p.isMe ? '#00c8ff' : '#e2e8f0' }}>
                  {p.score}
                </span>
              </div>
            ))}
          </div>
        </div>

        <button className="btn btn-g mt6" onClick={onRestart}>PLAY AGAIN</button>
      </div>
    </div>
  );
}

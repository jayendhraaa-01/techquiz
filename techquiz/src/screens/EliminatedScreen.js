import React from 'react';

export default function EliminatedScreen({ player, totalScore, nextRound, onRestart }) {
  return (
    <div className="tq-app center full p4">
      <div className="scanline" />
      <div className="tq-content max-md w-full text-center pop-in" style={{ width: '100%' }}>
        <div className="card col gap6" style={{ padding: '3rem 2rem', alignItems: 'center' }}>
          <div style={{ fontSize: '4rem' }}>😔</div>
          <div>
            <h2 className="orb red" style={{ fontSize: '1.5rem', letterSpacing: '2px', marginBottom: '8px' }}>
              ELIMINATED
            </h2>
            <p className="dim" style={{ fontSize: '14px' }}>
              You didn't make the cut for Round {nextRound}
            </p>
          </div>
          <div style={{ background: 'rgba(255,69,96,.05)', border: '1px solid rgba(255,69,96,.15)', borderRadius: 8, padding: '20px 28px', width: '100%', textAlign: 'center' }}>
            <div className="orb red" style={{ fontSize: '2.2rem', marginBottom: '4px' }}>{totalScore}</div>
            <div className="label-xs" style={{ textAlign: 'center', marginBottom: 0 }}>TOTAL SCORE</div>
          </div>
          <p className="dim" style={{ fontSize: '13px' }}>
            Great effort, <strong style={{ color: '#e2e8f0' }}>{player}</strong>! Better luck next time.
          </p>
          <button className="btn btn-g" onClick={onRestart}>PLAY AGAIN</button>
        </div>
      </div>
    </div>
  );
}

import React, { useState } from 'react';
import { BOTS } from '../data';

function buildLeaderboard(player, playerScore, qCount) {
  const bots = BOTS.map(b => ({
    name:  b.name,
    score: Math.round((Math.random() * .3 + b.skill * .7) * qCount * 10),
    isBot: true,
  }));
  return [...bots, { name: player + ' ✦', score: playerScore, isMe: true }]
    .sort((a, b) => b.score - a.score);
}

export default function LeaderboardScreen({ round, player, playerScore, qCount, onAdvance }) {
  const [lb]      = useState(() => buildLeaderboard(player, playerScore, qCount));
  const [advSel, setAdvSel] = useState(() => {
    const top = lb.slice(0, round < 3 ? 4 : lb.length).map(p => p.name);
    return new Set(top);
  });

  const me     = lb.find(p => p.isMe);
  const myRank = lb.findIndex(p => p.isMe) + 1;
  const maxScore = qCount * 10;
  const rCls   = round === 1 ? 'r1' : round === 2 ? 'r2' : 'r3';
  const rLabel = round === 1 ? 'ROUND 1 COMPLETE' : round === 2 ? 'ROUND 2 COMPLETE' : 'FINAL ROUND COMPLETE';

  const toggleAdv = (name) => {
    const s = new Set(advSel);
    s.has(name) ? s.delete(name) : s.add(name);
    setAdvSel(s);
  };

  const handleAdvance = () => {
    const advanced = me && advSel.has(me.name);
    onAdvance(lb, advanced, advSel);
  };

  return (
    <div className="tq-app p4 tq-content" style={{ paddingTop: '2rem', paddingBottom: '3rem' }}>
      <div className="scanline" />
      <div className="max-2xl mx-auto">

        {/* Header */}
        <div className="text-center mb8 fade-up">
          <div className={`r-badge ${rCls} mb3`}>{rLabel}</div>
          <h1 className="orb" style={{ fontSize: '2rem', fontWeight: 900, letterSpacing: '3px', color: '#00c8ff', textShadow: '0 0 30px rgba(0,200,255,.4)' }}>
            LEADERBOARD
          </h1>
          <p className="dim" style={{ fontSize: '13px', marginTop: '6px' }}>
            Your rank: <span className="cyan orb" style={{ fontSize: '1.1rem' }}>#{myRank}</span> of {lb.length}
            &nbsp;&nbsp;·&nbsp;&nbsp;Your score: <span className="cyan orb">{playerScore}</span>
          </p>
        </div>

        {/* Podium */}
        {lb.length >= 3 && (
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'center', gap: '.75rem', marginBottom: '2rem', height: 130 }}>
            {[lb[1], lb[0], lb[2]].map((p, i) => {
              if (!p) return null;
              const rank = [2, 1, 3][i];
              const ht   = ['85px', '130px', '65px'][i];
              const col  = ['#94a3b8', '#fbbf24', '#cd7f32'][i];
              const med  = ['🥈', '🥇', '🥉'][i];
              const rgb  = rank === 1 ? '251,191,36' : rank === 2 ? '148,163,184' : '205,127,50';
              return (
                <div key={i} className="col text-center" style={{ alignItems: 'center', flex: 1, maxWidth: 120 }}>
                  <div style={{ fontSize: rank === 1 ? '1.4rem' : '1.1rem', marginBottom: 4 }}>{med}</div>
                  <div style={{ fontSize: '11px', color: 'rgba(226,232,240,.55)', marginBottom: 4, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: '100%', padding: '0 4px' }}>
                    {p.name}
                  </div>
                  <div style={{ width: '100%', height: ht, background: `rgba(${rgb},.1)`, border: `1px solid rgba(${rgb},.3)`, borderRadius: '6px 6px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <span className="orb" style={{ color: col, fontWeight: 700, fontSize: '1.1rem' }}>{p.score}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* Full rankings */}
        <div className="card mb6 fade-up-d1">
          <div className="col gap2">
            {lb.map((p, i) => (
              <div key={i} className={`lb-row ${p.isMe ? 'me' : ''} ${i === 0 ? 'gold-row' : ''} fade-up`}
                style={{ animationDelay: `${i * .04}s` }}>
                <div className="orb" style={{ width: 28, textAlign: 'center', fontSize: '13px', fontWeight: 700,
                  color: i === 0 ? '#fbbf24' : i === 1 ? '#94a3b8' : i === 2 ? '#cd7f32' : 'rgba(226,232,240,.3)' }}>
                  {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : i + 1}
                </div>
                <div style={{ flex: 1, overflow: 'hidden' }}>
                  <div style={{ fontSize: '13px', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', color: p.isMe ? '#00c8ff' : '#e2e8f0' }}>
                    {p.name}
                  </div>
                  <div className="prog-wrap mt1" style={{ height: 3 }}>
                    <div className="prog-fill" style={{ width: `${(p.score / maxScore) * 100}%` }} />
                  </div>
                </div>
                <div className="orb" style={{ fontSize: '14px', fontWeight: 700, minWidth: 40, textAlign: 'right', color: p.isMe ? '#00c8ff' : '#e2e8f0' }}>
                  {p.score}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Admin: select who advances */}
        {round < 3 && (
          <div className="card mb4 fade-up-d2">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '8px' }}>
              <h3 className="label-xs" style={{ marginBottom: 0 }}>
                ADMIN: SELECT WHO ADVANCES TO ROUND {round + 1}
              </h3>
              <div className="dim" style={{ fontSize: '11px' }}>{advSel.size} selected</div>
            </div>
            <div className="col gap2 mb4">
              {lb.map((p, i) => (
                <div key={i} onClick={() => toggleAdv(p.name)}
                  style={{ display: 'flex', alignItems: 'center', gap: '10px', padding: '9px 12px', borderRadius: 6,
                    background: advSel.has(p.name) ? 'rgba(0,200,255,.05)' : 'transparent', cursor: 'pointer', transition: 'all .15s' }}>
                  <div className={`chk ${advSel.has(p.name) ? 'on' : ''}`}>
                    {advSel.has(p.name) && '✓'}
                  </div>
                  <span style={{ flex: 1, fontSize: '13px', color: p.isMe ? '#00c8ff' : '#e2e8f0' }}>{p.name}</span>
                  <span className="orb dim" style={{ fontSize: '12px' }}>{p.score} pts</span>
                </div>
              ))}
            </div>
            <button className="btn btn-p w-full" onClick={handleAdvance}>
              ADVANCE SELECTED → ROUND {round + 1}
            </button>
          </div>
        )}

        {round === 3 && (
          <button className="btn btn-s w-full fade-up-d2" onClick={handleAdvance}>
            🏆 VIEW FINAL RESULTS
          </button>
        )}
      </div>
    </div>
  );
}

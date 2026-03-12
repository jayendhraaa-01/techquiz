import React from 'react';
import { BOTS } from '../data';

export default function AdminScreen({ onStartRound }) {
  const participants = [...BOTS.map(b => b.name), 'Student (Demo)'];

  return (
    <div className="tq-app p4 tq-content" style={{ paddingTop: '2rem', paddingBottom: '3rem' }}>
      <div className="scanline" />
      <div className="admin-pill">ADMIN MODE</div>

      <div className="max-3xl mx-auto tq-content">

        {/* Header */}
        <div className="text-center mb8 fade-up">
          <div className="tag" style={{ borderColor: 'rgba(255,69,96,.35)', background: 'rgba(255,69,96,.08)', color: '#ff4560' }}>
            ADMIN CONTROL PANEL
          </div>
          <h1 className="orb" style={{ fontSize: '2rem', fontWeight: 900, color: '#ff4560', letterSpacing: '2px', marginTop: '1rem' }}>
            QUIZ MANAGER
          </h1>
          <p className="dim" style={{ fontSize: '12px', marginTop: '6px' }}>
            Room Code: <strong className="orb" style={{ color: '#00c8ff', letterSpacing: '3px' }}>TECH2024</strong>
            &nbsp;&nbsp;|&nbsp;&nbsp;
            Admin Code: <strong className="orb" style={{ color: '#ff4560', letterSpacing: '3px' }}>ADMIN2024</strong>
          </p>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '1rem', marginBottom: '2rem' }}>
          {[
            { icon: '👥', label: 'PARTICIPANTS', val: participants.length },
            { icon: '🔑', label: 'ROOM CODE',    val: 'TECH2024'          },
            { icon: '🏆', label: 'ROUNDS',        val: 3                  },
          ].map((s, i) => (
            <div key={i} className={`card card-sm text-center fade-up-d${i + 1}`}>
              <div style={{ fontSize: '1.8rem', marginBottom: '6px' }}>{s.icon}</div>
              <div className="orb cyan" style={{ fontSize: '1.3rem', fontWeight: 700 }}>{s.val}</div>
              <div className="label-xs" style={{ textAlign: 'center', marginTop: '4px', marginBottom: 0 }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Participant list */}
        <div className="card mb4 fade-up-d1">
          <h3 className="label-xs" style={{ marginBottom: '1rem' }}>
            REGISTERED PARTICIPANTS ({participants.length})
          </h3>
          <div className="col gap2">
            {participants.map((name, i) => (
              <div key={i} className="lb-row" style={{ padding: '9px 14px' }}>
                <div className="orb" style={{ width: 26, fontSize: '11px', color: 'rgba(226,232,240,.35)' }}>{i + 1}</div>
                <span style={{ flex: 1, fontSize: '13px', color: i === participants.length - 1 ? '#00c8ff' : '#e2e8f0' }}>
                  {name}
                </span>
                <div style={{ width: 7, height: 7, borderRadius: '50%', background: '#00ff9f', boxShadow: '0 0 6px #00ff9f' }} />
              </div>
            ))}
          </div>
        </div>

        {/* Round controls */}
        <div className="col gap3 fade-up-d2">
          {[
            { r: 1, label: 'START ROUND 1',    sub: '15 questions · Image Identification · 15s each', cls: 'btn-p' },
            { r: 2, label: 'START ROUND 2',    sub: '10 questions · Technical MCQ · 15s each',        cls: 'btn-g' },
            { r: 3, label: 'START FINAL ROUND', sub: '10 questions · Advanced MCQ · 15s each',        cls: 'btn-d' },
          ].map(({ r, label, sub, cls }) => (
            <div key={r} className="card card-sm" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '1rem', flexWrap: 'wrap' }}>
              <div>
                <div className={`r-badge r${r} mb2`}>ROUND {r}</div>
                <div style={{ fontSize: '12px', color: 'rgba(226,232,240,.45)', marginTop: '4px' }}>{sub}</div>
              </div>
              <button className={`btn ${cls}`} style={{ flexShrink: 0 }} onClick={() => onStartRound(r)}>
                {label}
              </button>
            </div>
          ))}
        </div>

        {/* Instructions */}
        <div className="card mt6 fade-up-d3" style={{ background: 'rgba(0,200,255,.03)' }}>
          <h3 className="label-xs mb4">HOW IT WORKS</h3>
          <div className="col gap3" style={{ fontSize: '13px', color: 'rgba(226,232,240,.6)', lineHeight: 1.7 }}>
            <p>1. Click <span className="cyan">Start Round 1</span> to begin — all students will auto-start their quiz.</p>
            <p>2. After Round 1 ends, review the <span className="cyan">leaderboard</span> and select which students advance.</p>
            <p>3. Click <span className="cyan">Advance Selected → Round 2</span> — only those students proceed.</p>
            <p>4. Repeat for the Final Round. The highest scorer wins! 🏆</p>
          </div>
        </div>
      </div>
    </div>
  );
}

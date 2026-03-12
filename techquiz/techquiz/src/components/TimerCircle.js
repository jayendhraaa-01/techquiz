import React from 'react';
import { Q_TIME } from '../data';

export default function TimerCircle({ time }) {
  const r    = 44;
  const circ = 2 * Math.PI * r;
  const col  = time <= 5 ? '#ff4560' : time <= 9 ? '#fbbf24' : '#00c8ff';
  const offset = circ * (1 - time / Q_TIME);

  return (
    <div style={{ position: 'relative', width: 104, height: 104 }}>
      <svg width="104" height="104" style={{ transform: 'rotate(-90deg)' }}>
        <circle cx="52" cy="52" r={r} fill="none"
          stroke="rgba(0,200,255,.1)" strokeWidth="6" />
        <circle cx="52" cy="52" r={r} fill="none"
          stroke={col} strokeWidth="6"
          strokeDasharray={circ}
          strokeDashoffset={offset}
          strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset .9s linear, stroke .3s' }} />
      </svg>
      <div style={{
        position: 'absolute', inset: 0,
        display: 'flex', flexDirection: 'column',
        alignItems: 'center', justifyContent: 'center',
      }}>
        <span className="orb" style={{ fontSize: '1.55rem', fontWeight: 700, color: col, lineHeight: 1 }}>
          {time}
        </span>
        <span style={{ fontSize: '8px', color: 'rgba(226,232,240,.35)', letterSpacing: '1px', marginTop: 2, fontFamily: 'Orbitron' }}>
          SEC
        </span>
      </div>
    </div>
  );
}

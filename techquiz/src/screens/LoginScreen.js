import React, { useState } from 'react';
import { ROOM_CODE, ADMIN_CODE } from '../data';

export default function LoginScreen({ onLogin, onAdmin }) {
  const [nameIn,   setNameIn]   = useState('');
  const [roomIn,   setRoomIn]   = useState('');
  const [loginErr, setLoginErr] = useState('');

  function doLogin() {
    const code = roomIn.trim().toUpperCase();
    if (code === ADMIN_CODE) { onAdmin(); return; }
    if (code !== ROOM_CODE)  { setLoginErr('❌  Invalid room code. Hint: TECH2024'); return; }
    if (!nameIn.trim())      { setLoginErr('❌  Please enter your name'); return; }
    onLogin(nameIn.trim());
  }

  return (
    <div className="tq-app center full p4">
      <div className="scanline" />
      <div className="tq-content max-md w-full fade-up" style={{ width: '100%' }}>

        {/* Title */}
        <div className="text-center mb8">
          <div className="tag mb4">COLLEGE SYMPOSIUM 2024</div>
          <h1 className="orb" style={{
            fontSize: '2.6rem', fontWeight: 900, color: '#00c8ff',
            letterSpacing: '2px', textShadow: '0 0 40px rgba(0,200,255,.55)', lineHeight: 1.05,
          }}>
            TECH<br />QUIZ
          </h1>
          <p className="dim" style={{ fontSize: '11px', letterSpacing: '3px', marginTop: '8px' }}>
            THREE ROUNDS · ONE CHAMPION
          </p>
        </div>

        {/* Login form */}
        <div className="card col gap5">
          <div>
            <label className="label-xs">YOUR NAME</label>
            <input className="input" placeholder="Enter your full name"
              value={nameIn}
              onChange={e => { setNameIn(e.target.value); setLoginErr(''); }}
              onKeyDown={e => e.key === 'Enter' && doLogin()} />
          </div>
          <div>
            <label className="label-xs">ROOM CODE</label>
            <input className="input" placeholder="e.g. TECH2024"
              value={roomIn}
              onChange={e => { setRoomIn(e.target.value.toUpperCase()); setLoginErr(''); }}
              onKeyDown={e => e.key === 'Enter' && doLogin()}
              style={{ fontFamily: 'Orbitron,sans-serif', letterSpacing: '3px' }} />
          </div>

          {loginErr && (
            <div style={{ color: '#ff4560', fontSize: '12px', textAlign: 'center' }}>
              {loginErr}
            </div>
          )}

          <button className="btn btn-p w-full" onClick={doLogin}>
            ENTER QUIZ →
          </button>

          <p className="dim text-center" style={{ fontSize: '11px' }}>
            Admins: use your admin code <strong style={{ color: '#ff4560' }}>ADMIN2024</strong> as the room code
          </p>
        </div>

        {/* Info cards */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '.75rem', marginTop: '1.5rem' }}>
          {[
            { icon: '🖼️', label: 'Round 1', desc: '15 Image Qs' },
            { icon: '🧠', label: 'Round 2', desc: '10 Tech MCQ' },
            { icon: '🏆', label: 'Final',   desc: '10 Adv MCQ'  },
          ].map((c, i) => (
            <div key={i} className="card card-sm text-center fade-up-d1"
              style={{ padding: '.75rem', background: 'rgba(15,23,42,.5)' }}>
              <div style={{ fontSize: '1.4rem', marginBottom: '4px' }}>{c.icon}</div>
              <div className="orb" style={{ fontSize: '10px', color: '#00c8ff', letterSpacing: '1px' }}>{c.label}</div>
              <div className="dim" style={{ fontSize: '10px', marginTop: '2px' }}>{c.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

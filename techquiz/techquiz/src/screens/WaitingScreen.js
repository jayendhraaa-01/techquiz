import React from 'react';
import { BOTS, ROOM_CODE } from '../data';

export default function WaitingScreen({ player, onStart }) {
  return (
    <div className="tq-app center full p4">
      <div className="scanline" />
      <div className="tq-content max-md w-full text-center fade-up" style={{ width: '100%' }}>
        <div className="card col gap6" style={{ padding: '3rem 2rem', alignItems: 'center' }}>

          <div style={{ fontSize: '3.5rem', animation: 'pulse 2s infinite' }}>⏳</div>

          <div>
            <h2 className="orb cyan" style={{ fontSize: '1.2rem', letterSpacing: '3px', marginBottom: '8px' }}>
              WAITING ROOM
            </h2>
            <p style={{ color: 'rgba(226,232,240,.5)', fontSize: '13px' }}>
              Welcome, <span className="cyan" style={{ fontWeight: 700 }}>{player}</span>
            </p>
          </div>

          {/* Room code display */}
          <div style={{
            background: 'rgba(0,200,255,.05)',
            border: '1px solid rgba(0,200,255,.15)',
            borderRadius: 8, padding: '12px 28px',
          }}>
            <div className="label-xs" style={{ textAlign: 'center' }}>ROOM CODE</div>
            <div className="orb cyan" style={{ fontSize: '1.5rem', letterSpacing: '5px' }}>{ROOM_CODE}</div>
          </div>

          {/* Participant list */}
          <div className="col gap2 w-full">
            {[...BOTS.map(b => b.name), player + ' ✦'].map((name, i) => (
              <div key={i} className="lb-row" style={{ padding: '8px 14px' }}>
                <div style={{ width: 8, height: 8, borderRadius: '50%', background: '#00ff9f', boxShadow: '0 0 8px #00ff9f', flexShrink: 0 }} />
                <span style={{ fontSize: '13px', color: name.includes('✦') ? '#00c8ff' : '#e2e8f0' }}>
                  {name}
                </span>
                <span className="dim" style={{ marginLeft: 'auto', fontSize: '11px' }}>online</span>
              </div>
            ))}
          </div>

          <div className="dim" style={{ fontSize: '12px', animation: 'pulse 2s infinite' }}>
            Waiting for admin to start Round 1…
          </div>

          {/* Demo shortcut */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '.5rem', width: '100%' }}>
            <div className="dim text-center" style={{ fontSize: '10px', letterSpacing: '1px' }}>— DEMO SHORTCUT —</div>
            <button className="btn btn-g w-full" onClick={onStart}>▶ Start Round 1 Now</button>
          </div>
        </div>
      </div>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { STYLES } from './styles';
import { ROUND1, ROUND2, ROUND3 } from './data';

import LoginScreen      from './screens/LoginScreen';
import WaitingScreen    from './screens/WaitingScreen';
import AdminScreen      from './screens/AdminScreen';
import QuizScreen       from './screens/QuizScreen';
import LeaderboardScreen from './screens/LeaderboardScreen';
import RoundIntroScreen from './screens/RoundIntroScreen';
import EliminatedScreen from './screens/EliminatedScreen';
import FinalScreen      from './screens/FinalScreen';

// Inject CSS once
function injectStyles() {
  if (document.getElementById('tq-global-style')) return;
  const el = document.createElement('style');
  el.id = 'tq-global-style';
  el.textContent = STYLES;
  document.head.appendChild(el);
}

const QUESTIONS = { 1: ROUND1, 2: ROUND2, 3: ROUND3 };

export default function App() {
  useEffect(() => { injectStyles(); }, []);

  const [screen,     setScreen]     = useState('login');   // login | waiting | admin | quiz | leaderboard | round-intro | eliminated | final
  const [player,     setPlayer]     = useState('');
  const [round,      setRound]      = useState(1);
  const [totalScore, setTotalScore] = useState(0);
  const [lastLb,     setLastLb]     = useState([]);        // leaderboard from previous round

  const reset = () => {
    setScreen('login'); setPlayer('');
    setRound(1); setTotalScore(0); setLastLb([]);
  };

  // ── Login ──────────────────────────────────────────────
  if (screen === 'login') return (
    <LoginScreen
      onLogin={name => { setPlayer(name); setScreen('waiting'); }}
      onAdmin={() => setScreen('admin')}
    />
  );

  // ── Waiting room ───────────────────────────────────────
  if (screen === 'waiting') return (
    <WaitingScreen
      player={player}
      onStart={() => { setRound(1); setScreen('quiz'); }}
    />
  );

  // ── Admin dashboard ────────────────────────────────────
  if (screen === 'admin') return (
    <AdminScreen
      onStartRound={r => { setRound(r); setScreen('quiz'); }}
    />
  );

  // ── Quiz ───────────────────────────────────────────────
  if (screen === 'quiz') return (
    <QuizScreen
      round={round}
      questions={QUESTIONS[round]}
      onFinish={score => {
        setTotalScore(t => t + score);
        setScreen('leaderboard');
      }}
    />
  );

  // ── Leaderboard ────────────────────────────────────────
  if (screen === 'leaderboard') return (
    <LeaderboardScreen
      round={round}
      player={player || 'You'}
      playerScore={totalScore}
      qCount={QUESTIONS[round].length}
      onAdvance={(lb, advanced, advSel) => {
        setLastLb(lb);
        if (round >= 3) { setScreen('final'); return; }
        if (!advanced)  { setScreen('eliminated'); return; }
        setRound(r => r + 1);
        setScreen('round-intro');
      }}
    />
  );

  // ── Round intro ────────────────────────────────────────
  if (screen === 'round-intro') return (
    <RoundIntroScreen
      round={round}
      onBegin={() => setScreen('quiz')}
    />
  );

  // ── Eliminated ─────────────────────────────────────────
  if (screen === 'eliminated') return (
    <EliminatedScreen
      player={player || 'You'}
      totalScore={totalScore}
      nextRound={round + 1}
      onRestart={reset}
    />
  );

  // ── Final results ──────────────────────────────────────
  if (screen === 'final') return (
    <FinalScreen lb={lastLb} onRestart={reset} />
  );

  return null;
}

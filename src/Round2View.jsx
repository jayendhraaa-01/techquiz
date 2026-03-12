import React from 'react';

const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap');

  :root {
    --bg: #07080d;
    --surface: #0d0f1a;
    --card: #111420;
    --border: #1c2030;
    --border-bright: #272d45;
    --accent: #7c6bff;
    --accent2: #ff6b6b;
    --accent3: #ffd166;
    --green: #4fffb0;
    --blue: #4f8fff;
    --text: #eef0ff;
    --muted: #5a6080;
    --font-head: 'Syne', sans-serif;
    --font-mono: 'JetBrains Mono', monospace;
  }

  .r2-root {
    min-height: 100vh;
    background: var(--bg);
    display: flex; flex-direction: column;
    font-family: var(--font-head);
    position: relative; overflow-x: hidden;
    color: var(--text);
  }

  .r2-root::before {
    content: '';
    position: absolute; inset: 0;
    background-image:
      linear-gradient(rgba(124,107,255,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(124,107,255,0.03) 1px, transparent 1px);
    background-size: 44px 44px;
    pointer-events: none; z-index: 0;
  }

  .orb { position: absolute; border-radius: 50%; filter: blur(110px); pointer-events: none; z-index: 0; }
  .orb-1 { width: 450px; height: 450px; background: rgba(124,107,255,0.12); top: -150px; right: -100px; }
  .orb-2 { width: 350px; height: 350px; background: rgba(255,107,107,0.08); bottom: -100px; left: -80px; }

  .r2-main {
    flex: 1; display: flex; flex-direction: column; align-items: center;
    justify-content: flex-start; padding: 28px 16px 40px;
    position: relative; z-index: 1;
  }

  .quiz-wrap { max-width: 900px; width: 100%; display: flex; flex-direction: column; gap: 18px; }

  .status-bar { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 12px; }
  .q-info { font-family: var(--font-mono); font-size: 12px; color: var(--muted); }
  .q-info b { color: var(--text); font-size: 20px; }

  .timer-center { text-align: center; }
  .timer-ring { position: relative; width: 64px; height: 64px; margin: 0 auto; }
  .timer-ring svg { transform: rotate(-90deg); }
  .timer-ring-txt {
    position: absolute; inset: 0;
    display: flex; align-items: center; justify-content: center;
    font-family: var(--font-mono); font-size: 18px; font-weight: 700;
  }

  .progress-row { display: flex; align-items: center; gap: 4px; }
  .prog-seg { flex: 1; height: 4px; border-radius: 3px; background: var(--border); transition: background 0.3s; }
  .prog-seg.done { background: var(--accent); }
  .prog-seg.current { background: rgba(124,107,255,0.4); }

  .q-card {
    background: var(--card); border: 1px solid var(--border-bright);
    border-radius: 20px; overflow: hidden;
  }
  .q-card-accent {
    height: 3px;
    background: linear-gradient(90deg, var(--accent), var(--accent2));
  }
  .q-card-body { padding: 26px 28px 24px; }

  .q-meta { display: flex; align-items: center; gap: 10px; margin-bottom: 12px; flex-wrap: wrap; }
  .q-num { font-family: var(--font-mono); font-size: 10px; color: var(--accent2); letter-spacing: 3px; text-transform: uppercase; }
  .q-topic-badge {
    background: rgba(124,107,255,0.1); border: 1px solid rgba(124,107,255,0.2);
    color: var(--accent); font-family: var(--font-mono); font-size: 9px;
    letter-spacing: 2px; padding: 3px 10px; border-radius: 20px; text-transform: uppercase;
  }

  .q-text {
    font-size: 16px; font-weight: 600; line-height: 1.55; color: var(--text);
    margin-bottom: 18px;
  }

  .code-wrap {
    background: #080a12; border: 1px solid var(--border-bright);
    border-radius: 12px; overflow: hidden; margin-bottom: 22px;
  }
  .code-bar {
    padding: 9px 14px; background: var(--surface);
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; gap: 6px;
  }
  .dot-r { width: 10px; height: 10px; border-radius: 50%; background: #ff5f57; }
  .dot-y { width: 10px; height: 10px; border-radius: 50%; background: #febc2e; }
  .dot-g { width: 10px; height: 10px; border-radius: 50%; background: #28c840; }
  .code-bar span { font-family: var(--font-mono); font-size: 10px; color: var(--muted); margin-left: 6px; }
  .code-body {
    padding: 18px 20px; overflow-x: auto;
    font-family: var(--font-mono); font-size: 13px; line-height: 1.8;
    color: #c8d0f0; white-space: pre; tab-size: 4;
  }

  .tok-kw  { color: #c792ea; font-weight: 700; }
  .tok-fn  { color: #82aaff; }
  .tok-str { color: #c3e88d; }
  .tok-num { color: #f78c6c; }
  .tok-cmt { color: #546e7a; font-style: italic; }
  .tok-op  { color: #89ddff; }
  .tok-cls { color: #ffcb6b; }
  .tok-hdr { color: #80cbc4; }
  .tok-tbl { color: #b0bec5; }

  .options-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 10px; }
  .opt-btn {
    background: var(--surface); border: 1.5px solid var(--border);
    border-radius: 12px; padding: 14px 16px;
    display: flex; align-items: flex-start; gap: 12px;
    color: var(--text); font-family: var(--font-head);
    font-size: 14px; font-weight: 600; cursor: pointer;
    text-align: left; transition: all 0.15s ease;
    position: relative; overflow: hidden; line-height: 1.45;
  }

  .opt-btn:not(:disabled):hover, .opt-btn.opt-locked.is-selected {
    border-color: var(--accent); transform: translateY(-1px); box-shadow: 0 4px 18px rgba(124,107,255,0.15);
  }
  .opt-btn.opt-locked { opacity: 0.5; cursor: not-allowed; }
  
  .opt-btn.opt-selected {
      border-color: var(--accent);
      background: rgba(124, 107, 255, 0.15);
      opacity: 1;
  }

  .opt-letter {
    width: 28px; height: 28px; border-radius: 7px;
    background: var(--border); color: var(--muted);
    display: flex; align-items: center; justify-content: center;
    font-family: var(--font-mono); font-size: 11px; font-weight: 700;
    flex-shrink: 0; transition: all 0.15s; margin-top: 1px;
  }
  .opt-btn.opt-selected .opt-letter { background: var(--accent); color: #fff; }
  .opt-btn:not(:disabled):hover .opt-letter { background: var(--accent); color: #fff; }
  
  .opt-label-text { flex: 1; white-space: pre-line; margin-top: 4px;}

  .btn-next {
    width: 100%; margin-top: 24px; padding: 15px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    border: none; border-radius: 12px;
    color: #fff; font-family: var(--font-head);
    font-size: 14px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase;
    cursor: pointer; transition: all 0.2s;
    box-shadow: 0 4px 20px rgba(124,107,255,0.25);
  }
  .btn-next:hover { transform: translateY(-1px); opacity: 0.92; }

  @media (max-width: 600px) {
    .options-grid { grid-template-columns: 1fr; }
    .q-card-body { padding: 18px; }
  }
`;

function highlight(code, lang) {
  if (!code) return "";
  if (lang === "theory") {
    // table/match style — just style headers and dashes
    return code
      .split("\n")
      .map((line) => {
        if (line.startsWith("List") || line.startsWith("─"))
          return `<span class="tok-hdr">${line}</span>`;
        if (line.includes("→") || line.match(/[A-D]\./))
          return `<span class="tok-tbl">${line}</span>`;
        return line;
      })
      .join("\n");
  }

  let result = code;

  if (lang === "python") {
    const kwRe = /\b(def|return|if|else|elif|for|while|in|not|and|or|True|False|None|try|except|raise|import|from|class|pass|break|continue|range|print|lambda)\b/g;
    result = result
      .replace(/(&lt;|<)!--([\s\S]*?)--(&gt;|>)/g, '<span class="tok-cmt">$&</span>')
      .replace(/#.*/g, (m) => `<span class="tok-cmt">${m}</span>`)
      .replace(/("""[\s\S]*?"""|'''[\s\S]*?'''|"[^"]*"|'[^']*')/g, (m) => `<span class="tok-str">${m}</span>`)
      .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>')
      .replace(kwRe, '<span class="tok-kw">$1</span>')
      .replace(/\b([a-z_]\w*)\s*(?=\()/g, (m, fn) => {
        if (/def|return|if|else|for|while|in|not|and|or|try|except|raise|import|from|class|pass|break|continue|range|print|True|False|None/.test(fn)) return m;
        return `<span class="tok-fn">${fn}</span>(`;
      });
  } else if (lang === "c") {
    const kwRe = /\b(int|void|return|if|else|while|for|printf|scanf|char|long|unsigned|signed|short|auto|static|register|extern|const|struct|typedef|include|define|NULL)\b/g;
    result = result
      .replace(/\/\/[^\n]*/g, (m) => `<span class="tok-cmt">${m}</span>`)
      .replace(/\/\*[\s\S]*?\*\//g, (m) => `<span class="tok-cmt">${m}</span>`)
      .replace(/"[^"]*"/g, (m) => `<span class="tok-str">${m}</span>`)
      .replace(/\b(\d+(?:\.\d+)?)\b/g, '<span class="tok-num">$1</span>')
      .replace(kwRe, '<span class="tok-kw">$1</span>')
      .replace(/\b([a-z_]\w*)\s*(?=\()/g, (m, fn) => {
        if (/int|void|return|if|else|while|for|printf|scanf/.test(fn)) return m;
        return `<span class="tok-fn">${fn}</span>(`;
      });
  }

  return result;
}

const LETTERS = ["A", "B", "C", "D", "E"];

export default function Round2View({ q, qIdx, totalQs, timeLeft, options, selected, locked, onAnswer, onFinish }) {
    const radius = 26;
    const circumference = 2 * Math.PI * radius;
    const dashOffset = circumference * (1 - timeLeft / 30);
    const timerColor = timeLeft > 15 ? "#7c6bff" : timeLeft > 7 ? "#ffd166" : "#ff6b6b";
  
    const langLabel = { python: "Python", c: "C Language", theory: "Theory" };

    return (
        <div className="r2-root" style={{minHeight: "100%", width: "100%"}}>
            <style>{styles}</style>
            <div className="orb orb-1" />
            <div className="orb orb-2" />

            <main className="r2-main">
                <div className="quiz-wrap">
                    {/* status bar */}
                    <div className="status-bar" style={{ display: 'flex', justifyContent: 'space-between' }}>
                        <div className="q-info">Question <b>{qIdx + 1}</b> / {totalQs}</div>
                        <div className="timer-center">
                            <div className="timer-ring">
                            <svg width="64" height="64" viewBox="0 0 64 64">
                                <circle cx="32" cy="32" r={radius} fill="none" stroke="#1c2030" strokeWidth="4"/>
                                <circle cx="32" cy="32" r={radius} fill="none"
                                stroke={timerColor} strokeWidth="4"
                                strokeDasharray={circumference}
                                strokeDashoffset={dashOffset}
                                strokeLinecap="round"
                                style={{ transition: "stroke-dashoffset 1s linear, stroke 0.5s" }}
                                />
                            </svg>
                            <div className="timer-ring-txt" style={{ color: timerColor }}>{timeLeft}</div>
                            </div>
                        </div>
                    </div>

                    {/* progress */}
                    <div className="progress-row">
                        {Array.from({length: totalQs}).map((_, i) => (
                            <div key={i} className={`prog-seg ${i < qIdx ? "done" : i === qIdx ? "current" : ""}`}/>
                        ))}
                    </div>

                    {/* question card */}
                    <div className="q-card">
                        <div className="q-card-accent"/>
                        <div className="q-card-body">
                            <div className="q-meta">
                                <span className="q-num">Q{String(qIdx + 1).padStart(2,"0")}</span>
                                <span className="q-topic-badge">{q.topic || "CODE CONCEPTS"}</span>
                            </div>

                            <div className="q-text">{q.q || q.question}</div>

                            {q.imageUrl && (
                                <div className="q-image" style={{ marginBottom: 18, display: 'flex', justifyContent: 'center' }}>
                                    <img
                                        src={q.imageUrl}
                                        alt="Question image"
                                        style={{ maxWidth: '100%', borderRadius: 16, border: '1px solid rgba(124, 107, 255, 0.25)' }}
                                    />
                                </div>
                            )}

                            {/* code block */}
                            {(q.code || (q.options && String(q.options[0]).includes('['))) && q.lang && (
                                <div className="code-wrap">
                                    <div className="code-bar">
                                        <span className="dot-r"/><span className="dot-y"/><span className="dot-g"/>
                                        <span>{langLabel[q.lang] || q.lang}</span>
                                    </div>
                                    <div
                                        className="code-body"
                                        dangerouslySetInnerHTML={{ __html: highlight(q.code, q.lang) }}
                                    />
                                </div>
                            )}

                            {/* options */}
                            <div className="options-grid">
                                {options.map((opt, si) => (
                                    <button
                                        key={si}
                                        className={`opt-btn ${locked ? "opt-locked" : ""} ${selected === si ? "opt-selected" : ""}`}
                                        disabled={locked}
                                        onClick={() => onAnswer(si)}
                                    >
                                        <span className="opt-letter">{LETTERS[si]}</span>
                                        <span className="opt-label-text">{opt}</span>
                                    </button>
                                ))}
                            </div>

                            {locked && qIdx + 1 >= totalQs && (
                                <button className="btn-next" onClick={onFinish}>
                                    SUBMIT TEST →
                                </button>
                            )}
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}

import { useState, useEffect, useRef } from "react";
import Q1img from "./Images/Q1.png";
import Q2img from "./Images/Q2.png";
import Q3img from "./Images/Q3.png";
import Q6img from "./Images/Q6.png";

const QUESTIONS = [
  {
    id: 1, topic: "C++ / Python", subtopic: "Image-Based Output", hasImage: true, imageUrl: Q1img,
    question: "What is the output of the following code?",
    options: ["Option A", "Option B", "Option C", "Option D"], correctIndex: 2, language: "cpp"
  },
  {
    id: 2, topic: "Python", subtopic: "Image-Based Output", hasImage: true, imageUrl: Q2img,
    question: "What is the output of the following code?",
    options: ["Option A", "Option B", "Option C", "Option D"], correctIndex: 0, language: "python"
  },
  {
    id: 3, topic: "Python", subtopic: "Exception Handling", hasImage: true, imageUrl: Q3img,
    question: "What is the output of the following Python Code?",
    options: ["Cannot divide by 0 GFG", "Cannot divide by 0", "Cannot divide by 0 Inside except block GFG", "Cannot divide by 0 Inside except block"],
    correctIndex: 0, language: "python"
  },
  {
    id: 4, topic: "Python", subtopic: "Generators", hasImage: false,
    question: "Which of the following describes a Python generator?",
    code: null,
    options: ["Function that returns multiple values", "Function that yields values lazily using yield", "Function that runs infinitely", "Function without return statement"],
    correctIndex: 1, language: "python"
  },
  {
    id: 5, topic: "Algorithm", subtopic: "Recursion vs Iteration", hasImage: false,
    question: "In general, in a recursive and non-recursive implementation of a problem:",
    code: null,
    options: [
      "Both time and space complexities are better in recursive than non-recursive.",
      "Both time and space complexities are better in non-recursive than recursive.",
      "Time complexity is better in recursive but space complexity is better in non-recursive.",
      "Space complexity is better in recursive but time complexity is better in non-recursive."
    ],
    correctIndex: 1, language: "theory"
  },
  {
    id: 6, topic: "C / C++", subtopic: "Predict the Output", hasImage: true, imageUrl: Q6img,
    question: "Predict the Output:",
    options: ["-9", "5", "15", "19"],
    correctIndex: 2, language: "c"
  },
  {
    id: 7, topic: "Python", subtopic: "OOP – staticmethod", hasImage: false,
    question: "What is the purpose of the 'staticmethod' decorator in Python?",
    code: null,
    options: ["To identify a static method in a class and variables.", "To define a static method in a class", "To access global variables", "To create a static variable"],
    correctIndex: 1, language: "python"
  },
  {
    id: 8, topic: "C++", subtopic: "Memory Management", hasImage: false,
    question: "What happens when 'new' fails to allocate memory in C++?",
    code: null,
    options: ["Program continues execution", "It returns a null pointer", "It throws a bad_alloc exception", "Program terminates immediately"],
    correctIndex: 2, language: "cpp"
  },
  {
    id: 9, topic: "C++", subtopic: "Smart Pointers", hasImage: false,
    question: "What is the advantage of smart pointers over raw pointers in C++ for memory management?",
    code: null,
    options: ["Smart pointers are faster than raw pointers", "Smart pointers can store more types of data", "Smart pointers use less memory", "Smart pointers provide automatic memory management"],
    correctIndex: 3, language: "cpp"
  },
  {
    id: 10, topic: "Data Structures", subtopic: "Stack Permutations", hasImage: false,
    question: "Stack A has entries a, b, c (a on top). Stack B is empty. Popped from A can be printed or pushed to B. Popped from B can only be printed. Which permutation is NOT possible?",
    code: null,
    options: ["b a c", "b c a", "c a b", "a b c"],
    correctIndex: 2, language: "theory"
  },
];

const LANG_COLORS = {
  python: { bg: "#1e3a5f", accent: "#4fc3f7", label: "Python" },
  cpp: { bg: "#1a3a2a", accent: "#66bb6a", label: "C++" },
  c: { bg: "#3a1a2a", accent: "#f06292", label: "C" },
  theory: { bg: "#2a1a3a", accent: "#ce93d8", label: "Theory" },
};

function shuffleOptions(q) {
  const opts = q.options.map((o, i) => ({ label: o, origIdx: i }));
  for (let i = opts.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [opts[i], opts[j]] = [opts[j], opts[i]];
  }
  return opts;
}

export default function Round3View({ player, onFinish }) {
  const total = QUESTIONS.length;
  const [current, setCurrent] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [answered, setAnswered] = useState(false);
  const [selected, setSelected] = useState(null);
  const [shuffled, setShuffled] = useState(() => shuffleOptions(QUESTIONS[0]));
  const [score, setScore] = useState(0);
  const timerRef = useRef(null);
  const scoreRef = useRef(0);

  const q = QUESTIONS[current];
  const lang = LANG_COLORS[q?.language] || LANG_COLORS.theory;

  useEffect(() => {
    setShuffled(shuffleOptions(QUESTIONS[current]));
    setTimeLeft(30);
    setAnswered(false);
    setSelected(null);
  }, [current]);

  useEffect(() => {
    if (answered) return;
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          clearInterval(timerRef.current);
          setAnswered(true);
          if (current === total - 1) setTimeout(() => onFinish(scoreRef.current), 600);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [answered, current]);

  function handleSelect(opt) {
    if (answered) return;
    clearInterval(timerRef.current);
    setSelected(opt.origIdx);
    setAnswered(true);
    if (opt.origIdx === QUESTIONS[current].correctIndex) {
      scoreRef.current += 5;
      setScore(scoreRef.current);
    }
    if (current === total - 1) setTimeout(() => onFinish(scoreRef.current), 600);
  }

  function handleNext() {
    if (current < total - 1) setCurrent(c => c + 1);
    else onFinish(scoreRef.current);
  }

  const timerPct = timeLeft / 30;
  const circumference = 2 * Math.PI * 28;
  const timerColor = timeLeft > 15 ? "#4fc3f7" : timeLeft > 8 ? "#ffd54f" : "#ef5350";

  return (
    <div style={{ minHeight: "100vh", background: "linear-gradient(135deg,#0a0a0f,#0d1117,#0a0f1a)", fontFamily: "'Segoe UI',sans-serif", padding: "20px" }}>
      <div style={{ maxWidth: 720, margin: "0 auto" }}>

        {/* Header */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ fontSize: 20 }}>🔗</span>
            <span style={{ color: "#ce93d8", fontWeight: 800, fontSize: 16 }}>TECH QUIZ</span>
            <span style={{ background: "#1a237e", color: "#7c4dff", padding: "2px 8px", borderRadius: 6, fontSize: 11, fontWeight: 700 }}>FINAL ROUND</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            {player && <span style={{ color: "#9e9e9e", fontSize: 12 }}>👤 {player}</span>}
            <span style={{ color: "#ffd54f", fontWeight: 700 }}>⭐ {score} pts</span>
          </div>
        </div>

        {/* Progress pills */}
        <div style={{ display: "flex", gap: 4, marginBottom: 24 }}>
          {QUESTIONS.map((_, i) => (
            <div key={i} style={{ flex: 1, height: 6, borderRadius: 3, background: i < current ? "#7c4dff" : i === current ? "#e040fb" : "#1e1e2e" }} />
          ))}
        </div>

        {/* Question card */}
        <div style={{ background: "#0d1117", border: `1px solid ${lang.accent}33`, borderRadius: 20, padding: 28, marginBottom: 16 }}>

          {/* Top row: timer + meta */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20 }}>
            <div style={{ display: "flex", gap: 8 }}>
              <span style={{ background: lang.bg, color: lang.accent, padding: "4px 12px", borderRadius: 6, fontSize: 12, fontWeight: 700, border: `1px solid ${lang.accent}44` }}>{lang.label}</span>
              <span style={{ background: "#161b22", color: "#9e9e9e", padding: "4px 12px", borderRadius: 6, fontSize: 12 }}>{q.subtopic}</span>
            </div>
            <div style={{ position: "relative", width: 60, height: 60 }}>
              <svg width="60" height="60" style={{ transform: "rotate(-90deg)" }}>
                <circle cx="30" cy="30" r="28" fill="none" stroke="#1e1e2e" strokeWidth="4" />
                <circle cx="30" cy="30" r="28" fill="none" stroke={timerColor} strokeWidth="4"
                  strokeDasharray={circumference} strokeDashoffset={circumference * (1 - timerPct)}
                  style={{ transition: "stroke-dashoffset 1s linear, stroke 0.3s" }} />
              </svg>
              <span style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", color: timerColor, fontWeight: 700, fontSize: 16 }}>{timeLeft}</span>
            </div>
          </div>

          <div style={{ color: "#9e9e9e", fontSize: 12, marginBottom: 8 }}>Q{current + 1} / {total}</div>
          <div style={{ color: "#e0e0e0", fontSize: 17, fontWeight: 600, marginBottom: 20, lineHeight: 1.5 }}>{q.question}</div>

          {/* Image if present */}
          {q.hasImage && q.imageUrl && (
            <div style={{ background: "#161b22", borderRadius: 12, padding: 12, marginBottom: 20, textAlign: "center" }}>
              <img src={q.imageUrl} alt={`Question ${q.id}`} style={{ maxWidth: "100%", maxHeight: 320, borderRadius: 8, objectFit: "contain" }} />
            </div>
          )}

          {/* Code block if present (no image questions only) */}
          {!q.hasImage && q.code && (
            <div style={{ background: "#0a0f1a", border: "1px solid #1e2d3d", borderRadius: 10, padding: "14px 18px", marginBottom: 20, fontFamily: "monospace", fontSize: 13, color: "#4fc3f7", whiteSpace: "pre-wrap", lineHeight: 1.7 }}>
              {q.code}
            </div>
          )}

          {/* Options */}
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {shuffled.map((opt, i) => {
              const isSelected = selected === opt.origIdx;
              return (
                <button key={i} onClick={() => handleSelect(opt)} disabled={answered}
                  style={{
                    display: "flex", alignItems: "center", gap: 14,
                    background: isSelected ? "#1a237e" : "#161b22",
                    border: `1px solid ${isSelected ? "#7c4dff" : "#1e1e2e"}`,
                    borderRadius: 12, padding: "14px 18px", cursor: answered ? "default" : "pointer",
                    opacity: answered && !isSelected ? 0.55 : 1,
                    transition: "all 0.2s", textAlign: "left", color: "#e0e0e0", fontSize: 15
                  }}>
                  <span style={{ background: "#1e1e2e", color: "#7c4dff", borderRadius: 6, width: 28, height: 28, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: 13, flexShrink: 0 }}>
                    {String.fromCharCode(65 + i)}
                  </span>
                  {opt.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Next button */}
        {answered && current < total - 1 && (
          <button onClick={handleNext}
            style={{ width: "100%", background: "linear-gradient(135deg,#7c4dff,#e040fb)", border: "none", borderRadius: 12, padding: "16px", color: "#fff", fontSize: 16, fontWeight: 700, cursor: "pointer", boxShadow: "0 0 20px #7c4dff33" }}>
            NEXT QUESTION ›
          </button>
        )}
      </div>
    </div>
  );
}

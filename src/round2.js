import { useState, useEffect, useRef } from "react";

// ─── QUESTIONS ────────────────────────────────────────────────────────────────
const QUESTIONS = [
    {
        id: 1,
        lang: "python",
        topic: "Python · Mutable Default Arguments",
        question: "What will be the output of the following Python code?",
        code: `def func(i, values=[]):
    values.append(i)
    print(values)

func(1)
func(2)
func(3)`,
        options: [
            "[1]  [2]  [3]",
            "[1]  [1,2]  [1,2,3]",
            "[1]  [2,3]  [3]",
            "ERROR",
        ],
        answer: 1,
    },
    {
        id: 2,
        lang: "python",
        topic: "Python · Mutable Default Arguments",
        question: "What is the output of the following program?",
        code: `def func(a, b=[]):
    b.append(a)
    return b

print(func(1))
print(func(2))`,
        options: ["[1]\n[2]", "[1]\n[1, 2]", "[1]\n[1]", "[1]\n[1, 2, 1]"],
        answer: 1,
    },
    {
        id: 3,
        lang: "python",
        topic: "Python · Exception Handling",
        question: "What will be the output of the following code?",
        code: `try:
    res = 10 / 0
except ZeroDivisionError:
    res = "Infinity"
print(res)`,
        options: ["10", '"Infinity"', "Error", "ZeroDivisionError"],
        answer: 1,
    },
    {
        id: 4,
        lang: "python",
        topic: "Python · Exception Handling",
        question:
            "What will happen if an exception is raised but not caught in a Python program?",
        code: null,
        options: [
            "The program will terminate abruptly",
            "The program will continue to execute without any impact",
            "The program will print an error message and continue",
            "The program will prompt the user to handle the exception",
        ],
        answer: 0,
    },
    {
        id: 5,
        lang: "python",
        topic: "Python · Exception Syntax",
        question:
            "Which of the following is the correct syntax to catch an exception and store its details in a variable?",
        code: null,
        options: [
            "except Exception e:",
            "except Exception, e:",
            "catch Exception as e:",
            "except Exception as e:",
        ],
        answer: 3,
    },
    {
        id: 6,
        lang: "c",
        topic: "C · Function Pointers",
        question:
            "For the following declaration of a function in C, pick the best statement:",
        code: `int[] fun(void (*fptr)(int *));`,
        options: [
            "No compile error. fun takes a function pointer fptr and returns an array of int. fptr takes int* and returns void.",
            "No compile error. fun takes a function pointer fptr and returns an array of int.",
            "It will result in a compile error.",
            "No compile error. fun takes fptr and returns an array of int whose size depends on the body of fun.",
        ],
        answer: 2,
    },
    {
        id: 7,
        lang: "c",
        topic: "C · Storage Class Specifiers",
        question:
            "In Language C, which of the following is correct for a function definition along with storage-class specifier?",
        code: `A. int fun(auto int arg)
B. int fun(static int arg)
C. int fun(register int arg)
D. int fun(extern int arg)
E. All of the above are correct.`,
        options: [
            "int fun(auto int arg)",
            "int fun(static int arg)",
            "int fun(register int arg)",
            "int fun(extern int arg)",
        ],
        answer: 2,
    },
    {
        id: 8,
        lang: "c",
        topic: "C · Implicit int",
        question:
            "In a C program snippet, the following are used for definition of integer variables. Pick the best statement:",
        code: `signed s;
unsigned u;
long l;
long long ll;`,
        options: [
            "All definitions are incorrect because basic data type int is missing.",
            "All definitions are correct because int is implicitly assumed in all of these.",
            'Only "long l;" and "long long ll;" are valid definitions.',
            'Only "unsigned u;" is a valid definition.',
        ],
        answer: 1,
    },
    {
        id: 9,
        lang: "c",
        topic: "C · Ternary Operator",
        question:
            "Suppose a, b, c and d are int variables. For ternary operator in C ( ? : ), pick the best statement.",
        code: null,
        options: [
            "a>b ? : ; is valid — 2nd and 3rd operands can be empty.",
            "a>b ? c=10 : d=10; is valid. Based on a and b, either c or d gets 10.",
            "a>b ? (c=10,d=20) : (c=20,d=10); is valid. Based on a and b, either block executes.",
            "a<=b ? (c=10,d=20) : (c=20,d=10); is valid. Based on a and b, either block executes.",
        ],
        answer: 2,
    },
    {
        id: 10,
        lang: "python",
        topic: "Python · Sorting Algorithms",
        question: "Consider the below program. What sorting operation is performed?",
        code: `def fun(arr, n):
    if n == 1:
        return
    count = 0
    for i in range(n - 1):
        if arr[i] > arr[i + 1]:
            arr[i], arr[i + 1] = arr[i + 1], arr[i]
            count += 1
    fun(arr, n - 1)`,
        options: [
            "Insertion Sort Recursively",
            "Bubble Sort Recursively",
            "Selection Sort Recursively",
            "Merge Sort",
        ],
        answer: 1,
    },
    {
        id: 11,
        lang: "theory",
        topic: "DSA · Concept Matching",
        question: "Match the pairs in the following question:",
        code: `List 1                    List 2
─────────────────────────────────────────
A. Recursion          1. Sorted Array
B. Binary Search      2. Recursion
C. Sorting            3. Base Case
D. Dynamic Programming 4. O(N log N)`,
        options: [
            "A→2, B→1, C→4, D→3",
            "A→3, B→4, C→1, D→2",
            "A→3, B→1, C→4, D→2",
            "A→2, B→4, C→1, D→3",
        ],
        answer: 2,
    },
    {
        id: 12,
        lang: "python",
        topic: "Python · Recursion & Output",
        question: "What is the output of the following program?",
        code: `def print_pairs(n, j):
    if j >= n:
        return
    if n - j > 0 and n - j >= j:
        print(j, n - j)
    print_pairs(n, j + 1)

n = 8
print_pairs(n, 1)`,
        options: [
            "1 7\n2 6\n3 5\n4 4",
            "1 7\n2 6\n3 5\n4 4\n5 3\n6 2\n7 1",
            "1 7\n2 6\n3 5",
            "7 1\n6 2\n5 3\n4 4",
        ],
        answer: 0,
    },
    {
        id: 13,
        lang: "python",
        topic: "Python · Recursion Termination",
        question:
            "The function f is defined as follows. Which statements are true about when f terminates?",
        code: `def f(n):
    if n % 2 == 0:
        return f(n // 2)
    else:
        return f(3 * n - 1)`,
        options: [
            "(i) and (iii) — terminates for finitely many n>1; does not terminate for finitely many n>1",
            "(ii) and (iv) — terminates for infinitely many n>1; does not terminate for infinitely many n>1",
            "(i) and (iv) — terminates for finitely many n>1; does not terminate for infinitely many n>1",
            "(ii) and (iii) — terminates for infinitely many n>1; does not terminate for finitely many n>1",
        ],
        answer: 1,
    },
    {
        id: 14,
        lang: "theory",
        topic: "DSA · Recurrence Relations",
        question: "The solution of the recurrence relation T(m) = T(3m/4) + 1 is:",
        code: null,
        options: ["θ(lg m)", "θ(m)", "θ(m lg m)", "θ(lg lg m)"],
        answer: 0,
    },
    {
        id: 15,
        lang: "c",
        topic: "C · Bit Manipulation & Recursion",
        question:
            "Which of the following implementations will produce the same output for f(173) as the original code?",
        code: `// Original
void f(int n) {
    if (n > 1) {
        f(n / 2);
    }
    printf("%d", n % 2);
}

// P1
void f(int n) {
    if (n / 2) {
        f(n / 2);
    }
    printf("%d", n % 2);
}

// P2
void f(int n) {
    if (n < 1) {
        printf("%d", n);
    } else {
        printf("%d", n % 2);
        f(n / 2);
    }
}`,
        options: [
            "Both P1 and P2",
            "P2 only",
            "P1 only",
            "Neither P1 nor P2",
        ],
        answer: 2,
    },
];

const TIME_LIMIT = 30;
const POINTS = 5;
const LETTERS = ["A", "B", "C", "D", "E"];

function shuffle(arr) {
    const indexed = arr.map((opt, i) => ({ opt, i }));
    for (let j = indexed.length - 1; j > 0; j--) {
        const k = Math.floor(Math.random() * (j + 1));
        [indexed[j], indexed[k]] = [indexed[k], indexed[j]];
    }
    return indexed; // [{opt, i}] — i is the original index to check answer
}

// ─── STYLES ───────────────────────────────────────────────────────────────────
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap');

  * { box-sizing: border-box; margin: 0; padding: 0; }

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

  body { background: var(--bg); color: var(--text); font-family: var(--font-head); }

  .r2-root {
    min-height: 100vh;
    background: var(--bg);
    display: flex; flex-direction: column;
    font-family: var(--font-head);
    position: relative; overflow-x: hidden;
  }

  /* subtle grid */
  .r2-root::before {
    content: '';
    position: fixed; inset: 0;
    background-image:
      linear-gradient(rgba(124,107,255,0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(124,107,255,0.03) 1px, transparent 1px);
    background-size: 44px 44px;
    pointer-events: none; z-index: 0;
  }

  /* orbs */
  .orb { position: fixed; border-radius: 50%; filter: blur(110px); pointer-events: none; z-index: 0; }
  .orb-1 { width: 450px; height: 450px; background: rgba(124,107,255,0.12); top: -150px; right: -100px; }
  .orb-2 { width: 350px; height: 350px; background: rgba(255,107,107,0.08); bottom: -100px; left: -80px; }

  /* ── HEADER ── */
  .r2-header {
    position: sticky; top: 0; z-index: 20;
    background: rgba(7,8,13,0.9); backdrop-filter: blur(18px);
    border-bottom: 1px solid var(--border);
    padding: 13px 24px;
    display: flex; align-items: center; justify-content: space-between;
  }
  .r2-logo { display: flex; align-items: center; gap: 12px; }
  .r2-logo-icon {
    width: 38px; height: 38px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    border-radius: 10px;
    display: flex; align-items: center; justify-content: center;
    font-size: 20px; line-height: 1;
  }
  .r2-logo-text h1 { font-size: 16px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase; }
  .r2-logo-text span { font-family: var(--font-mono); font-size: 10px; color: var(--accent); letter-spacing: 3px; }
  .r2-header-score { font-family: var(--font-mono); font-size: 13px; color: var(--muted); }
  .r2-header-score b { color: var(--accent3); font-size: 16px; }

  /* ── MAIN ── */
  .r2-main {
    flex: 1; display: flex; flex-direction: column; align-items: center;
    justify-content: flex-start; padding: 28px 16px 40px;
    position: relative; z-index: 1;
  }

  /* ── START ── */
  .start-wrap {
    max-width: 580px; width: 100%;
    background: var(--card); border: 1px solid var(--border-bright);
    border-radius: 24px; overflow: hidden;
    box-shadow: 0 0 60px rgba(124,107,255,0.08);
  }
  .start-top {
    background: linear-gradient(135deg, #0d0f1a, #131628);
    padding: 44px 44px 32px; text-align: center;
    border-bottom: 1px solid var(--border);
    position: relative;
  }
  .start-top::before {
    content: '';
    position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, var(--accent), var(--accent2), var(--accent3));
  }
  .start-badge {
    display: inline-block;
    background: rgba(124,107,255,0.12); border: 1px solid rgba(124,107,255,0.3);
    color: var(--accent); font-family: var(--font-mono);
    font-size: 10px; letter-spacing: 3px; padding: 4px 14px;
    border-radius: 20px; margin-bottom: 16px; text-transform: uppercase;
  }
  .start-title {
    font-size: clamp(36px, 7vw, 60px); font-weight: 800; letter-spacing: 3px; line-height: 1;
    background: linear-gradient(135deg, #fff 20%, var(--accent) 80%);
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
    margin-bottom: 10px;
  }
  .start-sub { color: var(--muted); font-size: 14px; line-height: 1.7; max-width: 400px; margin: 0 auto; }

  /* code preview on start */
  .start-code-preview {
    margin: 24px 44px;
    background: #0a0b12;
    border: 1px solid var(--border-bright);
    border-radius: 12px; overflow: hidden;
  }
  .code-preview-bar {
    padding: 8px 14px;
    background: var(--surface); border-bottom: 1px solid var(--border);
    display: flex; align-items: center; gap: 6px;
  }
  .dot-r { width: 10px; height: 10px; border-radius: 50%; background: #ff5f57; }
  .dot-y { width: 10px; height: 10px; border-radius: 50%; background: #febc2e; }
  .dot-g { width: 10px; height: 10px; border-radius: 50%; background: #28c840; }
  .code-preview-bar span { font-family: var(--font-mono); font-size: 10px; color: var(--muted); margin-left: 6px; }
  .code-preview-body {
    padding: 16px 18px;
    font-family: var(--font-mono); font-size: 12px; line-height: 1.7;
    color: #a8b4d8; white-space: pre;
  }

  .start-rules {
    padding: 20px 44px;
    display: grid; grid-template-columns: 1fr 1fr; gap: 8px;
    border-top: 1px solid var(--border);
  }
  .rule-item { display: flex; align-items: center; gap: 8px; font-family: var(--font-mono); font-size: 11px; color: var(--muted); }
  .rule-emoji { font-size: 15px; line-height: 1; flex-shrink: 0; }
  .start-footer { padding: 0 44px 40px; }
  .btn-start {
    width: 100%; padding: 18px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    border: none; border-radius: 14px;
    color: #fff; font-family: var(--font-head);
    font-size: 16px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase;
    cursor: pointer; transition: all 0.2s;
    box-shadow: 0 8px 32px rgba(124,107,255,0.3);
  }
  .btn-start:hover { transform: translateY(-2px); box-shadow: 0 12px 40px rgba(124,107,255,0.4); }

  /* ── QUIZ ── */
  .quiz-wrap { max-width: 900px; width: 100%; display: flex; flex-direction: column; gap: 18px; }

  /* status bar */
  .status-bar { display: grid; grid-template-columns: 1fr auto 1fr; align-items: center; gap: 12px; }
  .q-info { font-family: var(--font-mono); font-size: 12px; color: var(--muted); }
  .q-info b { color: var(--text); font-size: 20px; }
  .score-info { text-align: right; font-family: var(--font-mono); font-size: 12px; color: var(--muted); }
  .score-info b { color: var(--accent3); font-size: 20px; }

  /* timer ring */
  .timer-center { text-align: center; }
  .timer-ring { position: relative; width: 64px; height: 64px; margin: 0 auto; }
  .timer-ring svg { transform: rotate(-90deg); }
  .timer-ring-txt {
    position: absolute; inset: 0;
    display: flex; align-items: center; justify-content: center;
    font-family: var(--font-mono); font-size: 18px; font-weight: 700;
  }

  /* progress segments */
  .progress-row { display: flex; align-items: center; gap: 4px; }
  .prog-seg { flex: 1; height: 4px; border-radius: 3px; background: var(--border); transition: background 0.3s; }
  .prog-seg.done { background: var(--accent); }
  .prog-seg.current { background: rgba(124,107,255,0.4); }

  /* question card */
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

  /* code block */
  .code-wrap {
    background: #080a12; border: 1px solid var(--border-bright);
    border-radius: 12px; overflow: hidden; margin-bottom: 22px;
  }
  .code-bar {
    padding: 9px 14px; background: var(--surface);
    border-bottom: 1px solid var(--border);
    display: flex; align-items: center; gap: 6px;
  }
  .code-bar span { font-family: var(--font-mono); font-size: 10px; color: var(--muted); margin-left: 6px; }
  .code-body {
    padding: 18px 20px; overflow-x: auto;
    font-family: var(--font-mono); font-size: 13px; line-height: 1.8;
    color: #c8d0f0; white-space: pre; tab-size: 4;
  }

  /* syntax colours — applied via spans injected by tokenize() */
  .tok-kw  { color: #c792ea; font-weight: 700; }
  .tok-fn  { color: #82aaff; }
  .tok-str { color: #c3e88d; }
  .tok-num { color: #f78c6c; }
  .tok-cmt { color: #546e7a; font-style: italic; }
  .tok-op  { color: #89ddff; }
  .tok-cls { color: #ffcb6b; }
  .tok-hdr { color: #80cbc4; }
  .tok-tbl { color: #b0bec5; }

  /* options grid */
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
  .opt-btn::before {
    content: ''; position: absolute; inset: 0;
    background: linear-gradient(135deg, rgba(124,107,255,0.07), transparent);
    opacity: 0; transition: opacity 0.15s;
  }
  .opt-btn:hover:not(:disabled)::before { opacity: 1; }
  .opt-btn:hover:not(:disabled) { border-color: var(--accent); transform: translateY(-1px); box-shadow: 0 4px 18px rgba(124,107,255,0.15); }
  .opt-btn.opt-locked { opacity: 0.5; cursor: not-allowed; }
  .opt-btn.opt-locked:hover { transform: none; border-color: var(--border); box-shadow: none; }
  .opt-letter {
    width: 28px; height: 28px; border-radius: 7px;
    background: var(--border); color: var(--muted);
    display: flex; align-items: center; justify-content: center;
    font-family: var(--font-mono); font-size: 11px; font-weight: 700;
    flex-shrink: 0; transition: all 0.15s; margin-top: 1px;
  }
  .opt-btn:hover:not(:disabled) .opt-letter { background: var(--accent); color: #fff; }
  .opt-label-text { flex: 1; white-space: pre-line; }

  /* inline code in options */
  .opt-label-text code {
    font-family: var(--font-mono); font-size: 12px;
    background: rgba(124,107,255,0.1); padding: 1px 5px;
    border-radius: 4px; color: #c8d0f0;
  }

  /* next btn */
  .btn-next {
    width: 100%; margin-top: 14px; padding: 15px;
    background: linear-gradient(135deg, var(--accent), var(--accent2));
    border: none; border-radius: 12px;
    color: #fff; font-family: var(--font-head);
    font-size: 14px; font-weight: 800; letter-spacing: 2px; text-transform: uppercase;
    cursor: pointer; transition: all 0.2s;
    box-shadow: 0 4px 20px rgba(124,107,255,0.25);
  }
  .btn-next:hover { transform: translateY(-1px); opacity: 0.92; }

  /* ── RESULTS ── */
  .results-wrap {
    max-width: 540px; width: 100%;
    background: var(--card); border: 1px solid var(--border-bright);
    border-radius: 24px; overflow: hidden; text-align: center;
    box-shadow: 0 0 80px rgba(124,107,255,0.1);
  }
  .results-top {
    background: linear-gradient(135deg, #0d0f1a, #131628);
    padding: 44px 44px 32px; border-bottom: 1px solid var(--border);
    position: relative; overflow: hidden;
  }
  .results-top::before {
    content: ''; position: absolute; top: 0; left: 0; right: 0; height: 3px;
    background: linear-gradient(90deg, var(--accent3), var(--accent2), var(--accent));
  }
  .trophy-icon {
    width: 68px; height: 68px;
    background: linear-gradient(135deg, #ffd166, #ffaa00);
    border-radius: 18px; margin: 0 auto 18px;
    display: flex; align-items: center; justify-content: center;
    font-size: 36px; line-height: 1;
    box-shadow: 0 8px 24px rgba(255,209,102,0.3);
  }
  .results-title { font-size: 34px; font-weight: 800; letter-spacing: 2px; margin-bottom: 6px; }
  .results-sub { color: var(--muted); font-size: 14px; }

  .score-display { padding: 28px 44px; border-bottom: 1px solid var(--border); }
  .score-star { font-size: 36px; margin-bottom: 4px; }
  .score-big {
    font-size: 84px; font-weight: 800; line-height: 1;
    background: linear-gradient(135deg, var(--accent3), var(--accent2));
    -webkit-background-clip: text; -webkit-text-fill-color: transparent;
  }
  .score-max { font-family: var(--font-mono); font-size: 14px; color: var(--muted); margin-top: 4px; }

  .result-stats { display: grid; grid-template-columns: 1fr 1fr 1fr; border-bottom: 1px solid var(--border); }
  .r-stat { padding: 20px 12px; border-right: 1px solid var(--border); }
  .r-stat:last-child { border-right: none; }
  .r-stat-emoji { font-size: 22px; margin-bottom: 4px; }
  .r-val { font-size: 32px; font-weight: 800; }
  .r-val.c { color: var(--green); }
  .r-val.w { color: var(--accent2); }
  .r-val.t { color: var(--accent3); }
  .r-lbl { font-family: var(--font-mono); font-size: 10px; color: var(--muted); letter-spacing: 2px; margin-top: 2px; }
  .result-msg { padding: 20px 40px 32px; font-size: 13px; color: var(--muted); line-height: 1.8; font-family: var(--font-mono); }

  /* animations */
  @keyframes fadeSlideUp {
    from { opacity: 0; transform: translateY(14px); }
    to   { opacity: 1; transform: translateY(0); }
  }
  .anim-in { animation: fadeSlideUp 0.32s ease forwards; }

  @keyframes timeout-flash {
    0%,100% { border-color: var(--border-bright); }
    50% { border-color: var(--accent2); box-shadow: 0 0 18px rgba(255,107,107,0.25); }
  }
  .timeout-pulse { animation: timeout-flash 0.45s ease 3; }

  @media (max-width: 600px) {
    .options-grid { grid-template-columns: 1fr; }
    .q-card-body { padding: 18px; }
    .start-top, .start-footer { padding-left: 20px; padding-right: 20px; }
    .start-rules { padding: 16px 20px; }
    .start-code-preview { margin: 16px 20px; }
    .status-bar { grid-template-columns: 1fr auto; }
    .score-info { display: none; }
  }
`;

// ─── SYNTAX HIGHLIGHTER ───────────────────────────────────────────────────────
function highlight(code, lang) {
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

// ─── APP ──────────────────────────────────────────────────────────────────────
export default function TechConnectRound2() {
    const [phase, setPhase] = useState("start");
    const [qIdx, setQIdx] = useState(0);
    const [score, setScore] = useState(0);
    const [correct, setCorrect] = useState(0);
    const [wrong, setWrong] = useState(0);
    const [timedOut, setTimedOut] = useState(0);
    const [timeLeft, setTimeLeft] = useState(TIME_LIMIT);
    const [shuffled, setShuffled] = useState([]);
    const [answered, setAnswered] = useState(false);
    const [cardKey, setCardKey] = useState(0);
    const cardRef = useRef(null);
    const timerRef = useRef(null);

    const q = QUESTIONS[qIdx];

    // Shuffle on new question
    useEffect(() => {
        if (phase === "quiz") {
            setShuffled(shuffle(q.options));
            setAnswered(false);
            setTimeLeft(TIME_LIMIT);
        }
    }, [qIdx, phase]);

    // Timer
    useEffect(() => {
        if (phase !== "quiz" || answered) return;
        timerRef.current = setInterval(() => {
            setTimeLeft((t) => {
                if (t <= 1) {
                    clearInterval(timerRef.current);
                    handleTimeout();
                    return 0;
                }
                return t - 1;
            });
        }, 1000);
        return () => clearInterval(timerRef.current);
    }, [qIdx, phase, answered]);

    const handleTimeout = () => {
        if (qIdx >= QUESTIONS.length - 1) {
            setTimedOut((n) => n + 1);
            setPhase("result");
            return;
        }
        setAnswered(true);
        setTimedOut((n) => n + 1);
        if (cardRef.current) cardRef.current.classList.add("timeout-pulse");
    };

    const handleSelect = (origIdx) => {
        if (answered) return;
        clearInterval(timerRef.current);
        const isCorrect = origIdx === q.answer;
        if (qIdx >= QUESTIONS.length - 1) {
            setScore((s) => (isCorrect ? s + POINTS : s));
            setCorrect((c) => (isCorrect ? c + 1 : c));
            setWrong((w) => (isCorrect ? w : w + 1));
            setPhase("result");
            return;
        }
        setScore((s) => (isCorrect ? s + POINTS : s));
        setCorrect((c) => (isCorrect ? c + 1 : c));
        setWrong((w) => (isCorrect ? w : w + 1));
        setAnswered(true);
    };

    const handleNext = () => {
        setQIdx((i) => i + 1);
        setCardKey((k) => k + 1);
    };

    const startQuiz = () => {
        setPhase("quiz");
        setQIdx(0); setScore(0); setCorrect(0);
        setWrong(0); setTimedOut(0); setCardKey(0);
    };

    // Timer ring
    const radius = 26;
    const circumference = 2 * Math.PI * radius;
    const dashOffset = circumference * (1 - timeLeft / TIME_LIMIT);
    const timerColor = timeLeft > 15 ? "#7c6bff" : timeLeft > 7 ? "#ffd166" : "#ff6b6b";

    const resultMsg =
        score >= 60 ? "Exceptional! You have elite-level coding knowledge. 🚀"
            : score >= 40 ? "Solid performance. Your CS fundamentals are strong. 💻"
                : score >= 25 ? "Good attempt. Keep practicing those tricky edge cases. 📚"
                    : "Keep grinding — every bug you fix makes you sharper. 🔧";

    const langLabel = { python: "Python", c: "C Language", theory: "Theory" };

    return (
        <>
            <style>{styles}</style>
            <div className="r2-root">
                <div className="orb orb-1" />
                <div className="orb orb-2" />

                {/* HEADER */}
                <header className="r2-header">
                    <div className="r2-logo">
                        <div className="r2-logo-icon">💻</div>
                        <div className="r2-logo-text">
                            <h1>Tech Quiz</h1>
                            <span>ROUND 2 · INTERMEDIATE</span>
                        </div>
                    </div>
                    {phase === "quiz" && (
                        <div className="r2-header-score">⭐ <b>{score}</b> pts</div>
                    )}
                </header>

                <main className="r2-main">

                    {/* ── START ── */}
                    {phase === "start" && (
                        <div className="start-wrap anim-in">
                            <div className="start-top">
                                <div className="start-badge">Round 2 · Code Questions</div>
                                <div className="start-title">CODE CONNECT</div>
                                <p className="start-sub">
                                    Read the code snippet carefully and identify the correct output, concept, or behaviour.
                                    No hints. No second chances.
                                </p>
                            </div>

                            {/* preview code block */}
                            <div className="start-code-preview">
                                <div className="code-preview-bar">
                                    <span className="dot-r" /><span className="dot-y" /><span className="dot-g" />
                                    <span>preview.py</span>
                                </div>
                                <div className="code-preview-body">{`def func(i, values=[]):
    values.append(i)
    print(values)

func(1)  # [1]
func(2)  # [1, 2]  ← why?
func(3)  # [1, 2, 3]`}</div>
                            </div>

                            <div className="start-rules">
                                {[
                                    ["🧩", "15 Code Questions"],
                                    ["⏱️", "30 sec per question"],
                                    ["⭐", "5 pts per correct"],
                                    ["🏆", "Max 75 points"],
                                    ["🔀", "Options shuffled"],
                                    ["🔒", "No answer reveal"],
                                ].map(([emoji, text], i) => (
                                    <div className="rule-item" key={i}>
                                        <span className="rule-emoji">{emoji}</span>{text}
                                    </div>
                                ))}
                            </div>
                            <div className="start-footer">
                                <button className="btn-start" onClick={startQuiz}>START ROUND 2</button>
                            </div>
                        </div>
                    )}

                    {/* ── QUIZ ── */}
                    {phase === "quiz" && (
                        <div className="quiz-wrap anim-in">
                            {/* status bar */}
                            <div className="status-bar">
                                <div className="q-info">Question <b>{qIdx + 1}</b> / {QUESTIONS.length}</div>
                                <div className="timer-center">
                                    <div className="timer-ring">
                                        <svg width="64" height="64" viewBox="0 0 64 64">
                                            <circle cx="32" cy="32" r={radius} fill="none" stroke="#1c2030" strokeWidth="4" />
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
                                <div className="score-info">Score <b>{score}</b></div>
                            </div>

                            {/* progress */}
                            <div className="progress-row">
                                {QUESTIONS.map((_, i) => (
                                    <div key={i} className={`prog-seg ${i < qIdx ? "done" : i === qIdx ? "current" : ""}`} />
                                ))}
                            </div>

                            {/* question card */}
                            <div className="q-card anim-in" key={cardKey} ref={cardRef}>
                                <div className="q-card-accent" />
                                <div className="q-card-body">
                                    <div className="q-meta">
                                        <span className="q-num">Q{String(qIdx + 1).padStart(2, "0")}</span>
                                        <span className="q-topic-badge">{q.topic}</span>
                                    </div>

                                    <div className="q-text">{q.question}</div>

                                    {/* code block */}
                                    {q.code && (
                                        <div className="code-wrap">
                                            <div className="code-bar">
                                                <span className="dot-r" /><span className="dot-y" /><span className="dot-g" />
                                                <span>{langLabel[q.lang] || q.lang}</span>
                                            </div>
                                            <div
                                                className="code-body"
                                                dangerouslySetInnerHTML={{ __html: highlight(q.code, q.lang) }}
                                            />
                                        </div>
                                    )}

                                    {/* options — no emoji, no answer highlight */}
                                    <div className="options-grid">
                                        {shuffled.map(({ opt, i: origIdx }, si) => (
                                            <button
                                                key={origIdx}
                                                className={`opt-btn${answered ? " opt-locked" : ""}`}
                                                disabled={answered}
                                                onClick={() => handleSelect(origIdx)}
                                            >
                                                <span className="opt-letter">{LETTERS[si]}</span>
                                                <span className="opt-label-text">{opt}</span>
                                            </button>
                                        ))}
                                    </div>

                                    {answered && (
                                        <button className="btn-next" onClick={handleNext}>
                                            {qIdx < QUESTIONS.length - 1 ? "NEXT QUESTION" : "SUBMIT QUIZ"}
                                        </button>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* ── RESULTS ── */}
                    {phase === "result" && (
                        <div className="results-wrap anim-in">
                            <div className="results-top">
                                <div className="trophy-icon">🏆</div>
                                <div className="results-title">ROUND 2 COMPLETE</div>
                                <div className="results-sub">Here's how you performed</div>
                            </div>
                            <div className="score-display">
                                <div className="score-star">⭐</div>
                                <div className="score-big">{score}</div>
                                <div className="score-max">out of 75 points</div>
                            </div>
                            <div className="result-stats">
                                <div className="r-stat">
                                    <div className="r-stat-emoji">✅</div>
                                    <div className="r-val c">{correct}</div>
                                    <div className="r-lbl">CORRECT</div>
                                </div>
                                <div className="r-stat">
                                    <div className="r-stat-emoji">❌</div>
                                    <div className="r-val w">{wrong}</div>
                                    <div className="r-lbl">WRONG</div>
                                </div>
                                <div className="r-stat">
                                    <div className="r-stat-emoji">⏰</div>
                                    <div className="r-val t">{timedOut}</div>
                                    <div className="r-lbl">TIMEOUT</div>
                                </div>
                            </div>
                            <div className="result-msg">{resultMsg}</div>
                        </div>
                    )}

                </main>

                <footer style={{ textAlign: "center", padding: "16px", color: "var(--muted)", fontSize: 12, fontFamily: "var(--font-mono)", zIndex: 1, position: "relative" }}>
                    Tech Quiz Platform © 2026
                </footer>
            </div>
        </>
    );
}

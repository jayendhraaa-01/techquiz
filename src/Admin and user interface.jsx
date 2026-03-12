import { useState, useEffect, useRef } from "react";
import Round1View from './Round1View';
import Round2View from './Round2View';
import Round3View from './Round3View';

const ROOM_CODE = "TECH2026";
const ADMIN_CODE = "ADMIN2026";
const Q_TIME = 10;

const BOTS = [];

const ROUND1 = [
    {
        id: 1,
        emojis: ["🐍", "💻", "⌨️"],
        answers: ['python'], opts: ['Python', 'Anaconda', 'JavaScript', 'C'], hint: 'A popular programming language', ans: 0
    },
    {
        id: 2,
        emojis: ["🐋", "🚢", "📦"],
        answers: ['docker'], opts: ['Docker', 'Kubernetes', 'Vagrant', 'Podman'], hint: 'Containerization platform', ans: 0
    },
    {
        id: 3,
        emojis: ["🐘", "🗄️", "🔍"],
        answers: ['postgresql', 'postgres'], opts: ['PostgreSQL', 'MySQL', 'MongoDB', 'Oracle'], hint: 'Advanced open source relational database', ans: 0
    },
    {
        id: 4,
        emojis: ["🦀", "⚙️", "🚀"],
        answers: ['rust'], opts: ['Rust', 'C++', 'Go', 'Carbon'], hint: 'Memory-safe systems programming language', ans: 0
    },
    {
        id: 5,
        emojis: ["☸️", "🚢", "🏗️"],
        answers: ['kubernetes', 'k8s'], opts: ['Kubernetes', 'Docker Swarm', 'Mesos', 'Nomad'], hint: 'Container orchestration system', ans: 0
    },
    {
        id: 6,
        emojis: ["🌍", "🏗️", "☁️"],
        answers: ['terraform'], opts: ['Terraform', 'CloudFormation', 'Ansible', 'Pulumi'], hint: 'Infrastructure as Code tool', ans: 0
    },
    {
        id: 7,
        emojis: ["🤵", "⚙️", "🔄"],
        answers: ['jenkins'], opts: ['Jenkins', 'TravisCI', 'CircleCI', 'Bamboo'], hint: 'Open source automation server (CI/CD)', ans: 0
    },
    {
        id: 8,
        emojis: ["🌊", "🔊", "🐛"],
        answers: ['sonarqube', 'sonar'], opts: ['SonarQube', 'ESLint', 'Prettier', 'Datadog'], hint: 'Continuous inspection of code quality', ans: 0
    },
    {
        id: 9,
        emojis: ["🦣", "🟡", "🗄️"],
        answers: ['hadoop'], opts: ['Hadoop', 'Spark', 'Kafka', 'Hive'], hint: 'Big data framework', ans: 0
    },
    {
        id: 10,
        emojis: ["🍃", "🗄️", "📄"],
        answers: ['mongodb', 'mongo'], opts: ['MongoDB', 'CouchDB', 'Cassandra', 'Redis'], hint: 'NoSQL database', ans: 0
    },
    {
        id: 11,
        emojis: ["💎", "🚂", "🛤️"],
        answers: ['ruby on rails', 'rails', 'rubyonrails'], opts: ['Ruby on Rails', 'Django', 'Laravel', 'Express'], hint: 'Web application framework', ans: 0
    },
    {
        id: 12,
        emojis: ["🐹", "⚡", "💻"],
        answers: ['golang', 'go'], opts: ['Golang', 'Erlang', 'Elixir', 'Rust'], hint: 'Language designed by Google', ans: 0
    },
    {
        id: 13,
        emojis: ["🕸️", "🕷️", "🔍"],
        answers: ['web crawler', 'crawler', 'scrapy'], opts: ['Web Crawler', 'Load Balancer', 'Firewall', 'Proxy'], hint: 'Internet bot that systematically browses', ans: 0
    },
    {
        id: 14,
        emojis: ["☁️", "⛈️", "📈"],
        answers: ['salesforce'], opts: ['Salesforce', 'HubSpot', 'Zoho', 'SAP'], hint: 'Cloud-based CRM software', ans: 0
    },
    {
        id: 15,
        emojis: ["🅰️", "🛡️", "🌐"],
        answers: ['angular', 'angularjs'], opts: ['Angular', 'React', 'Vue', 'Svelte'], hint: 'Web framework by Google', ans: 0
    }
];

const ROUND2 = [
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


const ROUND3 = [
    { q: "What is a deadlock in operating systems?", opts: ["Two processes fight for CPU", "Two processes wait for each other indefinitely", "Memory overflows", "A process crashes"], ans: 1 },
    { q: "Which HTTP method is both idempotent AND safe?", opts: ["POST", "PUT", "DELETE", "GET"], ans: 3 },
    { q: "In SQL, what does the 'A' in ACID stand for?", opts: ["Array", "Atomicity", "Authentication", "Aggregation"], ans: 1 },
    { q: "What is a closure in programming?", opts: ["A way to terminate programs", "A function with access to outer scope variables", "A type of loop", "A design pattern"], ans: 1 },
    { q: "Which data structure is used in BFS graph traversal?", opts: ["Stack", "Queue", "Priority Queue", "Binary Tree"], ans: 1 },
    { q: "What does polymorphism mean in OOP?", opts: ["Hiding implementation", "Multiple inheritance", "Same interface, different behaviors", "Creating objects"], ans: 2 },
    { q: "What distinguishes TCP from UDP?", opts: ["TCP is faster", "TCP is reliable and connection-based", "UDP is connection-based", "They are identical"], ans: 1 },
    { q: "Which design pattern ensures only one instance of a class?", opts: ["Factory", "Observer", "Singleton", "Strategy"], ans: 2 },
    { q: "What does REST stand for in web APIs?", opts: ["Remote Execution State Transfer", "Representational State Transfer", "Reliable Event State Technology", "Resource Endpoint Standard Transfer"], ans: 1 },
    { q: "What is the purpose of a foreign key in SQL?", opts: ["Speed up queries", "Enforce referential integrity", "Encrypt data", "Index a column"], ans: 1 },
];

const QUESTIONS = { 1: ROUND1, 2: ROUND2, 3: ROUND3 };

const css = `
@import url('https://fonts.googleapis.com/css2?family=Orbitron:wght@400;600;700;900&family=Space+Mono:wght@400;700&display=swap');
*,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
body{background:#030712}
.tq{min-height:100vh;background:#030712;color:#e2e8f0;font-family:'Space Mono',monospace;position:relative;overflow-x:hidden}
.tq::before{content:'';position:fixed;inset:0;pointer-events:none;z-index:0;background:radial-gradient(ellipse at 15% 15%,rgba(0,200,255,.07) 0%,transparent 50%),radial-gradient(ellipse at 85% 85%,rgba(139,92,246,.07) 0%,transparent 50%),linear-gradient(rgba(0,200,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(0,200,255,.025) 1px,transparent 1px);background-size:auto,auto,50px 50px,50px 50px}
.z1{position:relative;z-index:1}
.orb{font-family:'Orbitron',sans-serif}
.scan{position:fixed;top:0;left:0;right:0;height:2px;background:linear-gradient(90deg,transparent,rgba(0,200,255,.6),transparent);animation:scan 6s linear infinite;z-index:9999;pointer-events:none}
@keyframes scan{0%{top:0}100%{top:100vh}}
@keyframes fadeUp{from{opacity:0;transform:translateY(18px)}to{opacity:1;transform:translateY(0)}}
@keyframes pop{from{opacity:0;transform:scale(.92)}to{opacity:1;transform:scale(1)}}
@keyframes pulse{0%,100%{opacity:1}50%{opacity:.4}}
@keyframes fadeIn{from{opacity:0}to{opacity:1}}
.fu{animation:fadeUp .38s ease both}
.fu1{animation:fadeUp .38s .08s ease both}
.fu2{animation:fadeUp .38s .16s ease both}
.fu3{animation:fadeUp .38s .24s ease both}
.pop{animation:pop .3s ease both}
.fi{animation:fadeIn .3s ease both}
.center{display:flex;align-items:center;justify-content:center}
.col{display:flex;flex-direction:column}
.full{min-height:100vh}
.p4{padding:1rem}.p6{padding:1.5rem}
.mx{margin-left:auto;margin-right:auto}
.tc{text-align:center}
.wf{width:100%}
.mmd{max-width:27rem}.m2xl{max-width:42rem}.m3xl{max-width:56rem}
.g2{gap:.5rem}.g3{gap:.75rem}.g4{gap:1rem}.g5{gap:1.25rem}.g6{gap:1.5rem}
.mb2{margin-bottom:.5rem}.mb3{margin-bottom:.75rem}.mb4{margin-bottom:1rem}.mb6{margin-bottom:1.5rem}.mb8{margin-bottom:2rem}
.mt2{margin-top:.5rem}.mt4{margin-top:1rem}.mt6{margin-top:1.5rem}

/* Tailwind-like utilities for image grid */
.grid { display: grid; }
.grid-cols-1 { grid-template-columns: repeat(1, minmax(0, 1fr)); }
.gap-6 { gap: 1.5rem; }
@media (min-width: 768px) {
  .md\\:grid-cols-3 { grid-template-columns: repeat(3, minmax(0, 1fr)); }
}
.aspect-square { aspect-ratio: 1 / 1; }
.object-cover { object-fit: cover; }
.overflow-hidden { overflow: hidden; }
.rounded-2xl { border-radius: 1rem; }
.rounded-xl { border-radius: 0.75rem; }
.p-2 { padding: 0.5rem; }
.shadow-lg { box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05); }
.backdrop-blur-sm { backdrop-filter: blur(4px); }
.items-center { align-items: center; }
.justify-center { justify-content: center; }

.transition-transform { transition-property: transform; transition-timing-function: cubic-bezier(0.4, 0, 0.2, 1); transition-duration: 500ms; }
.hover\\:scale-105:hover { transform: scale(1.05); }
.hover\\:border-\\[rgba\\(0\\,200\\,255\\,0\\.5\\)\\]:hover { border-color: rgba(0, 200, 255, 0.5); }
.h-full { height: 100%; }

.card{background:rgba(15,23,42,.88);border:1px solid rgba(0,200,255,.14);border-radius:12px;backdrop-filter:blur(12px);padding:2rem}
.csm{padding:1.25rem}
.btn{font-family:'Orbitron',sans-serif;font-weight:700;letter-spacing:1.5px;text-transform:uppercase;border:none;border-radius:6px;cursor:pointer;transition:all .2s;font-size:12px;padding:12px 26px}
.bp{background:linear-gradient(135deg,#00c8ff,#0080ff);color:#030712;box-shadow:0 4px 18px rgba(0,200,255,.35)}
.bp:hover{transform:translateY(-2px);box-shadow:0 8px 28px rgba(0,200,255,.55)}
.bg{background:transparent;border:1px solid rgba(0,200,255,.3);color:#00c8ff;font-size:11px;padding:9px 18px}
.bg:hover{background:rgba(0,200,255,.08);border-color:rgba(0,200,255,.6)}
.bs{background:linear-gradient(135deg,#00ff9f,#00cc7f);color:#030712;box-shadow:0 4px 18px rgba(0,255,159,.3)}
.bs:hover{transform:translateY(-2px)}
.bd{background:linear-gradient(135deg,#ff4560,#cc2244);color:#fff;box-shadow:0 4px 18px rgba(255,69,96,.3)}
.bd:hover{transform:translateY(-2px)}
.inp{background:rgba(0,200,255,.04);border:1px solid rgba(0,200,255,.2);border-radius:6px;color:#e2e8f0;font-family:'Space Mono',monospace;font-size:14px;padding:12px 16px;width:100%;outline:none;transition:all .2s}
.inp:focus{border-color:#00c8ff;box-shadow:0 0 0 3px rgba(0,200,255,.1)}
.inp::placeholder{color:rgba(226,232,240,.22)}
.tag{display:inline-block;background:rgba(0,200,255,.1);border:1px solid rgba(0,200,255,.25);color:#00c8ff;font-size:10px;letter-spacing:2px;padding:3px 10px;border-radius:3px;font-family:'Orbitron',sans-serif}
.cyan{color:#00c8ff}.grn{color:#00ff9f}.red{color:#ff4560}.gold{color:#fbbf24}.dim{color:rgba(226,232,240,.38)}
.lbl{font-family:'Orbitron',sans-serif;font-size:10px;letter-spacing:2px;color:rgba(226,232,240,.42);display:block;margin-bottom:6px}
.ab{background:rgba(15,23,42,.6);border:1px solid rgba(0,200,255,.14);border-radius:8px;color:#e2e8f0;font-family:'Space Mono',monospace;font-size:14px;padding:14px 16px;text-align:left;cursor:pointer;transition:all .18s;display:flex;align-items:center;gap:12px;width:100%}
.ab:hover:not(:disabled){background:rgba(0,200,255,.08);border-color:rgba(0,200,255,.4);transform:translateX(4px)}
.ab:disabled{cursor:default}
.ab.sel{border-color:#00c8ff;background:rgba(0,200,255,.12)}
.ab.cor{border-color:#00ff9f!important;background:rgba(0,255,159,.12)!important;color:#00ff9f}
.ab.wrg{border-color:#ff4560!important;background:rgba(255,69,96,.12)!important;color:#ff4560}
.ab.shc{border-color:#00ff9f!important;background:rgba(0,255,159,.07)!important;color:#00ff9f}
.al{min-width:26px;height:26px;border-radius:4px;background:rgba(0,200,255,.1);border:1px solid rgba(0,200,255,.2);display:flex;align-items:center;justify-content:center;font-family:'Orbitron',sans-serif;font-size:11px;font-weight:700;color:#00c8ff;flex-shrink:0}
.lr{display:flex;align-items:center;gap:12px;padding:10px 14px;border-radius:8px;background:rgba(15,23,42,.5);border:1px solid rgba(0,200,255,.07);transition:all .18s}
.lr:hover{border-color:rgba(0,200,255,.2);transform:translateX(3px)}
.lr.me{border-color:rgba(0,200,255,.35)!important;background:rgba(0,200,255,.07)!important}
.lr.gr{border-color:rgba(251,191,36,.3);background:rgba(251,191,36,.04)}
.pw{height:4px;background:rgba(0,200,255,.08);border-radius:2px;overflow:hidden}
.pf{height:100%;border-radius:2px;background:linear-gradient(90deg,#00c8ff,#a78bfa);transition:width 1.1s ease}
.rb{font-family:'Orbitron',sans-serif;font-size:10px;letter-spacing:2px;padding:4px 12px;border-radius:20px;border:1px solid;display:inline-block}
.r1{color:#00c8ff;border-color:rgba(0,200,255,.35);background:rgba(0,200,255,.07)}
.r2{color:#a78bfa;border-color:rgba(167,139,250,.35);background:rgba(167,139,250,.07)}
.r3{color:#fbbf24;border-color:rgba(251,191,36,.35);background:rgba(251,191,36,.07)}
.vb{font-size:4.5rem;line-height:1;background:rgba(0,200,255,.04);border:1px solid rgba(0,200,255,.12);border-radius:14px;padding:1.25rem 2rem;text-align:center;margin-bottom:.5rem}
.apill{position:fixed;top:12px;right:12px;background:rgba(255,69,96,.12);border:1px solid rgba(255,69,96,.35);color:#ff4560;font-family:'Orbitron',sans-serif;font-size:9px;letter-spacing:2px;padding:5px 11px;border-radius:4px;z-index:200}
.chk{width:18px;height:18px;border-radius:4px;border:2px solid rgba(0,200,255,.4);background:transparent;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all .14s;flex-shrink:0;font-size:11px}
.chk.on{background:#00c8ff;border-color:#00c8ff;color:#030712}
`;

function injectCss() {
    if (document.getElementById("tq-css")) return;
    const s = document.createElement("style");
    s.id = "tq-css";
    s.textContent = css;
    document.head.appendChild(s);
}

function TimerCircle({ time }) {
    const r = 42, circ = 2 * Math.PI * r;
    const col = time <= 5 ? "#ff4560" : time <= 9 ? "#fbbf24" : "#00c8ff";
    return (
        <div style={{ position: "relative", width: 100, height: 100 }}>
            <svg width="100" height="100" style={{ transform: "rotate(-90deg)" }}>
                <circle cx="50" cy="50" r={r} fill="none" stroke="rgba(0,200,255,.1)" strokeWidth="5" />
                <circle cx="50" cy="50" r={r} fill="none" stroke={col} strokeWidth="5"
                    strokeDasharray={circ} strokeDashoffset={circ * (1 - time / Q_TIME)}
                    strokeLinecap="round" style={{ transition: "stroke-dashoffset .9s linear,stroke .3s" }} />
            </svg>
            <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
                <span className="orb" style={{ fontSize: "1.5rem", fontWeight: 700, color: col, lineHeight: 1 }}>{time}</span>
                <span style={{ fontSize: "8px", color: "rgba(226,232,240,.3)", letterSpacing: "1px", fontFamily: "Orbitron", marginTop: 2 }}>SEC</span>
            </div>
        </div>
    );
}

export default function TechQuiz() {
    injectCss();
    const [screen, setScreen] = useState("login");
    const [nameIn, setNameIn] = useState("");
    const [roomIn, setRoomIn] = useState("");
    const [err, setErr] = useState("");
    const [player, setPlayer] = useState("");
    const [isAdmin, setIsAdmin] = useState(false);
    const [round, setRound] = useState(1);
    const [qIdx, setQIdx] = useState(0);
    const [timeLeft, setTimeLeft] = useState(Q_TIME);
    const [selected, setSelected] = useState(null);
    const [locked, setLocked] = useState(false);
    const [roundScore, setRoundScore] = useState(0);
    const [totalScore, setTotalScore] = useState(0);
    const [lb, setLb] = useState([]);
    const [advSel, setAdvSel] = useState(new Set());
    const scoreRef = useRef(0);

    const [shuffledOpts, setShuffledOpts] = useState([]);
    const [correctOptIdx, setCorrectOptIdx] = useState(0);
    const [realPlayers, setRealPlayers] = useState([]);
    const [revealed, setRevealed] = useState(false);
    const [lastRoundScore, setLastRoundScore] = useState(0);
    const [collegeIn, setCollegeIn] = useState("");

    const qs = QUESTIONS[round] || [];
    const q = qs[qIdx] || null;

    useEffect(() => {
        const opts = q?.opts || q?.options;
        if (!q || !opts) return;
        const arr = opts.map((opt, i) => ({ opt, isAns: i === q.ans }));
        const shuf = [...arr].sort(() => Math.random() - 0.5);
        setShuffledOpts(shuf.map(o => o.opt));
        setCorrectOptIdx(shuf.findIndex(o => o.isAns));
    }, [q, qIdx]);

    // ── STUDENT ANNOUNCEMENT ───────────────────────────────
    // This runs AFTER the state update so the channel is stable.
    // Repeats every 5 s while in the waiting room so late-opening admin also sees the student.
    useEffect(() => {
        if (screen !== "waiting" || !player || isAdmin) return;
        const ch = new BroadcastChannel('quiz_sync');
        const announce = () => ch.postMessage({ action: "PLAYER_JOIN", payload: { player } });
        announce(); // immediately
        const interval = setInterval(announce, 5000);
        return () => { clearInterval(interval); ch.close(); };
    }, [screen, player, isAdmin]);

    useEffect(() => {
        const channel = new BroadcastChannel('quiz_sync');
        
        // If I am admin, request a roll call of all current wait-room students
        if (isAdmin) {
            channel.postMessage({ action: "ROLL_CALL" });
        }

        channel.onmessage = (e) => {
            const { action, payload } = e.data;
            
            // Student receives start command — only if NOT already eliminated
            if (action === "START_ROUND" && !isAdmin) {
                // Ignore if student is on the eliminated screen — they must never enter future rounds
                setScreen(prev => {
                    if (prev === "eliminated") return prev;
                    setRound(payload.round);
                    setQIdx(0); setSelected(null); setLocked(false);
                    setTimeLeft(Q_TIME); scoreRef.current = 0; setRoundScore(0);
                    return "quiz";
                });
            }
            // Student receives advance command
            else if (action === "ADVANCE_SELECTED" && !isAdmin) {
                if (payload.selected.includes(player)) {
                    setRound(payload.nextRound);
                    setScreen("round-intro");
                } else {
                    // Mark this browser session as permanently eliminated
                    sessionStorage.setItem("quiz_eliminated", player);
                    setScreen("eliminated");
                }
            } 
            // Admin receives student join or roll-call response
            else if ((action === "PLAYER_JOIN" || action === "I_AM_HERE") && isAdmin) {
                setRealPlayers(prev => {
                    if (!prev.includes(payload.player)) return [...prev, payload.player];
                    return prev;
                });
            }
            // Student responds to roll-call 
            else if (action === "ROLL_CALL" && !isAdmin && player) {
                channel.postMessage({ action: "I_AM_HERE", payload: { player } });
            }
            // Admin receives student score
            else if (action === "SUBMIT_SCORE" && isAdmin) {
                setLb(prev => {
                    const others = prev.filter(p => p.name !== payload.player);
                    return [...others, { name: payload.player, score: payload.score, isMe: false }].sort((a,b) => b.score - a.score);
                });
            }
        };
        return () => channel.close();
    }, [isAdmin, player]);

    useEffect(() => {
        if (screen !== "quiz" || locked) return;
        const id = setInterval(() => {
            setTimeLeft(t => {
                if (t <= 1) { clearInterval(id); setLocked(true); return 0; }
                return t - 1;
            });
        }, 1000);
        return () => clearInterval(id);
    }, [screen, qIdx, locked]);

    const nextQ = () => {
        setQIdx(qIdx + 1); setSelected(null); setLocked(false); setTimeLeft(Q_TIME);
    };

    useEffect(() => {
        if (locked && qIdx + 1 < qs.length) {
            const tm = setTimeout(() => nextQ(), 600);
            return () => clearTimeout(tm);
        }
    }, [locked, qIdx, qs.length]);

    const answer = (i) => {
        if (locked) return;
        setSelected(i);
        setLocked(true);
        if (i === correctOptIdx) { scoreRef.current += 10; setRoundScore(s => s + 10); }
    };

    const finishRound = () => {
        const ps = scoreRef.current;
        setLastRoundScore(ps);
        setTotalScore(t => t + ps);
        scoreRef.current = 0; setRoundScore(0);
        
        if (isAdmin) {
            const all = [...lb.filter(p => !p.isMe), { name: player + " ✦", score: ps, isMe: true }].sort((a, b) => b.score - a.score);
            setLb(all);
            const top = new Set(all.map(p => p.name));
            setAdvSel(top);
            setScreen("leaderboard");
        } else {
            new BroadcastChannel('quiz_sync').postMessage({ action: "SUBMIT_SCORE", payload: { player, score: ps } });
            setRevealed(false);
            setScreen("waiting-results");
        }
    };

    const startRound = (r) => {
        setRound(r); setQIdx(0); setSelected(null); setLocked(false);
        setTimeLeft(Q_TIME); scoreRef.current = 0; setRoundScore(0);
        
        if (isAdmin) {
            setLb([]); // clear submissions for the new round
            setScreen("admin-monitoring");
            new BroadcastChannel('quiz_sync').postMessage({ action: "START_ROUND", payload: { round: r } });
        } else {
            setScreen("quiz");
        }
    };

    const doLogin = () => {
        const code = roomIn.trim().toUpperCase();
        if (code === ADMIN_CODE) { setIsAdmin(true); setPlayer("Admin"); setScreen("admin"); return; }
        // Check if this browser session was permanently eliminated
        const bannedName = sessionStorage.getItem("quiz_eliminated");
        if (bannedName) { setErr("❌ You have been eliminated and cannot rejoin."); return; }
        if (code !== ROOM_CODE) { setErr("❌  Invalid room code."); return; }
        if (!nameIn.trim()) { setErr("❌  Please enter your name"); return; }
        if (!collegeIn.trim()) { setErr("❌  Please enter your college name"); return; }
        const pName = nameIn.trim();
        // Duplicate name check — blocks same name re-entry
        if (realPlayers.some(n => n.startsWith(pName + " ("))) { setErr("❌  This name is already taken. Please choose another."); return; }
        const fullName = pName + " (" + collegeIn.trim() + ")";
        setPlayer(fullName); setIsAdmin(false); setScreen("waiting");
        // PLAYER_JOIN is sent reliably in a useEffect (below) after state settles
    };

    const doAdvance = () => {
        if (round >= 3) { setScreen("final"); return; }
        const nextRound = round + 1;
        const cleanSel = Array.from(advSel).map(n => n.replace(" ✦", ""));
        // First tell students if they're in or out
        new BroadcastChannel('quiz_sync').postMessage({ action: "ADVANCE_SELECTED", payload: { selected: cleanSel, nextRound } });
        // Then start the next round (selected students will get this event too and jump straight to quiz)
        setTimeout(() => {
            new BroadcastChannel('quiz_sync').postMessage({ action: "START_ROUND", payload: { round: nextRound } });
        }, 1500); // small delay so student sees their advance status first
        setRound(nextRound);
        setLb([]);
        setScreen("admin-monitoring");
    };

    const reset = () => { setScreen("login"); setPlayer(""); setIsAdmin(false); setRound(1); setTotalScore(0); setLb([]); scoreRef.current = 0; setRoundScore(0); };

    // ── TAB VISIBILITY EXIT ────────────────────────────────────────────────────
    useEffect(() => {
        if (isAdmin) return; // Admin doesn't get kicked
        const handler = () => {
            if (document.hidden && (screen === "quiz")) {
                alert("⚠️ You left the quiz tab! You have been disqualified.");
                reset();
            }
        };
        document.addEventListener("visibilitychange", handler);
        return () => document.removeEventListener("visibilitychange", handler);
    }, [screen, isAdmin]);

    // ── LOGIN ─────────────────────────────────────────────────────────────────
    if (screen === "login") return (
        <div className="tq center full p4">
            <div className="scan" />
            <div className="z1 mmd wf fu" style={{ width: "100%" }}>
                <div className="tc mb8">
                    <div className="tag mb4">COLLEGE SYMPOSIUM 2026</div>
                    <h1 className="orb" style={{ fontSize: "2.8rem", fontWeight: 900, color: "#00c8ff", letterSpacing: "3px", textShadow: "0 0 40px rgba(0,200,255,.55)", lineHeight: 1 }}>TECH<br />QUIZ</h1>
                    <p className="dim" style={{ fontSize: "11px", letterSpacing: "3px", marginTop: "8px" }}>THREE ROUNDS · ONE CHAMPION</p>
                </div>
                <div className="card col g5">
                    <div><label className="lbl">YOUR NAME</label>
                        <input className="inp" placeholder="Enter your full name" value={nameIn} onChange={e => { setNameIn(e.target.value); setErr(""); }} onKeyDown={e => e.key === "Enter" && doLogin()} /></div>
                    <div><label className="lbl">COLLEGE NAME</label>
                        <input className="inp" placeholder="Enter your college name" value={collegeIn} onChange={e => { setCollegeIn(e.target.value); setErr(""); }} onKeyDown={e => e.key === "Enter" && doLogin()} /></div>
                    <div><label className="lbl">ROOM CODE</label>
                        <input className="inp" placeholder="Enter room code" value={roomIn} onChange={e => { setRoomIn(e.target.value.toUpperCase()); setErr(""); }} onKeyDown={e => e.key === "Enter" && doLogin()} style={{ fontFamily: "Orbitron,sans-serif", letterSpacing: "3px" }} /></div>
                    {err && <div style={{ color: "#ff4560", fontSize: "12px", textAlign: "center" }}>{err}</div>}
                    <button className="btn bp wf" onClick={doLogin}>ENTER QUIZ →</button>
                </div>
            </div>
        </div>
    );

    // ── WAITING ───────────────────────────────────────────────────────────────
    if (screen === "waiting") return (
        <div className="tq center full p4">
            <div className="scan" />
            <div className="z1 mmd wf tc fu" style={{ width: "100%" }}>
                <div className="card col g5" style={{ padding: "2.5rem 2rem", alignItems: "center" }}>
                    <div style={{ fontSize: "3rem", animation: "pulse 2s infinite" }}>⏳</div>
                    <div>
                        <h2 className="orb cyan" style={{ fontSize: "1.1rem", letterSpacing: "3px", marginBottom: "6px" }}>WAITING ROOM</h2>
                        <p style={{ color: "rgba(226,232,240,.5)", fontSize: "13px" }}>Welcome, <span className="cyan" style={{ fontWeight: 700 }}>{player}</span></p>
                    </div>
                    <div style={{ background: "rgba(0,200,255,.05)", border: "1px solid rgba(0,200,255,.15)", borderRadius: 8, padding: "10px 24px" }}>
                        <div className="lbl tc">ROOM CODE</div>
                        <div className="orb cyan" style={{ fontSize: "1.4rem", letterSpacing: "5px" }}>{ROOM_CODE}</div>
                    </div>
                    <div className="col g2 wf">
                        {realPlayers.length > 0 ? realPlayers.map((n, i) => (
                            <div key={i} className="lr" style={{ padding: "8px 12px" }}>
                                <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#00ff9f", boxShadow: "0 0 6px #00ff9f", flexShrink: 0 }} />
                                <span style={{ fontSize: "12px", color: "#e2e8f0" }}>{n}</span>
                            </div>
                        )) : (
                            <div className="lr" style={{ padding: "8px 12px", opacity: 0.5 }}>
                                <span style={{ fontSize: "12px", color: "#e2e8f0", fontStyle: "italic" }}>You are the only one here...</span>
                            </div>
                        )}
                    </div>
                    <div className="dim" style={{ fontSize: "11px", animation: "pulse 2s infinite" }}>Waiting for admin to start the quiz…</div>
                </div>
            </div>
        </div>
    );

    // ── ADMIN ─────────────────────────────────────────────────────────────────
    if (screen === "admin") return (
        <div className="tq p4 z1" style={{ paddingTop: "2rem", paddingBottom: "3rem" }}>
            <div className="scan" />
            <div className="apill">ADMIN MODE</div>
            <div className="m3xl mx z1">
                <div className="tc mb8 fu">
                    <div className="tag" style={{ borderColor: "rgba(255,69,96,.35)", background: "rgba(255,69,96,.08)", color: "#ff4560" }}>ADMIN CONTROL PANEL</div>
                    <h1 className="orb" style={{ fontSize: "1.9rem", fontWeight: 900, color: "#ff4560", letterSpacing: "2px", marginTop: "1rem" }}>QUIZ MANAGER</h1>
                    <p className="dim" style={{ fontSize: "11px", marginTop: "6px" }}>Room: <strong className="orb" style={{ color: "#00c8ff", letterSpacing: "3px" }}>TECH2026</strong> &nbsp;|&nbsp; Admin: <strong className="orb" style={{ color: "#ff4560", letterSpacing: "3px" }}>ADMIN2026</strong></p>
                </div>
                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: "1rem", marginBottom: "1.5rem" }}>
                    {[{ icon: "👥", l: "PARTICIPANTS", v: realPlayers.length }, { icon: "🔑", l: "ROOM CODE", v: "TECH2026" }, { icon: "🏆", l: "ROUNDS", v: 3 }].map((s, i) => (
                        <div key={i} className={`card csm tc fu${i + 1}`}>
                            <div style={{ fontSize: "1.6rem", marginBottom: "5px" }}>{s.icon}</div>
                            <div className="orb cyan" style={{ fontSize: "1.2rem", fontWeight: 700 }}>{s.v}</div>
                            <div className="lbl tc" style={{ marginTop: "3px", marginBottom: 0 }}>{s.l}</div>
                        </div>
                    ))}
                </div>
                <div className="card mb4 fu1">
                    <h3 className="lbl mb4">REGISTERED PARTICIPANTS ({realPlayers.length})</h3>
                    <div className="col g2">
                        {realPlayers.length > 0 ? realPlayers.map((n, i) => (
                            <div key={i} className="lr" style={{ padding: "8px 12px" }}>
                                <div className="orb" style={{ width: 24, fontSize: "10px", color: "rgba(226,232,240,.3)" }}>{i + 1}</div>
                                <span style={{ flex: 1, fontSize: "12px", color: "#00c8ff" }}>{n}</span>
                                <div style={{ width: 7, height: 7, borderRadius: "50%", background: "#00ff9f", boxShadow: "0 0 5px #00ff9f" }} />
                            </div>
                        )) : (
                            <div className="lr" style={{ padding: "8px 12px", opacity: 0.5 }}>
                                <span style={{ fontSize: "12px", color: "#e2e8f0", fontStyle: "italic" }}>Waiting for students to connect...</span>
                            </div>
                        )}
                    </div>
                </div>
                <div className="col g3 fu2">
                    {[
                        { r: 1, l: "START ROUND 1", sub: "15 questions · Image Identification · 15s each", cls: "bp" },
                        { r: 2, l: "START ROUND 2", sub: "10 questions · Technical MCQ · 15s each", cls: "bg" },
                        { r: 3, l: "START FINAL ROUND", sub: "10 questions · Advanced MCQ · 15s each", cls: "bd" },
                    ].map(({ r, l, sub, cls }) => (
                        <div key={r} className="card csm" style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1rem", flexWrap: "wrap" }}>
                            <div>
                                <div className={`rb r${r} mb2`}>ROUND {r}</div>
                                <div style={{ fontSize: "11px", color: "rgba(226,232,240,.4)", marginTop: "3px" }}>{sub}</div>
                            </div>
                            <button className={`btn ${cls}`} style={{ flexShrink: 0 }} onClick={() => startRound(r)}>{l}</button>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );

    // ── ADMIN MONITORING ────────────────────────────────────────────────────────
    if (screen === "admin-monitoring") return (
        <div className="tq center full p4 z1">
            <div className="scan" />
            <div className="apill">ADMIN VIEW</div>
            <div className="z1 mmd wf tc fu" style={{ width: "100%" }}>
                <div className="card col g5" style={{ padding: "3rem 2rem", alignItems: "center" }}>
                    <div style={{ fontSize: "3rem", animation: "pulse 2s infinite" }}>▶️</div>
                    <div>
                        <h2 className="orb cyan" style={{ fontSize: "1.4rem", letterSpacing: "3px", marginBottom: "6px" }}>ROUND {round} LIVE</h2>
                        <p style={{ color: "rgba(226,232,240,.5)", fontSize: "13px" }}>Students are currently taking the quiz.</p>
                    </div>
                    <div style={{ background: "rgba(0,200,255,.05)", border: "1px solid rgba(0,200,255,.2)", borderRadius: 10, padding: "1.5rem 2rem", width: "100%" }}>
                        <div className="lbl tc mb2">SUBMISSIONS RECEIVED</div>
                        <div className="orb cyan" style={{ fontSize: "2.5rem", fontWeight: 900, lineHeight: 1 }}>{lb.length} <span style={{fontSize: "1.1rem", color: "rgba(226,232,240,.3)"}}>/ {realPlayers.length}</span></div>
                    </div>
                    <button className="btn bp wf mt4" style={{ padding: "16px", fontSize: "13px" }} onClick={() => {
                        const all = [...lb].sort((a, b) => b.score - a.score);
                        setLb(all);
                        setAdvSel(new Set(all.map(p => p.name)));
                        setScreen("leaderboard");
                    }}>
                        STOP ROUND & FORM LEADERBOARD →
                    </button>
                </div>
            </div>
        </div>
    );

    // ── QUIZ ──────────────────────────────────────────────────────────────────
    if (screen === "quiz") {
        if (round === 3) {
            return <Round3View player={player} onFinish={(r3score) => {
                setLastRoundScore(r3score);
                setTotalScore(t => t + r3score);
                new BroadcastChannel('quiz_sync').postMessage({ action: "SUBMIT_SCORE", payload: { player, score: r3score } });
                setRevealed(false);
                setScreen("waiting-results");
            }} />;
        }
        if (!q) return <div className="tq center full"><div className="orb cyan">Loading...</div></div>;
        if (round === 1) {
            return <Round1View q={q} qIdx={qIdx} totalQs={qs.length} timeLeft={timeLeft} options={shuffledOpts} selected={selected} locked={locked} onAnswer={answer} onFinish={finishRound} />;
        }
        if (round === 2) {
            return <Round2View q={q} qIdx={qIdx} totalQs={qs.length} timeLeft={timeLeft} options={shuffledOpts} selected={selected} locked={locked} onAnswer={answer} onFinish={finishRound} />;
        }
    }

    // ── WAITING RESULTS (student post-quiz) ───────────────────────────────────
    if (screen === "waiting-results") {
        return (
            <div className="tq center full p4">
                <div className="scan" />
                <div className="z1 mmd wf tc fu" style={{ width: "100%" }}>
                    <div className="card col g5" style={{ padding: "2.5rem 2rem", alignItems: "center" }}>
                        <div style={{ fontSize: "3rem", animation: "pulse 2s infinite" }}>⏳</div>
                        <div>
                            <h2 className="orb cyan" style={{ fontSize: "1.1rem", letterSpacing: "3px", marginBottom: "6px" }}>ROUND {round} COMPLETE</h2>
                            <p style={{ color: "rgba(226,232,240,.5)", fontSize: "13px" }}>Well done, <span className="cyan" style={{ fontWeight: 700 }}>{player}</span>!</p>
                        </div>
                        <div style={{ background: "rgba(0,200,255,.05)", border: "1px solid rgba(0,200,255,.2)", borderRadius: 10, padding: "1.25rem 2rem", width: "100%" }}>
                            <div className="lbl tc mb2">YOUR SCORE THIS ROUND</div>
                            <div className="orb cyan" style={{ fontSize: "2.4rem", fontWeight: 900, lineHeight: 1 }}>{lastRoundScore}</div>
                            <div className="dim" style={{ fontSize: "11px", marginTop: "4px" }}>points</div>
                            <div style={{ marginTop: "12px", paddingTop: "12px", borderTop: "1px solid rgba(0,200,255,.15)" }}>
                                <div className="lbl tc mb2" style={{ marginBottom: "4px" }}>TOTAL SCORE</div>
                                <div className="orb" style={{ fontSize: "1.5rem", fontWeight: 700, color: "#a78bfa" }}>{totalScore}</div>
                            </div>
                        </div>
                        <div style={{ background: "rgba(251,191,36,.05)", border: "1px solid rgba(251,191,36,.2)", borderRadius: 8, padding: "12px 18px", width: "100%" }}>
                            <p style={{ color: "#fbbf24", fontSize: "12px", lineHeight: 1.6 }}>
                                🔒 Results are being reviewed by the admin.<br />
                                <span className="dim" style={{ fontSize: "11px" }}>Please wait — the admin will announce who advances.</span>
                            </p>
                        </div>
                        <div className="dim mt4" style={{ fontSize: "11px", animation: "pulse 2s infinite" }}>Waiting for admin decision…</div>
                        <div style={{ marginTop: "1rem" }}>
                            <button className="btn bg" onClick={reset}>← BACK TO MAIN MENU</button>
                        </div>
                        {revealed && <div className="fi grn" style={{ fontSize: "13px" }}>Decision received! Redirecting…</div>}
                    </div>
                </div>
            </div>
        );
    }

    // ── LEADERBOARD (admin only) ──────────────────────────────────────────────
    if (screen === "leaderboard") {
        const me = lb.find(p => p.isMe);
        const myRank = lb.findIndex(p => p.isMe) + 1;
        const maxScore = qs.length * 10;
        const rCls = round === 1 ? "r1" : round === 2 ? "r2" : "r3";
        const rLabel = round === 1 ? "ROUND 1 COMPLETE" : round === 2 ? "ROUND 2 COMPLETE" : "FINAL ROUND COMPLETE";
        return (
            <div className="tq p4 z1" style={{ paddingTop: "2rem", paddingBottom: "3rem" }}>
                <div className="scan" />
                <div className="apill">ADMIN VIEW</div>
                <div className="m2xl mx">
                    <div className="tc mb8 fu">
                        <div className={`rb ${rCls} mb3`}>{rLabel}</div>
                        <h1 className="orb" style={{ fontSize: "2rem", fontWeight: 900, color: "#00c8ff", textShadow: "0 0 28px rgba(0,200,255,.4)", letterSpacing: "3px" }}>LEADERBOARD</h1>
                        <p className="dim" style={{ fontSize: "12px", marginTop: "5px" }}>Admin view · {lb.length} participants</p>
                    </div>
                    {lb.length >= 3 && (
                        <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "center", gap: ".6rem", marginBottom: "1.5rem", height: 120 }}>
                            {[lb[1], lb[0], lb[2]].map((p, i) => {
                                if (!p) return null;
                                const ht = ["80px", "120px", "60px"][i];
                                const col = ["#94a3b8", "#fbbf24", "#cd7f32"][i];
                                const med = ["🥈", "🥇", "🥉"][i];
                                const rgb = i === 1 ? "251,191,36" : i === 0 ? "148,163,184" : "205,127,50";
                                return (
                                    <div key={i} className="col tc" style={{ alignItems: "center", flex: 1, maxWidth: 110 }}>
                                        <div style={{ fontSize: i === 1 ? "1.3rem" : "1rem", marginBottom: 3 }}>{med}</div>
                                        <div style={{ fontSize: "10px", color: "rgba(226,232,240,.5)", marginBottom: 3, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", maxWidth: "100%", padding: "0 3px" }}>{p.name}</div>
                                        <div style={{ width: "100%", height: ht, background: `rgba(${rgb},.1)`, border: `1px solid rgba(${rgb},.3)`, borderRadius: "5px 5px 0 0", display: "flex", alignItems: "center", justifyContent: "center" }}>
                                            <span className="orb" style={{ color: col, fontWeight: 700 }}>{p.score}</span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                    <div className="card mb5 fu1">
                        <div className="col g2">
                            {lb.map((p, i) => (
                                <div key={i} className={`lr ${p.isMe ? "me" : ""} ${i === 0 ? "gr" : ""} fu`} style={{ animationDelay: `${i * .04}s` }}>
                                    <div className="orb" style={{ width: 26, textAlign: "center", fontSize: "12px", fontWeight: 700, color: i === 0 ? "#fbbf24" : i === 1 ? "#94a3b8" : i === 2 ? "#cd7f32" : "rgba(226,232,240,.25)" }}>
                                        {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : i + 1}
                                    </div>
                                    <div style={{ flex: 1, overflow: "hidden" }}>
                                        <div style={{ fontSize: "13px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap", color: p.isMe ? "#00c8ff" : "#e2e8f0" }}>{p.name}</div>
                                        <div className="pw mt2" style={{ height: 3 }}><div className="pf" style={{ width: `${Math.min(100, (p.score / maxScore) * 100)}%` }} /></div>
                                    </div>
                                    <div className="orb" style={{ fontSize: "14px", fontWeight: 700, minWidth: 38, textAlign: "right", color: p.isMe ? "#00c8ff" : "#e2e8f0" }}>{p.score}</div>
                                </div>
                            ))}
                        </div>
                    </div>
                    {round < 3 && (
                        <div className="card mb4 fu2">
                            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "1rem", flexWrap: "wrap", gap: "8px" }}>
                                <h3 className="lbl" style={{ marginBottom: 0 }}>SELECT WHO ADVANCES TO ROUND {round + 1}</h3>
                                <div className="dim" style={{ fontSize: "11px" }}>{advSel.size} selected</div>
                            </div>
                            <div className="col g2 mb4">
                                {lb.map((p, i) => (
                                    <div key={i} onClick={() => { const s = new Set(advSel); s.has(p.name) ? s.delete(p.name) : s.add(p.name); setAdvSel(s); }}
                                        style={{ display: "flex", alignItems: "center", gap: "10px", padding: "8px 10px", borderRadius: 6, background: advSel.has(p.name) ? "rgba(0,200,255,.05)" : "transparent", cursor: "pointer", transition: "all .15s" }}>
                                        <div className={`chk ${advSel.has(p.name) ? "on" : ""}`}>{advSel.has(p.name) && "✓"}</div>
                                        <span style={{ flex: 1, fontSize: "12px", color: p.isMe ? "#00c8ff" : "#e2e8f0" }}>{p.name}</span>
                                        <span className="orb dim" style={{ fontSize: "11px" }}>{p.score} pts</span>
                                    </div>
                                ))}
                            </div>
                            <button className="btn bp wf" onClick={doAdvance}>ADVANCE SELECTED → ROUND {round + 1}</button>
                        </div>
                    )}
                    {round === 3 && <button className="btn bs wf fu2" onClick={() => setScreen("final")}>🏆 VIEW FINAL RESULTS</button>}
                </div>
            </div>
        );
    }

    // ── ROUND INTRO ───────────────────────────────────────────────────────────
    if (screen === "round-intro") {
        const info = { 2: { l: "ROUND 2", sub: "Technical MCQ", col: "#a78bfa", cls: "r2", e: "🧠" }, 3: { l: "FINAL ROUND", sub: "Advanced Technical MCQ", col: "#fbbf24", cls: "r3", e: "🏆" } }[round];
        return (
            <div className="tq center full p4">
                <div className="scan" />
                <div className="z1 mmd wf tc pop" style={{ width: "100%" }}>
                    <div className="card col g5" style={{ padding: "3rem 2rem", alignItems: "center" }}>
                        <div style={{ fontSize: "3.5rem" }}>{info.e}</div>
                        <div>
                            <div className={`rb ${info.cls} mb3`}>{info.l}</div>
                            <h2 className="orb" style={{ fontSize: "1.3rem", color: info.col, letterSpacing: "2px", marginBottom: "8px" }}>{info.sub}</h2>
                            <p className="dim" style={{ fontSize: "13px" }}>10 Questions · 15 seconds each</p>
                        </div>
                        <div style={{ background: "rgba(0,200,255,.05)", border: "1px solid rgba(0,200,255,.15)", borderRadius: 8, padding: "12px 18px", width: "100%" }}>
                            <p style={{ color: "#00c8ff", fontSize: "13px" }}>🎯 You advanced from Round {round - 1}!</p>
                        </div>
                        <button className="btn bp" onClick={() => startRound(round)}>BEGIN ROUND →</button>
                    </div>
                </div>
            </div>
        );
    }

    // ── ELIMINATED ────────────────────────────────────────────────────────────
    if (screen === "eliminated") return (
        <div className="tq center full p4">
            <div className="scan" />
            <div className="z1 mmd wf tc pop" style={{ width: "100%" }}>
                <div className="card col g5" style={{ padding: "3rem 2rem", alignItems: "center" }}>
                    <div style={{ fontSize: "3.5rem" }}>😔</div>
                    <div>
                        <h2 className="orb red" style={{ fontSize: "1.4rem", letterSpacing: "2px", marginBottom: "8px" }}>ELIMINATED</h2>
                        <p className="dim" style={{ fontSize: "14px" }}>You didn't make the cut for Round {round + 1}</p>
                    </div>
                    <div style={{ background: "rgba(255,69,96,.05)", border: "1px solid rgba(255,69,96,.15)", borderRadius: 8, padding: "18px 24px", width: "100%", textAlign: "center" }}>
                        <div className="orb red" style={{ fontSize: "2rem", marginBottom: "3px" }}>{totalScore}</div>
                        <div className="lbl tc" style={{ marginBottom: 0 }}>TOTAL SCORE</div>
                    </div>
                    <p className="dim" style={{ fontSize: "13px" }}>Great effort, <strong style={{ color: "#e2e8f0" }}>{player}</strong>!</p>
                    <button className="btn bg" onClick={reset}>PLAY AGAIN</button>
                </div>
            </div>
        </div>
    );

    // ── FINAL ─────────────────────────────────────────────────────────────────
    if (screen === "final") {
        const winner = lb[0];
        return (
            <div className="tq p4 z1" style={{ paddingTop: "2rem", paddingBottom: "3rem" }}>
                <div className="scan" />
                <div className="m2xl mx tc">
                    <div className="fu mb8">
                        <div style={{ fontSize: "4.5rem", marginBottom: "1rem", display: "inline-block", animation: "pulse 1.5s infinite" }}>🏆</div>
                        <h1 className="orb" style={{ fontSize: "2rem", fontWeight: 900, color: "#fbbf24", letterSpacing: "3px", textShadow: "0 0 40px rgba(251,191,36,.6)" }}>QUIZ CHAMPION!</h1>
                        <p className="dim" style={{ marginTop: "6px", fontSize: "12px" }}>College Symposium 2026 · Tech Quiz Finals</p>
                    </div>
                    <div className="card mb5 fu1" style={{ padding: "2.5rem", borderColor: "rgba(251,191,36,.3)", background: "rgba(251,191,36,.04)" }}>
                        <div style={{ fontSize: "10px", color: "#fbbf24", letterSpacing: "3px", fontFamily: "Orbitron", marginBottom: "10px" }}>🥇 CHAMPION</div>
                        <div className="orb" style={{ fontSize: "1.6rem", fontWeight: 700, color: "#fbbf24", marginBottom: "5px" }}>{winner?.name}</div>
                        <span className="orb" style={{ fontSize: "2.2rem", color: "#fbbf24", fontWeight: 700 }}>{winner?.score}</span>
                        <span className="orb" style={{ fontSize: ".9rem", color: "rgba(251,191,36,.5)", marginLeft: "6px" }}>pts</span>
                    </div>
                    <div className="card fu2">
                        <h3 className="lbl mb4">FINAL STANDINGS</h3>
                        <div className="col g2">
                            {lb.map((p, i) => (
                                <div key={i} className={`lr ${p.isMe ? "me" : ""} ${i === 0 ? "gr" : ""}`}>
                                    <div className="orb" style={{ width: 26, textAlign: "center", fontSize: "12px", color: i === 0 ? "#fbbf24" : i === 1 ? "#94a3b8" : i === 2 ? "#cd7f32" : "rgba(226,232,240,.25)" }}>
                                        {i === 0 ? "🥇" : i === 1 ? "🥈" : i === 2 ? "🥉" : i + 1}
                                    </div>
                                    <span style={{ flex: 1, textAlign: "left", fontSize: "13px", color: p.isMe ? "#00c8ff" : "#e2e8f0" }}>{p.name}</span>
                                    <span className="orb" style={{ fontSize: "13px", fontWeight: 700, color: p.isMe ? "#00c8ff" : "#e2e8f0" }}>{p.score}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                    <button className="btn bg mt6" onClick={reset}>PLAY AGAIN</button>
                </div>
            </div>
        );
    }

    return null;
}
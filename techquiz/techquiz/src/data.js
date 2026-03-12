// ─── ROUND 1: Image Identification (15 questions, 15s each) ───────────────────
export const ROUND1 = [
  {
    visual: "🐍",
    cat: "IDENTIFY THE LANGUAGE",
    q: "Which programming language uses a snake as its mascot?",
    opts: ["Java", "Python", "Ruby", "Perl"],
    ans: 1,
  },
  {
    visual: "⚛️",
    cat: "IDENTIFY THE LIBRARY",
    q: "This atom symbol represents which JavaScript library?",
    opts: ["Vue.js", "Angular", "React", "Svelte"],
    ans: 2,
  },
  {
    visual: "🐋",
    cat: "IDENTIFY THE TOOL",
    q: "A whale carrying containers — logo of which platform?",
    opts: ["Kubernetes", "Docker", "Vagrant", "Podman"],
    ans: 1,
  },
  {
    visual: "🦊",
    cat: "IDENTIFY THE BROWSER",
    q: "Which web browser uses a fox wrapping the globe?",
    opts: ["Chrome", "Safari", "Firefox", "Brave"],
    ans: 2,
  },
  {
    visual: "🐙",
    cat: "IDENTIFY THE PLATFORM",
    q: "An octopus (Octocat) — which code hosting platform?",
    opts: ["GitLab", "Bitbucket", "GitHub", "Azure DevOps"],
    ans: 2,
  },
  {
    visual: "☕",
    cat: "IDENTIFY THE LANGUAGE",
    q: "A steaming cup of coffee — which programming language?",
    opts: ["Kotlin", "Scala", "Java", "Groovy"],
    ans: 2,
  },
  {
    visual: "🦀",
    cat: "IDENTIFY THE LANGUAGE",
    q: "A crab mascot — which systems programming language?",
    opts: ["Go", "Rust", "C++", "Zig"],
    ans: 1,
  },
  {
    visual: "🐘",
    cat: "IDENTIFY THE DATABASE",
    q: "An elephant — which open-source relational database?",
    opts: ["MySQL", "Oracle", "PostgreSQL", "MariaDB"],
    ans: 2,
  },
  {
    visual: "🔥",
    cat: "IDENTIFY THE PLATFORM",
    q: "A flame in the logo — which Google real-time database?",
    opts: ["Supabase", "MongoDB", "Firebase", "DynamoDB"],
    ans: 2,
  },
  {
    visual: "🐻",
    cat: "IDENTIFY THE LIBRARY",
    q: "A bear mascot — which React state management library?",
    opts: ["Redux", "MobX", "Zustand", "Jotai"],
    ans: 2,
  },
  {
    visual: "⚡",
    cat: "IDENTIFY THE BUILD TOOL",
    q: "A lightning bolt — which blazing-fast JS build tool?",
    opts: ["Webpack", "Rollup", "Parcel", "Vite"],
    ans: 3,
  },
  {
    visual: "🌊",
    cat: "IDENTIFY THE FRAMEWORK",
    q: "Wind/wave aesthetics — which utility-first CSS framework?",
    opts: ["Bootstrap", "Tailwind CSS", "Bulma", "Foundation"],
    ans: 1,
  },
  {
    visual: "🟨",
    cat: "IDENTIFY THE LANGUAGE",
    q: "A yellow square — which scripting language powers the web?",
    opts: ["TypeScript", "JavaScript", "CoffeeScript", "Dart"],
    ans: 1,
  },
  {
    visual: "🔵",
    cat: "IDENTIFY THE LANGUAGE",
    q: "A stylized 'T' on blue — which typed superset of JavaScript?",
    opts: ["TypeScript", "Dart", "Flow", "ReasonML"],
    ans: 0,
  },
  {
    visual: "🐳",
    cat: "IDENTIFY THE PLATFORM",
    q: "A ship's steering wheel — which container orchestration tool?",
    opts: ["Docker Swarm", "Nomad", "Kubernetes", "Mesos"],
    ans: 2,
  },
];

// ─── ROUND 2: Technical MCQ (10 questions, 15s each) ──────────────────────────
export const ROUND2 = [
  {
    q: "What does CPU stand for?",
    opts: ["Central Processing Unit", "Computer Personal Unit", "Core Processing Utility", "Central Program Unit"],
    ans: 0,
  },
  {
    q: "Which data structure uses LIFO (Last In, First Out)?",
    opts: ["Queue", "Stack", "Heap", "Linked List"],
    ans: 1,
  },
  {
    q: "What is the time complexity of binary search?",
    opts: ["O(n)", "O(n²)", "O(log n)", "O(1)"],
    ans: 2,
  },
  {
    q: "Which protocol transfers files securely over SSH?",
    opts: ["FTP", "SFTP", "HTTP", "SMTP"],
    ans: 1,
  },
  {
    q: "In OOP, what is encapsulation?",
    opts: ["Inheriting from parent class", "Bundling data and methods together", "Creating multiple instances", "Overriding parent methods"],
    ans: 1,
  },
  {
    q: "Which sorting algorithm guarantees O(n log n) worst case?",
    opts: ["Bubble Sort", "Insertion Sort", "Quick Sort", "Merge Sort"],
    ans: 3,
  },
  {
    q: "What does DNS stand for?",
    opts: ["Dynamic Network System", "Domain Name System", "Data Network Service", "Distributed Name Server"],
    ans: 1,
  },
  {
    q: "Which OSI layer handles routing of packets?",
    opts: ["Data Link", "Transport", "Network", "Session"],
    ans: 2,
  },
  {
    q: "What is the base of the hexadecimal number system?",
    opts: ["8", "10", "16", "32"],
    ans: 2,
  },
  {
    q: "What does API stand for?",
    opts: ["Application Programming Interface", "Applied Protocol Integration", "Automated Process Interface", "Application Proxy Integration"],
    ans: 0,
  },
];

// ─── ROUND 3: Final Advanced MCQ (10 questions, 15s each) ─────────────────────
export const ROUND3 = [
  {
    q: "What is a deadlock in operating systems?",
    opts: ["Two processes fight for CPU", "Two processes wait for each other indefinitely", "Memory overflows", "A process crashes"],
    ans: 1,
  },
  {
    q: "Which HTTP method is both idempotent AND safe?",
    opts: ["POST", "PUT", "DELETE", "GET"],
    ans: 3,
  },
  {
    q: "In SQL, what does the 'A' in ACID stand for?",
    opts: ["Array", "Atomicity", "Authentication", "Aggregation"],
    ans: 1,
  },
  {
    q: "What is a closure in programming?",
    opts: ["A way to terminate programs", "A function with access to outer scope variables", "A type of loop", "A design pattern"],
    ans: 1,
  },
  {
    q: "Which data structure is used in BFS graph traversal?",
    opts: ["Stack", "Queue", "Priority Queue", "Binary Tree"],
    ans: 1,
  },
  {
    q: "What does polymorphism mean in OOP?",
    opts: ["Hiding implementation", "Multiple inheritance", "Same interface, different behaviors", "Creating objects"],
    ans: 2,
  },
  {
    q: "What distinguishes TCP from UDP?",
    opts: ["TCP is faster", "TCP is reliable and connection-based", "UDP is connection-based", "They are identical"],
    ans: 1,
  },
  {
    q: "Which design pattern ensures only one instance of a class?",
    opts: ["Factory", "Observer", "Singleton", "Strategy"],
    ans: 2,
  },
  {
    q: "What does REST stand for in web APIs?",
    opts: ["Remote Execution State Transfer", "Representational State Transfer", "Reliable Event State Technology", "Resource Endpoint Standard Transfer"],
    ans: 1,
  },
  {
    q: "What is the purpose of a foreign key in SQL?",
    opts: ["Speed up queries", "Enforce referential integrity", "Encrypt data", "Index a column"],
    ans: 1,
  },
];

// ─── DEMO BOTS (simulate other participants) ──────────────────────────────────
export const BOTS = [
  { name: "Arjun Kumar",   skill: 0.87 },
  { name: "Priya Sharma",  skill: 0.73 },
  { name: "Rahul Patel",   skill: 0.80 },
  { name: "Sneha Nair",    skill: 0.67 },
  { name: "Vikram Singh",  skill: 0.75 },
  { name: "Ananya Raj",    skill: 0.85 },
  { name: "Karthik M",     skill: 0.60 },
  { name: "Deepa Venkat",  skill: 0.55 },
];

export const ROOM_CODE  = "TECH2024";
export const ADMIN_CODE = "ADMIN2024";
export const Q_TIME     = 15;

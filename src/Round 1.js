import React, { useState, useEffect } from 'react';
import { Clock, Trophy, ChevronRight, Play, AlertCircle, CheckCircle2, RotateCcw } from 'lucide-react';

// --- QUESTION DATA ---
// 15 "Tech Connect" Questions using actual generated images
const QUESTIONS = [
    {
        id: 1,
        images: [
            'https://image.pollinations.ai/prompt/a%20green%20snake?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/a%20modern%20laptop?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/computer%20code%20on%20screen?width=300&height=300&nologo=true'
        ],
        answers: ['python'], options: ['Python', 'Anaconda', 'JavaScript', 'C'], hint: 'A popular programming language'
    },
    {
        id: 2,
        images: [
            'https://image.pollinations.ai/prompt/a%20blue%20whale%20in%20ocean?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/a%20shipping%20container?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/a%20large%20cargo%20ship?width=300&height=300&nologo=true'
        ],
        answers: ['docker'], options: ['Docker', 'Kubernetes', 'Vagrant', 'Podman'], hint: 'Containerization platform'
    },
    {
        id: 3,
        images: [
            'https://image.pollinations.ai/prompt/an%20elephant?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/database%20server%20racks?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/a%20magnifying%20glass?width=300&height=300&nologo=true'
        ],
        answers: ['postgresql', 'postgres'], options: ['PostgreSQL', 'MySQL', 'MongoDB', 'Oracle'], hint: 'Advanced open source relational database'
    },
    {
        id: 4,
        images: [
            'https://image.pollinations.ai/prompt/a%20crab%20on%20sand?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/mechanical%20gears?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/a%20rocket%20launching?width=300&height=300&nologo=true'
        ],
        answers: ['rust'], options: ['Rust', 'C++', 'Go', 'Carbon'], hint: 'Memory-safe systems programming language'
    },
    {
        id: 5,
        images: [
            'https://image.pollinations.ai/prompt/ship%20steering%20wheel?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/cargo%20ship%20at%20sea?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/stack%20of%20shipping%20containers?width=300&height=300&nologo=true'
        ],
        answers: ['kubernetes', 'k8s'], options: ['Kubernetes', 'Docker Swarm', 'Mesos', 'Nomad'], hint: 'Container orchestration system'
    },
    {
        id: 6,
        images: [
            'https://image.pollinations.ai/prompt/planet%20earth%20from%20space?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/building%20under%20construction?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/fluffy%20clouds?width=300&height=300&nologo=true'
        ],
        answers: ['terraform'], options: ['Terraform', 'CloudFormation', 'Ansible', 'Pulumi'], hint: 'Infrastructure as Code tool'
    },
    {
        id: 7,
        images: [
            'https://image.pollinations.ai/prompt/a%20formal%20butler%20serving?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/metal%20cogs%20and%20gears?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/refresh%20arrows%20symbol?width=300&height=300&nologo=true'
        ],
        answers: ['jenkins'], options: ['Jenkins', 'TravisCI', 'CircleCI', 'Bamboo'], hint: 'Open source automation server (CI/CD)'
    },
    {
        id: 8,
        images: [
            'https://image.pollinations.ai/prompt/submarine%20radar%20screen?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/audio%20speaker?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/a%20bug%20insect?width=300&height=300&nologo=true'
        ],
        answers: ['sonarqube', 'sonar'], options: ['SonarQube', 'ESLint', 'Prettier', 'Datadog'], hint: 'Continuous inspection of code quality'
    },
    {
        id: 9,
        images: [
            'https://image.pollinations.ai/prompt/a%20toy%20yellow%20elephant?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/yellow%20color%20background?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/server%20rack%20database?width=300&height=300&nologo=true'
        ],
        answers: ['hadoop'], options: ['Hadoop', 'Spark', 'Kafka', 'Hive'], hint: 'Big data framework'
    },
    {
        id: 10,
        images: [
            'https://image.pollinations.ai/prompt/a%20single%20green%20leaf?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/data%20storage%20servers?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/a%20text%20document?width=300&height=300&nologo=true'
        ],
        answers: ['mongodb', 'mongo'], options: ['MongoDB', 'CouchDB', 'Cassandra', 'Redis'], hint: 'NoSQL database'
    },
    {
        id: 11,
        images: [
            'https://image.pollinations.ai/prompt/a%20shiny%20red%20ruby%20gemstone?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/a%20steam%20train?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/train%20tracks%20railway?width=300&height=300&nologo=true'
        ],
        answers: ['ruby on rails', 'rails', 'rubyonrails'], options: ['Ruby on Rails', 'Django', 'Laravel', 'Express'], hint: 'Web application framework'
    },
    {
        id: 12,
        images: [
            'https://image.pollinations.ai/prompt/a%20cute%20gopher%20animal?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/a%20lightning%20bolt?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/programming%20code%20on%20monitor?width=300&height=300&nologo=true'
        ],
        answers: ['golang', 'go'], options: ['Golang', 'Erlang', 'Elixir', 'Rust'], hint: 'Language designed by Google'
    },
    {
        id: 13,
        images: [
            'https://image.pollinations.ai/prompt/a%20spider%20web?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/a%20large%20spider?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/magnifying%20glass%20searching?width=300&height=300&nologo=true'
        ],
        answers: ['web crawler', 'crawler', 'scrapy'], options: ['Web Crawler', 'Load Balancer', 'Firewall', 'Proxy'], hint: 'Internet bot that systematically browses'
    },
    {
        id: 14,
        images: [
            'https://image.pollinations.ai/prompt/a%20fluffy%20blue%20cloud?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/lightning%20storm?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/business%20sales%20chart?width=300&height=300&nologo=true'
        ],
        answers: ['salesforce'], options: ['Salesforce', 'HubSpot', 'Zoho', 'SAP'], hint: 'Cloud-based CRM software'
    },
    {
        id: 15,
        images: [
            'https://image.pollinations.ai/prompt/the%20letter%20A%20in%20red%20color?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/a%20protective%20shield?width=300&height=300&nologo=true',
            'https://image.pollinations.ai/prompt/web%20browser%20window?width=300&height=300&nologo=true'
        ],
        answers: ['angular', 'angularjs'], options: ['Angular', 'React', 'Vue', 'Svelte'], hint: 'Web framework by Google'
    }
];

const TIME_PER_QUESTION = 30;

export default function App() {
    const [gameState, setGameState] = useState('start'); // start, playing, result
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [timeLeft, setTimeLeft] = useState(TIME_PER_QUESTION);
    const [score, setScore] = useState(0);
    const [shuffledOptions, setShuffledOptions] = useState([]);

    const currentQuestion = QUESTIONS[currentQuestionIndex];

    // Shuffle options when question changes
    useEffect(() => {
        if (gameState === 'playing') {
            const opts = [...QUESTIONS[currentQuestionIndex].options];
            setShuffledOptions(opts.sort(() => Math.random() - 0.5));
        }
    }, [currentQuestionIndex, gameState]);

    // Timer Logic
    useEffect(() => {
        let timer;
        if (gameState === 'playing' && timeLeft > 0) {
            timer = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0 && gameState === 'playing') {
            advanceQuestion();
        }
        return () => clearInterval(timer);
    }, [gameState, timeLeft]);

    const handleOptionClick = (option) => {
        const normalizedOption = option.toLowerCase();
        const isCorrect = currentQuestion.answers.some(ans => normalizedOption === ans);

        if (isCorrect) {
            setScore(prev => prev + 5); // 5 points per correct answer
        }
        advanceQuestion();
    };

    const advanceQuestion = () => {
        if (currentQuestionIndex < QUESTIONS.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setTimeLeft(TIME_PER_QUESTION);
        } else {
            setGameState('result');
        }
    };

    const startGame = () => {
        setGameState('playing');
        setCurrentQuestionIndex(0);
        setScore(0);
        setTimeLeft(TIME_PER_QUESTION);
    };

    // UI Helpers
    const getTimerColor = () => {
        if (timeLeft > 15) return 'bg-cyan-400';
        if (timeLeft > 5) return 'bg-yellow-400';
        return 'bg-red-500 animate-pulse';
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500/30 flex flex-col">
            {/* Header */}
            <header className="border-b border-slate-800 bg-slate-900/50 p-4 sticky top-0 z-10 backdrop-blur-sm">
                <div className="max-w-4xl mx-auto flex items-center justify-between">
                    <div className="flex items-center gap-2">
                        <div className="bg-cyan-500/20 p-2 rounded-lg border border-cyan-500/30">
                            <ChevronRight className="w-5 h-5 text-cyan-400" />
                        </div>
                        <div>
                            <h1 className="font-bold text-xl tracking-wider text-slate-100 uppercase">Tech Quiz</h1>
                            <p className="text-xs text-cyan-400 tracking-widest uppercase">Round 1</p>
                        </div>
                    </div>
                </div>
            </header>

            {/* Main Content Area */}
            <main className="flex-1 flex flex-col items-center justify-center p-4">

                {/* START SCREEN */}
                {gameState === 'start' && (
                    <div className="max-w-2xl w-full bg-slate-900 border border-slate-800 rounded-2xl p-8 md:p-12 text-center shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-cyan-500 via-blue-500 to-purple-500"></div>
                        <h2 className="text-4xl md:text-5xl font-extrabold mb-6 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                            TECH CONNECT
                        </h2>
                        <p className="text-slate-400 text-lg mb-8 max-w-lg mx-auto leading-relaxed">
                            Decode the tech term by connecting the three visual clues. You have strictly <span className="text-cyan-400 font-bold">30 seconds</span> per question.
                            Only the sharpest minds will survive all 15 questions!
                        </p>

                        <div className="grid grid-cols-3 gap-4 mb-8 opacity-80">
                            <img src="https://image.pollinations.ai/prompt/a%20green%20snake?width=300&height=300&nologo=true" alt="Snake" className="rounded-xl shadow-inner w-full aspect-square object-cover border border-slate-700" />
                            <img src="https://image.pollinations.ai/prompt/a%20modern%20laptop?width=300&height=300&nologo=true" alt="Laptop" className="rounded-xl shadow-inner w-full aspect-square object-cover border border-slate-700" />
                            <img src="https://image.pollinations.ai/prompt/computer%20code%20on%20screen?width=300&height=300&nologo=true" alt="Script" className="rounded-xl shadow-inner w-full aspect-square object-cover border border-slate-700" />
                        </div>

                        <button
                            onClick={startGame}
                            className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 bg-cyan-600 hover:bg-cyan-500 text-white font-bold rounded-full transition-all duration-300 hover:shadow-[0_0_30px_-5px_rgba(6,182,212,0.5)] active:scale-95 overflow-hidden"
                        >
                            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                            <Play className="w-5 h-5 fill-current relative z-10" />
                            <span className="relative z-10">START QUIZ</span>
                        </button>
                    </div>
                )}

                {/* PLAYING SCREEN */}
                {gameState === 'playing' && (
                    <div className="max-w-4xl w-full flex flex-col items-center">

                        {/* Top Status Bar */}
                        <div className="w-full flex justify-between items-end mb-4 px-2">
                            <div className="text-slate-400 font-medium">
                                Question <span className="text-cyan-400 text-xl font-bold">{currentQuestionIndex + 1}</span> / {QUESTIONS.length}
                            </div>

                            {/* Timer */}
                            <div className="flex flex-col items-end gap-1">
                                <div className={`flex items-center gap-2 font-mono text-xl ${timeLeft <= 5 ? 'text-red-400 font-bold' : 'text-slate-300'}`}>
                                    <Clock className="w-5 h-5" />
                                    00:{timeLeft.toString().padStart(2, '0')}
                                </div>
                            </div>
                        </div>

                        {/* Progress Bar */}
                        <div className="w-full h-2 bg-slate-800 rounded-full mb-10 overflow-hidden border border-slate-700">
                            <div
                                className={`h-full transition-all duration-1000 ease-linear ${getTimerColor()}`}
                                style={{ width: `${(timeLeft / TIME_PER_QUESTION) * 100}%` }}
                            ></div>
                        </div>

                        {/* Clues Container */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-12">
                            {currentQuestion.images.map((imgSrc, index) => (
                                <div
                                    key={index}
                                    className={`bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl p-2 flex items-center justify-center shadow-lg transition-transform duration-500 hover:scale-105 hover:border-cyan-500/30 aspect-square overflow-hidden`}
                                    style={{ animationDelay: `${index * 100}ms` }}
                                >
                                    <img
                                        src={imgSrc}
                                        alt={`Clue ${index + 1}`}
                                        className="w-full h-full object-cover rounded-xl"
                                        onError={(e) => { e.target.src = 'https://placehold.co/300x300/1e293b/ef4444?text=Image+Not+Found'; }}
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Options Area */}
                        <div className="w-full max-w-2xl relative flex flex-col items-center">
                            <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
                                {shuffledOptions.map((option, idx) => (
                                    <button
                                        key={idx}
                                        onClick={() => handleOptionClick(option)}
                                        className="bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800 hover:border-cyan-500 border-2 rounded-xl py-4 px-6 text-xl text-center transition-all shadow-inner outline-none"
                                    >
                                        {option}
                                    </button>
                                ))}
                            </div>
                        </div>

                    </div>
                )}

                {/* RESULT SCREEN */}
                {gameState === 'result' && (
                    <div className="max-w-2xl w-full bg-slate-900 border border-slate-800 rounded-2xl p-8 md:p-12 text-center shadow-2xl relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-green-400 to-cyan-500"></div>
                        <Trophy className="w-20 h-20 text-yellow-400 mx-auto mb-6" />
                        <h2 className="text-4xl font-extrabold mb-2 text-white">Quiz Completed!</h2>
                        <p className="text-slate-400 text-lg mb-8">Let's see how well you know your tech ecosystem.</p>

                        <div className="bg-slate-950 rounded-xl p-8 mb-8 border border-slate-800 inline-block w-full">
                            <div className="text-sm text-slate-500 uppercase tracking-widest mb-2">Final Score</div>
                            <div className="text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">
                                {score} <span className="text-2xl text-slate-500">/ 75</span>
                            </div>
                        </div>

                        <div className="text-slate-300 mb-8 max-w-md mx-auto">
                            {score >= 60 ? "Incredible! You are a walking Tech Encyclopedia. 🚀" :
                                score >= 35 ? "Great job! You definitely know your way around the terminal. 💻" :
                                    "Good effort! Time to brush up on some tech documentation. 📚"}
                        </div>
                    </div>
                )}

            </main>

            {/* Footer */}
            <footer className="text-center p-4 text-slate-600 text-sm">
                Tech Quiz Platform &copy; 2026
            </footer>
        </div>
    );
}
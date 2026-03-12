import React from 'react';
import { Clock } from 'lucide-react';

export default function Round1View({ q, qIdx, totalQs, timeLeft, options, selected, locked, onAnswer, onFinish }) {
    const getTimerColor = () => {
        if (timeLeft > 15) return 'bg-cyan-400';
        if (timeLeft > 5) return 'bg-yellow-400';
        return 'bg-red-500 animate-pulse';
    };

    return (
        <div className="min-h-screen bg-slate-950 text-slate-100 font-sans selection:bg-cyan-500/30 flex flex-col items-center p-4">
            <div className="max-w-4xl w-full flex flex-col items-center mt-8">
                {/* Top Status Bar */}
                <div className="w-full flex justify-between items-end mb-4 px-2">
                    <div className="text-slate-400 font-medium">
                        Question <span className="text-cyan-400 text-xl font-bold">{qIdx + 1}</span> / {totalQs}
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
                        style={{ width: `${(timeLeft / 10) * 100}%` }}
                    ></div>
                </div>

                {/* Clues Container */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 w-full mb-12">
                    {q.images && q.images.map((imgSrc, index) => (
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
                    {!q.images && q.emojis && q.emojis.map((emoji, index) => (
                        <div
                            key={index}
                            className={`bg-slate-800/80 backdrop-blur-sm border border-slate-700/50 rounded-2xl flex items-center justify-center shadow-lg transition-transform duration-500 hover:scale-105 hover:border-cyan-500/30 aspect-square overflow-hidden`}
                            style={{ animationDelay: `${index * 100}ms`, fontSize: '7rem' }}
                        >
                            {emoji}
                        </div>
                    ))}
                </div>

                {/* Options Area */}
                <div className="w-full max-w-2xl relative flex flex-col items-center mb-8">
                    <div className="w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {options.map((option, idx) => (
                            <button
                                key={idx}
                                onClick={() => onAnswer(idx)}
                                disabled={locked}
                                className={`
                                    border-2 rounded-xl py-4 px-6 text-xl text-center transition-all shadow-inner outline-none
                                    ${idx === selected ? "bg-cyan-600 border-cyan-400 text-white" : "bg-slate-900 border-slate-700 text-slate-300 hover:bg-slate-800 hover:border-cyan-500"}
                                    ${locked && idx !== selected ? "opacity-50" : ""}
                                `}
                            >
                                {option}
                            </button>
                        ))}
                    </div>
                </div>

                {locked && qIdx + 1 >= totalQs && (
                    <div className="w-full max-w-2xl flex justify-center mt-4">
                        <button
                            onClick={onFinish}
                            className="w-full py-4 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white font-bold rounded-xl tracking-widest text-lg shadow-[0_0_20px_rgba(6,182,212,0.4)] transition-all"
                        >
                            SUBMIT TEST →
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
}

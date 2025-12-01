import React from 'react';
import { motion } from 'framer-motion';

const CHALLENGES = [
    { id: 'monk_mode', name: 'Monk Mode', desc: 'No Social Media, No Entertainment, Deep Work only.', color: 'text-amber-500', bg: 'bg-amber-500/10', border: 'border-amber-500/30' },
    { id: '75_hard', name: '75 Hard', desc: '2 Workouts, 4L Water, Reading, Diet, No Cheat Meals.', color: 'text-red-500', bg: 'bg-red-500/10', border: 'border-red-500/30' },
    { id: 'dopamine_detox', name: 'Dopamine Detox', desc: 'No Screens, No Music, No Sugar.', color: 'text-blue-400', bg: 'bg-blue-400/10', border: 'border-blue-400/30' }
];

export default function ChallengeWidget({ activeProtocol, onToggle }) {
    return (
        <div className="glass-panel p-6">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-neon-rose">⚔️</span> Challenge Protocols
            </h2>

            <div className="space-y-3">
                {CHALLENGES.map(challenge => {
                    const isActive = activeProtocol === challenge.id;
                    return (
                        <div
                            key={challenge.id}
                            className={`p-4 rounded-xl border transition-all relative overflow-hidden ${isActive ? `${challenge.bg} ${challenge.border}` : 'bg-white/5 border-white/5 hover:bg-white/10'}`}
                        >
                            <div className="flex justify-between items-start relative z-10">
                                <div>
                                    <h3 className={`font-bold ${isActive ? challenge.color : 'text-slate-200'}`}>{challenge.name}</h3>
                                    <p className="text-xs text-slate-400 mt-1">{challenge.desc}</p>
                                </div>
                                <button
                                    onClick={() => onToggle(isActive ? null : challenge.id)}
                                    className={`text-[10px] px-3 py-1 rounded-full font-bold transition-colors ${isActive ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-white/10 text-slate-300 hover:bg-white/20'}`}
                                >
                                    {isActive ? 'ABORT' : 'ACTIVATE'}
                                </button>
                            </div>

                            {isActive && (
                                <motion.div
                                    layoutId="active-glow"
                                    className={`absolute inset-0 ${challenge.bg} opacity-20 blur-xl`}
                                />
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function HabitStacks({ habits, entry, onToggle }) {
    const [activeTab, setActiveTab] = useState('morning');

    const stacks = useMemo(() => {
        const groups = { morning: [], day: [], evening: [], anytime: [] };
        habits.forEach(h => {
            const cat = h.category || 'anytime';
            if (groups[cat]) groups[cat].push(h);
            else groups.anytime.push(h);
        });
        return groups;
    }, [habits]);

    const progress = (category) => {
        const items = stacks[category];
        if (!items.length) return 0;
        const completed = items.filter(h => !!entry[h.key]).length;
        return Math.round((completed / items.length) * 100);
    };

    return (
        <div className="glass-panel p-6">
            <h2 className="text-lg font-bold text-white mb-6 flex items-center gap-2">
                <span className="text-neon-emerald">📚</span> Habit Stacks
            </h2>

            {/* Tabs */}
            <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                {Object.keys(stacks).map(cat => (
                    <button
                        key={cat}
                        onClick={() => setActiveTab(cat)}
                        className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all whitespace-nowrap ${activeTab === cat ? 'bg-white text-black' : 'bg-white/5 text-slate-400 hover:bg-white/10'}`}
                    >
                        {cat} <span className="opacity-50 ml-1">{progress(cat)}%</span>
                    </button>
                ))}
            </div>

            {/* List */}
            <div className="space-y-3">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={activeTab}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -20 }}
                        className="space-y-3"
                    >
                        {stacks[activeTab].map(h => {
                            const isDone = !!entry[h.key];
                            return (
                                <div
                                    key={h.key}
                                    onClick={() => onToggle(h.key)}
                                    className={`p-4 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${isDone ? 'bg-neon-emerald/10 border-neon-emerald/30' : 'bg-white/5 border-white/5 hover:bg-white/10'}`}
                                >
                                    <div className="flex items-center gap-3">
                                        <div className={`w-5 h-5 rounded-full border flex items-center justify-center transition-colors ${isDone ? 'bg-neon-emerald border-neon-emerald' : 'border-slate-500'}`}>
                                            {isDone && <span className="text-black text-xs font-bold">✓</span>}
                                        </div>
                                        <span className={`font-medium ${isDone ? 'text-neon-emerald line-through opacity-70' : 'text-slate-200'}`}>
                                            {h.label}
                                        </span>
                                    </div>
                                    <span className="text-xs text-slate-500 font-mono">+{h.weight}XP</span>
                                </div>
                            );
                        })}

                        {stacks[activeTab].length === 0 && (
                            <div className="text-center text-slate-500 py-8 italic">No habits in this stack.</div>
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}

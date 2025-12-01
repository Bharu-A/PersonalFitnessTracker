import React from 'react';
import { motion } from 'framer-motion';
import Magnetic from './Magnetic';

const THEMES = [
    { id: 'auto', name: 'Chrono-Shift', cost: 0, desc: 'Adapts to time of day' },
    { id: 'cyberpunk', name: 'Cyberpunk Gold', cost: 500, desc: 'High contrast gold & black', colors: { bg: 'bg-black', accent: 'text-yellow-400', gradient: 'from-yellow-500/20 via-orange-500/20 to-red-500/20' } },
    { id: 'matrix', name: 'Matrix Green', cost: 1000, desc: 'Digital rain aesthetics', colors: { bg: 'bg-black', accent: 'text-green-500', gradient: 'from-green-500/20 via-emerald-500/20 to-lime-500/20' } },
    { id: 'vaporwave', name: 'Vaporwave', cost: 2000, desc: 'Pink & Cyan nostalgia', colors: { bg: 'bg-[#1a1a2e]', accent: 'text-pink-400', gradient: 'from-pink-500/20 via-purple-500/20 to-cyan-500/20' } },
];

export default function XPStore({ totalXP, unlocks = [], selectedTheme, onBuy, onSelect }) {
    return (
        <div className="glass-panel p-6">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-lg font-bold text-white flex items-center gap-2">
                    <span className="text-neon-cyan">🛒</span> XP Store
                </h2>
                <div className="px-3 py-1 rounded-full bg-neon-cyan/10 border border-neon-cyan/30 text-neon-cyan text-xs font-bold font-mono">
                    {totalXP} XP
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {THEMES.map(item => {
                    const isUnlocked = item.cost === 0 || unlocks.includes(item.id);
                    const isSelected = selectedTheme === item.id;
                    const canAfford = totalXP >= item.cost;

                    return (
                        <div key={item.id} className={`p-4 rounded-xl border transition-all ${isSelected ? 'bg-white/10 border-neon-cyan' : 'bg-black/20 border-white/5 hover:border-white/20'}`}>
                            <div className="flex justify-between items-start mb-2">
                                <h3 className={`font-bold ${isSelected ? 'text-neon-cyan' : 'text-white'}`}>{item.name}</h3>
                                {isUnlocked ? (
                                    isSelected ? (
                                        <span className="text-[10px] bg-neon-cyan text-black px-2 py-0.5 rounded font-bold">ACTIVE</span>
                                    ) : (
                                        <button
                                            onClick={() => onSelect(item.id)}
                                            className="text-[10px] bg-white/10 hover:bg-white/20 text-white px-2 py-0.5 rounded transition-colors"
                                        >
                                            EQUIP
                                        </button>
                                    )
                                ) : (
                                    <button
                                        onClick={() => canAfford && onBuy(item)}
                                        disabled={!canAfford}
                                        className={`text-[10px] px-2 py-0.5 rounded font-bold transition-colors ${canAfford ? 'bg-neon-emerald text-black hover:bg-neon-emerald/80' : 'bg-slate-700 text-slate-500 cursor-not-allowed'}`}
                                    >
                                        BUY {item.cost} XP
                                    </button>
                                )}
                            </div>
                            <p className="text-xs text-slate-400 mb-2">{item.desc}</p>
                            {!isUnlocked && (
                                <div className="w-full h-1 bg-slate-800 rounded-full overflow-hidden">
                                    <div
                                        className="h-full bg-neon-cyan"
                                        style={{ width: `${Math.min(100, (totalXP / item.cost) * 100)}%` }}
                                    />
                                </div>
                            )}
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

export { THEMES };

import React from 'react';
import { motion } from 'framer-motion';
import { getLevel, getNextLevelXP } from '../utils/gamification';

export default function LevelUpWidget({ xp }) {
    const level = getLevel(xp);
    const nextLevelXP = getNextLevelXP(level);
    const prevLevelXP = getNextLevelXP(level - 1);
    const progress = (xp - prevLevelXP) / (nextLevelXP - prevLevelXP);

    return (
        <div className="glass-panel p-4 flex items-center gap-4 relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-neon-purple/5 to-transparent pointer-events-none" />

            <div className="relative z-10 flex-shrink-0 w-12 h-12 bg-neon-purple/20 rounded-xl flex items-center justify-center border border-neon-purple/30">
                <span className="text-xl font-black text-neon-purple">{level}</span>
            </div>

            <div className="flex-1 z-10">
                <div className="flex justify-between items-end mb-1">
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider">Level {level}</h3>
                    <span className="text-[10px] text-slate-400 font-mono">{xp} / {nextLevelXP} XP</span>
                </div>
                <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-gradient-to-r from-neon-purple to-neon-cyan"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress * 100}%` }}
                        transition={{ duration: 1, ease: "easeOut" }}
                    />
                </div>
            </div>
        </div>
    );
}

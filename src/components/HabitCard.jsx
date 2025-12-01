import React from 'react';
import { motion } from 'framer-motion';

export default function HabitCard({ habit, completed, value, onToggle, onChange }) {
    const isMood = habit.key === 'mood';

    return (
        <motion.div
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.08)' }}
            whileTap={{ scale: 0.98 }}
            className={`glass-panel p-4 flex items-center justify-between cursor-pointer group border-l-4 ${completed ? 'border-l-neon-emerald bg-white/5' : 'border-l-transparent'}`}
            onClick={() => !isMood && onToggle()}
        >
            <div className="flex items-center gap-4">
                <div className={`w-6 h-6 rounded-md flex items-center justify-center border-2 transition-all duration-300 ${completed ? 'bg-neon-emerald border-neon-emerald' : 'border-slate-600 group-hover:border-slate-400'}`}>
                    {completed && <motion.span initial={{ scale: 0 }} animate={{ scale: 1 }}>✓</motion.span>}
                </div>
                <div>
                    <h3 className={`font-medium text-lg transition-colors ${completed ? 'text-white' : 'text-slate-400'}`}>
                        {habit.label}
                    </h3>
                    <p className="text-xs text-slate-500">Weight: {habit.weight}</p>
                </div>
            </div>

            {isMood && (
                <div onClick={(e) => e.stopPropagation()} className="flex items-center gap-2">
                    <input
                        type="range"
                        min="1"
                        max="10"
                        value={value || 5}
                        onChange={(e) => onChange(Number(e.target.value))}
                        className="accent-neon-purple w-24 h-2 bg-slate-700 rounded-lg appearance-none cursor-pointer"
                    />
                    <span className="text-neon-purple font-bold w-6 text-center">{value || 5}</span>
                </div>
            )}
        </motion.div>
    );
}

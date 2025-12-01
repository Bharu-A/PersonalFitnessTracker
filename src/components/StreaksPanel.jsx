import React from 'react';
import { motion } from 'framer-motion';

export default function StreaksPanel({ streaks }) {
    return (
        <div className="glass-panel p-6 bg-gradient-to-br from-white/5 to-transparent">
            <h3 className="text-slate-400 text-sm font-semibold mb-4 uppercase tracking-wider flex items-center gap-2">
                <span>🔥</span> Top Streaks
            </h3>
            <div className="flex flex-wrap gap-2">
                {streaks.map((s, i) => (
                    <motion.div
                        key={s.key}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: i * 0.1 }}
                        className="px-3 py-2 bg-white/5 rounded-lg border border-white/5 flex items-center gap-2"
                    >
                        <span className="text-sm font-medium text-slate-200">{s.label}</span>
                        <span className="text-neon-cyan font-bold">{s.streak}</span>
                    </motion.div>
                ))}
                {streaks.length === 0 && <div className="text-slate-500 text-sm">No active streaks yet. Start today!</div>}
            </div>
        </div>
    );
}

import React from 'react';
import { motion } from 'framer-motion';

export default function HydrationWidget({ value, onChange }) {
    const glasses = Array.from({ length: 8 });
    const current = value || 0;

    return (
        <div className="glass-panel p-6">
            <h3 className="text-neon-cyan font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="text-xl">💧</span> Hydration
            </h3>
            <div className="flex flex-wrap gap-3 justify-center">
                {glasses.map((_, i) => (
                    <motion.button
                        key={i}
                        whileHover={{ scale: 1.1, y: -2 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => onChange(i + 1 === current ? i : i + 1)}
                        className={`w-8 h-12 rounded-b-lg border-2 transition-all duration-300 relative overflow-hidden ${i < current ? 'border-neon-cyan bg-neon-cyan/20' : 'border-slate-700 bg-transparent'}`}
                    >
                        {i < current && (
                            <motion.div
                                layoutId="water"
                                className="absolute bottom-0 left-0 w-full bg-neon-cyan"
                                initial={{ height: 0 }}
                                animate={{ height: '100%' }}
                                transition={{ type: "spring", stiffness: 100 }}
                            />
                        )}
                    </motion.button>
                ))}
            </div>
            <div className="text-center mt-3 text-xs text-slate-400">
                {current} / 8 Glasses
            </div>
        </div>
    );
}

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function TheVoid({ value, onChange, onClose }) {
    const [wordCount, setWordCount] = useState(0);

    useEffect(() => {
        const words = value ? value.trim().split(/\s+/).length : 0;
        setWordCount(value ? words : 0);
    }, [value]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black flex flex-col items-center justify-center p-8 md:p-20"
        >
            {/* Ambient Particles (Simplified) */}
            <div className="absolute inset-0 overflow-hidden pointer-events-none">
                <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-neon-purple/5 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-neon-cyan/5 rounded-full blur-[100px] animate-pulse animation-delay-2000" />
            </div>

            <div className="relative z-10 w-full max-w-4xl h-full flex flex-col">
                <header className="flex justify-between items-center mb-8 opacity-50 hover:opacity-100 transition-opacity">
                    <div className="text-xs font-mono tracking-widest text-slate-500">THE VOID</div>
                    <div className="flex items-center gap-6">
                        <span className="text-xs font-mono text-slate-500">{wordCount} words</span>
                        <button
                            onClick={onClose}
                            className="text-xs font-bold text-slate-400 hover:text-white transition-colors"
                        >
                            EXIT
                        </button>
                    </div>
                </header>

                <textarea
                    value={value || ''}
                    onChange={(e) => onChange(e.target.value)}
                    placeholder="Stare into the abyss..."
                    className="flex-1 w-full bg-transparent border-none resize-none text-xl md:text-2xl text-slate-300 placeholder:text-slate-800 focus:outline-none font-serif leading-relaxed selection:bg-white/20"
                    autoFocus
                />
            </div>
        </motion.div>
    );
}

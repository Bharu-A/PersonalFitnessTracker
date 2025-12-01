import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Magnetic from './Magnetic';

const WISDOM_DB = [
    "The obstacle is the way.",
    "Memento Mori.",
    "Amor Fati.",
    "Stillness is the key.",
    "Discipline is destiny.",
    "Focus on what you can control.",
    "Ego is the enemy.",
    "Waste no more time arguing what a good man should be. Be one.",
    "He who has a why to live can bear almost any how.",
    "We suffer more often in imagination than in reality.",
    "The best revenge is not to be like your enemy.",
    "It is not death that a man should fear, but he should fear never beginning to live.",
    "Happiness depends upon ourselves.",
    "No man is free who is not master of himself.",
    "Luck is what happens when preparation meets opportunity."
];

export default function TheOracle() {
    const [revealed, setRevealed] = useState(false);
    const [wisdom, setWisdom] = useState("");

    useEffect(() => {
        // Seed random with date so it's consistent for the day
        const today = new Date().toDateString();
        let hash = 0;
        for (let i = 0; i < today.length; i++) {
            hash = today.charCodeAt(i) + ((hash << 5) - hash);
        }
        const index = Math.abs(hash) % WISDOM_DB.length;
        setWisdom(WISDOM_DB[index]);
    }, []);

    return (
        <div className="glass-panel p-6 flex flex-col items-center justify-center text-center relative overflow-hidden min-h-[160px]">
            <h3 className="text-neon-purple text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
                <span className="text-lg">🔮</span> The Oracle
            </h3>

            <AnimatePresence mode="wait">
                {!revealed ? (
                    <motion.div
                        key="card"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                        className="cursor-pointer"
                        onClick={() => setRevealed(true)}
                    >
                        <Magnetic>
                            <div className="w-full max-w-[200px] h-24 bg-gradient-to-br from-neon-purple/20 to-neon-cyan/20 rounded-xl border border-white/10 flex items-center justify-center group hover:border-white/30 transition-all">
                                <span className="text-sm font-mono text-slate-300 group-hover:text-white transition-colors">Click to Reveal</span>
                            </div>
                        </Magnetic>
                    </motion.div>
                ) : (
                    <motion.div
                        key="wisdom"
                        initial={{ opacity: 0, y: 10, filter: "blur(5px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="relative z-10"
                    >
                        <p className="text-lg md:text-xl font-serif italic text-white leading-relaxed">
                            "{wisdom}"
                        </p>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Mystical Particles */}
            {revealed && (
                <>
                    <div className="absolute top-0 left-1/4 w-1 h-1 bg-neon-purple rounded-full animate-ping" />
                    <div className="absolute bottom-4 right-1/4 w-1 h-1 bg-neon-cyan rounded-full animate-ping animation-delay-2000" />
                </>
            )}
        </div>
    );
}

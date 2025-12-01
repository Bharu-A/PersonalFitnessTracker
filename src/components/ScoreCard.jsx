import React from 'react';
import { motion } from 'framer-motion';

export default function ScoreCard({ score, message }) {
    const circumference = 2 * Math.PI * 40; // Radius 40
    const strokeDashoffset = circumference - (score / 100) * circumference;

    return (
        <div className="glass-panel p-6 relative overflow-hidden flex items-center justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-neon-cyan/10 blur-[50px] rounded-full pointer-events-none" />

            <div className="z-10">
                <h2 className="text-slate-400 text-xs font-bold uppercase tracking-widest mb-1">Daily Resonance</h2>
                <div className="text-3xl font-black text-white italic">{score}%</div>
                <p className="text-neon-cyan text-sm mt-1 font-medium">{message}</p>
            </div>

            <div className="relative w-24 h-24 flex items-center justify-center">
                {/* Outer Glow */}
                <div className="absolute inset-0 bg-neon-cyan/20 blur-xl rounded-full" />

                <svg className="w-full h-full transform -rotate-90">
                    <circle
                        cx="48"
                        cy="48"
                        r="40"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        className="text-slate-800"
                    />
                    <motion.circle
                        initial={{ strokeDashoffset: circumference }}
                        animate={{ strokeDashoffset }}
                        transition={{ duration: 1.5, ease: "easeOut" }}
                        cx="48"
                        cy="48"
                        r="40"
                        stroke="currentColor"
                        strokeWidth="8"
                        fill="transparent"
                        strokeDasharray={circumference}
                        strokeLinecap="round"
                        className="text-neon-cyan drop-shadow-[0_0_10px_rgba(6,182,212,0.5)]"
                    />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-xl">⚡</span>
                </div>
            </div>
        </div>
    );
}

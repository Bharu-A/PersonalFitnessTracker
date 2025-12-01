import React from 'react';
import { motion } from 'framer-motion';

export default function DreamLab({ sleepData, onUpdate }) {
    const { duration = 7, quality = 7, dreamLog = '' } = sleepData || {};

    return (
        <div className="glass-panel p-6">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-neon-purple">🌙</span> Dream & Sleep Lab
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
                {/* Duration Slider */}
                <div>
                    <label className="text-xs text-slate-400 uppercase font-bold mb-2 block">Duration (Hours)</label>
                    <div className="flex items-center gap-4">
                        <input
                            type="range"
                            min="0"
                            max="12"
                            step="0.5"
                            value={duration}
                            onChange={(e) => onUpdate({ ...sleepData, duration: parseFloat(e.target.value) })}
                            className="w-full accent-neon-purple"
                        />
                        <span className="text-xl font-mono font-bold text-white">{duration}h</span>
                    </div>
                </div>

                {/* Quality Selector */}
                <div>
                    <label className="text-xs text-slate-400 uppercase font-bold mb-2 block">Quality (1-10)</label>
                    <div className="flex justify-between">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(num => (
                            <button
                                key={num}
                                onClick={() => onUpdate({ ...sleepData, quality: num })}
                                className={`w-8 h-8 rounded-full text-xs font-bold transition-all ${quality === num ? 'bg-neon-purple text-white shadow-[0_0_10px_rgba(168,85,247,0.5)]' : 'bg-white/5 text-slate-500 hover:bg-white/10'}`}
                            >
                                {num}
                            </button>
                        ))}
                    </div>
                </div>
            </div>

            {/* Dream Journal */}
            <div>
                <label className="text-xs text-slate-400 uppercase font-bold mb-2 block">Dream Log</label>
                <textarea
                    value={dreamLog}
                    onChange={(e) => onUpdate({ ...sleepData, dreamLog: e.target.value })}
                    placeholder="Record your dreams here... (Analysis pending)"
                    className="w-full h-24 bg-black/20 border border-white/10 rounded-lg p-3 text-sm text-slate-300 focus:outline-none focus:border-neon-purple/50 resize-none"
                />
            </div>
        </div>
    );
}

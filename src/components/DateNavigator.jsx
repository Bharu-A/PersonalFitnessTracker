import React from 'react';
import { motion } from 'framer-motion';
import Magnetic from './Magnetic';

export default function DateNavigator({ date, onChangeDate, onToday }) {
    const formatDate = (d) => {
        const options = { weekday: 'short', month: 'short', day: 'numeric' };
        return new Date(d).toLocaleDateString('en-US', options);
    };

    return (
        <div className="glass-panel p-2 flex items-center gap-4 rounded-full">
            <Magnetic>
                <button
                    onClick={() => onChangeDate(-1)}
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
                >
                    ←
                </button>
            </Magnetic>

            <div className="flex flex-col items-center min-w-[120px]">
                <span className="text-xs text-slate-500 font-mono uppercase tracking-wider">Timeline</span>
                <span className="text-white font-bold text-sm">{formatDate(date)}</span>
            </div>

            <Magnetic>
                <button
                    onClick={() => onChangeDate(1)}
                    className="w-10 h-10 rounded-full flex items-center justify-center bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
                >
                    →
                </button>
            </Magnetic>

            <div className="w-px h-8 bg-white/10 mx-2" />

            <Magnetic>
                <button
                    onClick={onToday}
                    className="px-4 py-2 rounded-full bg-neon-cyan/10 text-neon-cyan text-xs font-bold uppercase tracking-wider hover:bg-neon-cyan/20 transition-all"
                >
                    Today
                </button>
            </Magnetic>
        </div>
    );
}

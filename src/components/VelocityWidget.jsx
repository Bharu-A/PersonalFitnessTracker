import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function VelocityWidget({ habits, entry, onToggle }) {
    const [isActive, setIsActive] = useState(false);
    const [startTime, setStartTime] = useState(null);
    const [elapsed, setElapsed] = useState(0);
    const [completedCount, setCompletedCount] = useState(0);

    const morningHabits = habits.filter(h => h.category === 'morning');
    const totalMorning = morningHabits.length;

    useEffect(() => {
        let interval;
        if (isActive) {
            interval = setInterval(() => {
                setElapsed(Date.now() - startTime);
            }, 100);
        }
        return () => clearInterval(interval);
    }, [isActive, startTime]);

    useEffect(() => {
        const count = morningHabits.reduce((acc, h) => acc + (entry[h.key] ? 1 : 0), 0);
        setCompletedCount(count);

        if (isActive && count === totalMorning) {
            setIsActive(false);
            // Finish logic
        }
    }, [entry, morningHabits, isActive]);

    const startRun = () => {
        setStartTime(Date.now());
        setElapsed(0);
        setIsActive(true);
    };

    const formatTime = (ms) => {
        const totalSecs = Math.floor(ms / 1000);
        const m = Math.floor(totalSecs / 60);
        const s = totalSecs % 60;
        const msPart = Math.floor((ms % 1000) / 10);
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}.${msPart.toString().padStart(2, '0')}`;
    };

    return (
        <div className="glass-panel p-4 flex flex-col items-center justify-center relative overflow-hidden">
            <h3 className="text-neon-cyan text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
                <span className="text-lg">🚀</span> Velocity Mode
            </h3>

            <div className="text-3xl font-mono font-bold text-white mb-2 tabular-nums">
                {formatTime(elapsed)}
            </div>

            {!isActive && completedCount < totalMorning ? (
                <button
                    onClick={startRun}
                    className="glass-btn text-xs bg-neon-cyan/20 text-neon-cyan border-neon-cyan/50 hover:bg-neon-cyan/30"
                >
                    START SPEED RUN
                </button>
            ) : isActive ? (
                <div className="text-xs text-slate-400 animate-pulse">
                    {completedCount} / {totalMorning} COMPLETED
                </div>
            ) : (
                <div className="text-xs text-neon-emerald font-bold">
                    RUN COMPLETE! 🏆
                </div>
            )}
        </div>
    );
}

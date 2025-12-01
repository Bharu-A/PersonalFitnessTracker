import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { calcDailyScore } from '../utils/scoring';
import { DEFAULT_HABITS } from '../utils/habits';

export default function ConsistencyHeatmap({ data }) {
    // Generate last 365 days
    const days = useMemo(() => {
        const result = [];
        const today = new Date();
        for (let i = 364; i >= 0; i--) {
            const d = new Date(today);
            d.setDate(d.getDate() - i);
            const key = d.toISOString().slice(0, 10);
            result.push({ key, date: d });
        }
        return result;
    }, []);

    const getColor = (score) => {
        if (!score) return 'bg-white/5';
        if (score < 30) return 'bg-neon-cyan/20';
        if (score < 60) return 'bg-neon-cyan/40';
        if (score < 80) return 'bg-neon-cyan/60';
        return 'bg-neon-cyan shadow-[0_0_5px_rgba(6,182,212,0.8)]';
    };

    return (
        <div className="glass-panel p-6 overflow-x-auto">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-neon-cyan">📅</span> Consistency Heatmap
            </h2>

            <div className="flex gap-1 min-w-max">
                {/* Weeks (Columns) */}
                {Array.from({ length: 53 }).map((_, weekIndex) => (
                    <div key={weekIndex} className="flex flex-col gap-1">
                        {/* Days (Rows) */}
                        {Array.from({ length: 7 }).map((_, dayIndex) => {
                            const dayIndexTotal = weekIndex * 7 + dayIndex;
                            if (dayIndexTotal >= days.length) return null;

                            const day = days[dayIndexTotal];
                            const entry = data[day.key];
                            const score = entry ? calcDailyScore(entry, DEFAULT_HABITS) : 0;

                            return (
                                <div
                                    key={day.key}
                                    title={`${day.key}: ${score}%`}
                                    className={`w-3 h-3 rounded-sm ${getColor(score)} transition-all hover:scale-125 hover:z-10`}
                                />
                            );
                        })}
                    </div>
                ))}
            </div>
        </div>
    );
}

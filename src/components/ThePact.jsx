import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function ThePact({ streaks }) {
    const [showShame, setShowShame] = useState(false);
    const brokenStreak = streaks.find(s => s.current === 0 && s.best > 5); // Example logic

    const generateShameCard = () => {
        // In a real app, this would use html2canvas to generate an image
        alert("Shame Card Generated! 📸\n\n'I broke my 12-day streak on No-PMO. I am weak.'");
    };

    if (!brokenStreak) return null;

    return (
        <div className="glass-panel p-4 border border-red-500/30 bg-red-900/10">
            <h3 className="text-red-500 text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
                <span className="text-lg">📜</span> The Pact
            </h3>
            <p className="text-xs text-slate-300 mb-3">
                You broke your <strong>{brokenStreak.name}</strong> streak of {brokenStreak.best} days.
            </p>
            <button
                onClick={generateShameCard}
                className="w-full py-2 rounded bg-red-500/20 text-red-500 border border-red-500/50 hover:bg-red-500/30 text-xs font-bold transition-colors"
            >
                GENERATE SHAME CARD
            </button>
        </div>
    );
}

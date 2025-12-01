import React from 'react';

export default function JournalWidget({ value, onChange }) {
    return (
        <div className="glass-panel p-4 h-full flex flex-col">
            <h3 className="text-neon-emerald text-xs font-bold uppercase tracking-wider mb-2 flex items-center gap-2">
                <span className="text-lg">📓</span> Daily Log
            </h3>
            <textarea
                value={value || ''}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Micro-journaling..."
                className="flex-1 w-full bg-black/20 border border-white/5 rounded-lg p-3 text-slate-300 text-xs resize-none focus:border-neon-emerald/50 outline-none transition-colors placeholder:text-slate-600"
            />
        </div>
    );
}

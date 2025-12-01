import React, { useState } from 'react';

const PLAYLISTS = [
    { id: 'lofi', name: 'Lofi Girl', url: 'https://www.youtube.com/embed/jfKfPfyJRdk?autoplay=1' },
    { id: 'synth', name: 'Synthwave', url: 'https://www.youtube.com/embed/4xDzrJKXOOY?autoplay=1' },
    { id: 'rain', name: 'Rain Sounds', url: 'https://www.youtube.com/embed/mPZkdNFkNps?autoplay=1' },
    { id: 'brown', name: 'Brown Noise', url: 'https://www.youtube.com/embed/RqzGzwTY-6w?autoplay=1' }
];

export default function NeuralLink() {
    const [activeStation, setActiveStation] = useState(null);

    return (
        <div className="glass-panel p-6">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
                <span className="text-neon-cyan">🧠</span> Neural Link
            </h2>

            <div className="grid grid-cols-2 gap-2 mb-4">
                {PLAYLISTS.map(station => (
                    <button
                        key={station.id}
                        onClick={() => setActiveStation(activeStation === station.id ? null : station.id)}
                        className={`p-3 rounded-lg text-xs font-bold transition-all border ${activeStation === station.id ? 'bg-neon-cyan/20 border-neon-cyan text-neon-cyan' : 'bg-white/5 border-transparent text-slate-400 hover:bg-white/10'}`}
                    >
                        {station.name}
                    </button>
                ))}
            </div>

            {activeStation && (
                <div className="relative aspect-video rounded-lg overflow-hidden border border-white/10 bg-black">
                    <iframe
                        width="100%"
                        height="100%"
                        src={PLAYLISTS.find(p => p.id === activeStation).url}
                        title="Neural Link Audio"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="opacity-80 hover:opacity-100 transition-opacity"
                    ></iframe>
                </div>
            )}
        </div>
    );
}

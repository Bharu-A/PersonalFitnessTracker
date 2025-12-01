import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';

const SOUNDS = [
    { id: 'none', label: 'Silent', url: null },
    { id: 'rain', label: 'Rain', url: 'https://assets.mixkit.co/sfx/preview/mixkit-light-rain-loop-2393.mp3' },
    { id: 'white', label: 'White Noise', url: 'https://assets.mixkit.co/sfx/preview/mixkit-white-noise-loop-2994.mp3' },
    { id: 'forest', label: 'Forest', url: 'https://assets.mixkit.co/sfx/preview/mixkit-forest-birds-ambience-1210.mp3' },
];

export default function FocusTimer() {
    const [timeLeft, setTimeLeft] = useState(25 * 60);
    const [isActive, setIsActive] = useState(false);
    const [mode, setMode] = useState('focus'); // focus | break
    const [sound, setSound] = useState(SOUNDS[0]);
    const audioRef = useRef(new Audio());

    useEffect(() => {
        let interval = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft(timeLeft - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
            // Play alarm
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    // Audio Control
    useEffect(() => {
        if (sound.url) {
            audioRef.current.src = sound.url;
            audioRef.current.loop = true;
        }
    }, [sound]);

    useEffect(() => {
        if (isActive && sound.url) {
            audioRef.current.play().catch(e => console.log("Audio play failed", e));
        } else {
            audioRef.current.pause();
        }
    }, [isActive, sound]);

    const toggleTimer = () => setIsActive(!isActive);
    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(mode === 'focus' ? 25 * 60 : 5 * 60);
    };

    const formatTime = (seconds) => {
        const m = Math.floor(seconds / 60);
        const s = seconds % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const progress = 1 - (timeLeft / (mode === 'focus' ? 25 * 60 : 5 * 60));

    return (
        <div className="glass-panel p-6 flex flex-col items-center justify-center relative overflow-hidden">
            <h3 className="text-neon-rose text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2">
                <span className="text-lg">🧘</span> Sonic Focus
            </h3>

            <div className="relative w-32 h-32 flex items-center justify-center mb-4">
                <svg className="w-full h-full transform -rotate-90">
                    <circle cx="64" cy="64" r="60" stroke="#1e293b" strokeWidth="4" fill="transparent" />
                    <motion.circle
                        cx="64" cy="64" r="60"
                        stroke={mode === 'focus' ? '#fb7185' : '#4ade80'}
                        strokeWidth="4"
                        fill="transparent"
                        strokeDasharray={2 * Math.PI * 60}
                        strokeDashoffset={2 * Math.PI * 60 * (1 - progress)}
                        strokeLinecap="round"
                        className="drop-shadow-[0_0_10px_rgba(251,113,133,0.5)]"
                    />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-mono font-bold text-white">{formatTime(timeLeft)}</span>
                    <span className="text-[10px] text-slate-400 uppercase tracking-widest">{isActive ? 'Flowing' : 'Paused'}</span>
                </div>
            </div>

            <div className="flex gap-2 mb-4">
                <button onClick={toggleTimer} className="glass-btn text-xs w-20 border-neon-rose/30 text-neon-rose hover:bg-neon-rose/10">
                    {isActive ? 'Pause' : 'Start'}
                </button>
                <button onClick={resetTimer} className="glass-btn text-xs w-20 hover:bg-white/10">
                    Reset
                </button>
            </div>

            {/* Sound Selector */}
            <div className="flex gap-2 justify-center">
                {SOUNDS.map(s => (
                    <button
                        key={s.id}
                        onClick={() => setSound(s)}
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-xs transition-all ${sound.id === s.id ? 'bg-neon-rose text-deep' : 'bg-white/5 text-slate-400 hover:bg-white/10'}`}
                        title={s.label}
                    >
                        {s.id === 'none' ? '🔇' : s.id === 'rain' ? '🌧️' : s.id === 'white' ? '📻' : '🌲'}
                    </button>
                ))}
            </div>
        </div>
    );
}

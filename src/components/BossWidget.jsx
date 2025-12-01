import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

export default function BossWidget({ weeklyData }) {
    // Calculate Boss Stats
    const maxHP = 700; // 7 days * 100 score
    const currentDamage = useMemo(() => {
        return Object.values(weeklyData).reduce((acc, day) => acc + (day.score || 0), 0);
    }, [weeklyData]);

    const currentHP = Math.max(0, maxHP - currentDamage);
    const hpPercent = (currentHP / maxHP) * 100;
    const isDead = currentHP === 0;

    return (
        <div className="glass-panel p-6 relative overflow-hidden min-h-[200px] flex flex-col items-center justify-center">
            <h3 className="text-neon-rose text-xs font-bold uppercase tracking-wider mb-4 flex items-center gap-2 z-10">
                <span className="text-lg">👹</span> Weekly Boss
            </h3>

            {/* Boss Visual */}
            <div className="relative w-32 h-32 mb-4 z-10">
                <motion.div
                    animate={{
                        y: [0, -10, 0],
                        scale: isDead ? 0 : [1, 1.05, 1],
                        rotate: isDead ? 180 : 0,
                        opacity: isDead ? 0 : 1
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="w-full h-full flex items-center justify-center text-6xl filter drop-shadow-[0_0_15px_rgba(244,63,94,0.5)]"
                >
                    {isDead ? '💀' : '👾'}
                </motion.div>

                {/* Hit Effects */}
                <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    {/* Add particle effects here later */}
                </div>
            </div>

            {/* Health Bar */}
            <div className="w-full max-w-[200px] h-4 bg-slate-800 rounded-full overflow-hidden border border-white/10 z-10 relative">
                <motion.div
                    initial={{ width: '100%' }}
                    animate={{ width: `${hpPercent}%` }}
                    transition={{ duration: 1 }}
                    className={`h-full ${hpPercent < 30 ? 'bg-red-500' : 'bg-neon-rose'} shadow-[0_0_10px_currentColor]`}
                />
                <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white drop-shadow-md">
                    {Math.round(currentHP)} / {maxHP} HP
                </span>
            </div>

            {isDead && (
                <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute inset-0 flex items-center justify-center bg-black/60 z-20 backdrop-blur-sm"
                >
                    <div className="text-center">
                        <div className="text-4xl mb-2">🏆</div>
                        <div className="text-neon-cyan font-bold text-xl">BOSS DEFEATED!</div>
                        <div className="text-xs text-slate-400">+500 XP Bonus</div>
                    </div>
                </motion.div>
            )}

            {/* Background Atmosphere */}
            <div className="absolute inset-0 bg-gradient-to-t from-neon-rose/10 to-transparent opacity-50 pointer-events-none" />
        </div>
    );
}

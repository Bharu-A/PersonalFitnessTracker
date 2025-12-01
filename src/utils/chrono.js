export function getChronoTheme() {
    const hour = new Date().getHours();

    if (hour >= 5 && hour < 8) return 'dawn';     // 5am - 8am
    if (hour >= 8 && hour < 17) return 'day';     // 8am - 5pm
    if (hour >= 17 && hour < 20) return 'dusk';   // 5pm - 8pm
    return 'midnight';                            // 8pm - 5am
}

export function getThemeColors(theme) {
    switch (theme) {
        case 'dawn':
            return {
                bg: 'bg-slate-900', // Lighter than midnight
                accent: 'text-neon-rose',
                gradient: 'from-orange-400/20 via-rose-400/20 to-purple-500/20'
            };
        case 'day':
            return {
                bg: 'bg-slate-900', // Keep dark mode base but maybe lighter accents
                accent: 'text-neon-cyan',
                gradient: 'from-cyan-400/20 via-sky-400/20 to-blue-500/20'
            };
        case 'dusk':
            return {
                bg: 'bg-[#0f0518]', // Deep purple base
                accent: 'text-neon-purple',
                gradient: 'from-purple-500/20 via-pink-500/20 to-indigo-500/20'
            };
        case 'midnight':
        default:
            return {
                bg: 'bg-deep',
                accent: 'text-neon-cyan',
                gradient: 'from-neon-cyan/10 via-neon-purple/10 to-neon-emerald/5' // Original
            };
    }
}

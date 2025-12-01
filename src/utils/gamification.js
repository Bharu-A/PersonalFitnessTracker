export function calculateTotalXP(data) {
    let totalHabits = 0;
    Object.values(data).forEach(entry => {
        // Count keys that are habits (not hydration/journal) and are truthy (1)
        Object.keys(entry).forEach(key => {
            if (key !== 'hydration' && key !== 'journal' && entry[key] === 1) {
                totalHabits++;
            }
        });
    });
    return totalHabits * 10; // 10 XP per habit
}

export function getLevel(xp) {
    return Math.floor(Math.sqrt(xp / 100)) + 1; // Non-linear progression
}

export function getNextLevelXP(level) {
    return Math.pow(level, 2) * 100;
}

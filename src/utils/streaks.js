import { todayKey } from './analytics';

export function currentStreakForKey(data, habitKey) {
    let streak = 0;
    let d = new Date();

    // Check today first, if not done, check yesterday to continue streak
    // But if today is done, streak includes today.
    // Actually, standard streak logic: count backwards from today (or yesterday if today not logged yet)
    // For simplicity: check backwards from today.

    while (true) {
        const key = todayKey(d);
        const ent = data[key];
        if (!ent) break;

        const val = ent[habitKey];
        const good = habitKey === 'mood' ? (val || 0) >= 7 : !!val; // Mood >= 7 counts as streak

        if (good) {
            streak++;
            d.setDate(d.getDate() - 1);
        } else {
            // If today is 0, maybe we just haven't done it yet. 
            // If we are checking today and it's 0, we shouldn't break immediately if we want to show "current active streak from yesterday"
            // But usually "current streak" implies consecutive days ending now.
            // Let's stick to strict consecutive days.
            break;
        }
    }
    return streak;
}

export function getTopStreaks(data, habits) {
    const res = habits.map(h => ({
        label: h.label,
        key: h.key,
        streak: currentStreakForKey(data, h.key)
    }));
    return res.sort((a, b) => b.streak - a.streak).slice(0, 5);
}

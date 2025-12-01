export function calcDailyScore(entry, habits) {
    if (!entry) return 0;
    let score = 0;
    let max = habits.reduce((s, h) => s + h.weight, 0);

    habits.forEach((h) => {
        const val = entry[h.key];
        if (h.key === "mood") {
            // Normalize 1-10 mood to 0-1 multiplier
            const moodVal = Math.min(10, Math.max(0, Number(val || 0)));
            score += (moodVal / 10) * h.weight;
        } else {
            score += (val ? 1 : 0) * h.weight;
        }
    });

    return Math.round((score / max) * 100);
}

export function getMotivationMessage(score) {
    if (score >= 90) return "GOD MODE — You are unstoppable! 🔥";
    if (score >= 85) return "WARRIOR MODE — Keep pushing! ⚔️";
    if (score >= 70) return "Great day! Stay consistent. 💪";
    if (score >= 50) return "Good start. Aim higher tomorrow. 🚀";
    return "Reset. Focus on one win at a time. 🌱";
}

import { calcDailyScore } from './scoring';

export const todayKey = (d = new Date()) => d.toISOString().slice(0, 10);

export function startOfWeek(date = new Date()) {
    const d = new Date(date);
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1); // Adjust when day is sunday
    return new Date(d.setDate(diff));
}

export function computeWeeklyStats(data, habits, refDateStr = todayKey()) {
    const refDate = new Date(refDateStr);
    const sow = startOfWeek(refDate);
    const week = [];
    const totals = {};

    habits.forEach(h => totals[h.key] = 0);

    let scoreSum = 0, logged = 0;

    for (let i = 0; i < 7; i++) {
        const d = new Date(sow);
        d.setDate(sow.getDate() + i);
        const key = todayKey(d);
        const entry = data[key] ? data[key] : null;
        const score = entry ? calcDailyScore(entry, habits) : 0;

        week.push({ date: key, shortDate: key.slice(5), entry, score });

        if (entry) {
            logged++;
            scoreSum += score;
            habits.forEach(h => {
                const val = entry[h.key];
                if (h.key === 'mood') {
                    totals[h.key] += (val || 0) / 10;
                } else {
                    totals[h.key] += val ? 1 : 0;
                }
            });
        }
    }

    // Best habit
    let best = null, bestVal = -1;
    habits.forEach(h => {
        if (totals[h.key] > bestVal) {
            bestVal = totals[h.key];
            best = h.label
        }
    });

    return {
        weekData: week,
        totals,
        avgScore: logged ? Math.round(scoreSum / logged) : 0, // Avg of logged days only
        loggedDays: logged,
        bestHabit: best
    };
}

export function computeMonthlyTrend(data, habits) {
    const map = {};
    Object.keys(data).forEach(k => {
        const m = k.slice(0, 7); // YYYY-MM
        const s = calcDailyScore(data[k], habits);
        if (!map[m]) map[m] = [];
        map[m].push(s);
    });

    const months = Object.keys(map).sort();
    const out = months.slice(-6).map(m => ({
        month: m.slice(5), // MM
        fullMonth: m,
        avg: Math.round(map[m].reduce((a, b) => a + b, 0) / map[m].length)
    }));

    // Ensure current month is there if empty
    if (out.length === 0) {
        const d = new Date();
        const cur = (d.getMonth() + 1).toString().padStart(2, '0');
        out.push({ month: cur, avg: 0 });
    }

    return out;
}

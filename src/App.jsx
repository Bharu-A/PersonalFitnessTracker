import React, { useState, useMemo, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DEFAULT_HABITS } from './utils/habits';
import { calcDailyScore, getMotivationMessage } from './utils/scoring';
import { todayKey, computeWeeklyStats } from './utils/analytics';
import { getTopStreaks } from './utils/streaks';
import { calculateTotalXP } from './utils/gamification';
import { getChronoTheme, getThemeColors } from './utils/chrono';
import { useLocalData } from './hooks/useLocalData';
import { useFirestoreSync } from './hooks/useFirestoreSync';

import HabitCard from './components/HabitCard';
import ScoreCard from './components/ScoreCard';
import WeeklyChart from './components/WeeklyChart';
import StreaksPanel from './components/StreaksPanel';
import MotivationPopup from './components/MotivationPopup';
import ConfettiEngine from './components/ConfettiEngine';
import CustomCursor from './components/CustomCursor';
import Magnetic from './components/Magnetic';
import HydrationWidget from './components/HydrationWidget';
import JournalWidget from './components/JournalWidget';
import DateNavigator from './components/DateNavigator';
import FocusTimer from './components/FocusTimer';
import LevelUpWidget from './components/LevelUpWidget';
import TheOracle from './components/TheOracle';
import BossWidget from './components/BossWidget';
import XPStore, { THEMES } from './components/XPStore';
import VelocityWidget from './components/VelocityWidget';
import ThePact from './components/ThePact';
import ChallengeWidget from './components/ChallengeWidget';
import AIVoiceCommand from './components/AIVoiceCommand';
import DreamLab from './components/DreamLab';
import ConsistencyHeatmap from './components/ConsistencyHeatmap';
import TheVoid from './components/TheVoid';
import NeuralLink from './components/NeuralLink';
import HabitStacks from './components/HabitStacks';

function App() {
    const [data, setData] = useLocalData();
    const [date, setDate] = useState(todayKey());
    const [habits] = useState(DEFAULT_HABITS);
    const [showConfetti, setShowConfetti] = useState(false);
    const [motivationMsg, setMotivationMsg] = useState(null);
    const [chronoTheme, setChronoTheme] = useState(getChronoTheme());
    const [zenMode, setZenMode] = useState(false);
    const [monkMode, setMonkMode] = useState(false);
    const [showVoid, setShowVoid] = useState(false);
    const [viewMode, setViewMode] = useState('grid'); // 'grid' or 'stack'

    // Update Chrono Theme every minute
    useEffect(() => {
        const interval = setInterval(() => {
            setChronoTheme(getChronoTheme());
        }, 60000);
        return () => clearInterval(interval);
    }, []);

    // Theme Logic
    const userThemeId = data.settings?.theme || 'auto';
    const activeThemeId = userThemeId === 'auto' ? chronoTheme : userThemeId;

    const themeColors = useMemo(() => {
        if (userThemeId === 'auto') return getThemeColors(chronoTheme);
        const customTheme = THEMES.find(t => t.id === userThemeId);
        return customTheme ? customTheme.colors : getThemeColors('midnight');
    }, [userThemeId, chronoTheme]);

    // Sync
    const { syncStatus, saveEntryToCloud } = useFirestoreSync(data, setData);

    // Derived State
    const entry = data[date] || {};
    const score = useMemo(() => calcDailyScore(entry, habits), [entry, habits]);
    const weeklyStats = useMemo(() => computeWeeklyStats(data, habits, date), [data, habits, date]);
    const topStreaks = useMemo(() => getTopStreaks(data, habits), [data, habits]);
    const totalXP = useMemo(() => calculateTotalXP(data), [data]);
    const unlocks = data.settings?.unlocks || [];
    const activeProtocol = data.settings?.activeProtocol || null;

    // Handlers
    const handleUpdate = (key, value) => {
        const newEntry = { ...entry, [key]: value };
        const newData = { ...data, [date]: newEntry };
        setData(newData);
        saveEntryToCloud(date, newEntry);

        // Check for instant motivation
        if (typeof value === 'number' && key !== 'hydration') { // Only for habits
            const newScore = calcDailyScore(newEntry, habits);
            if (newScore >= 90 && score < 90) {
                setShowConfetti(true);
                setMotivationMsg(getMotivationMessage(newScore));
                setTimeout(() => setShowConfetti(false), 5000);
            }
        }
    };

    const toggleHabit = (key) => {
        const current = entry[key];
        handleUpdate(key, current ? 0 : 1);
    };

    const changeDate = (days) => {
        const d = new Date(date);
        d.setDate(d.getDate() + days);
        setDate(d.toISOString().slice(0, 10));
    };

    const manualSave = () => {
        setMotivationMsg("Progress Saved Successfully! ✅");
        setTimeout(() => setMotivationMsg(null), 2000);
    };

    // Store Handlers
    const buyItem = (item) => {
        if (totalXP >= item.cost) {
            const newSettings = {
                ...(data.settings || {}),
                unlocks: [...(data.settings?.unlocks || []), item.id]
            };

            const currentSpent = data.settings?.spentXP || 0;
            const newSpent = currentSpent + item.cost;

            // Update data
            const newData = {
                ...data,
                settings: {
                    ...newSettings,
                    spentXP: newSpent
                }
            };
            setData(newData);
            setMotivationMsg(`Unlocked ${item.name}! 🎨`);
            setTimeout(() => setMotivationMsg(null), 3000);
        }
    };

    // Correct XP Calculation for Store (Available XP)
    const spentXP = data.settings?.spentXP || 0;
    const availableXP = totalXP - spentXP;

    const selectTheme = (themeId) => {
        const newData = {
            ...data,
            settings: {
                ...(data.settings || {}),
                theme: themeId
            }
        };
        setData(newData);
    };

    const toggleProtocol = (protocolId) => {
        const newData = {
            ...data,
            settings: {
                ...(data.settings || {}),
                activeProtocol: protocolId
            }
        };
        setData(newData);
        if (protocolId) {
            setMotivationMsg("Protocol Activated! ⚔️");
            setTimeout(() => setMotivationMsg(null), 3000);
        }
    };

    // Voice Command Handler
    const handleVoiceCommand = (action) => {
        if (action.type === 'TOGGLE_ZEN') setZenMode(prev => !prev);
        if (action.type === 'START_FOCUS') {
            setMotivationMsg("Focus Mode Initiated! (Manual Start Required)");
            setTimeout(() => setMotivationMsg(null), 3000);
        }
        if (action.type === 'LOG_HABIT') {
            handleUpdate(action.key, 1);
            setMotivationMsg(`Logged: ${action.key.toUpperCase()} ✅`);
            setTimeout(() => setMotivationMsg(null), 3000);
        }
    };

    return (
        <div className={`min-h-screen ${themeColors.bg} text-slate-200 p-4 md:p-8 relative overflow-x-hidden selection:bg-neon-cyan selection:text-deep cursor-none transition-colors duration-1000 ${monkMode ? 'grayscale' : ''}`}>
            <CustomCursor />
            <AIVoiceCommand onCommand={handleVoiceCommand} />

            <AnimatePresence>
                {showVoid && (
                    <TheVoid
                        value={entry.journal}
                        onChange={(val) => handleUpdate('journal', val)}
                        onClose={() => setShowVoid(false)}
                    />
                )}
            </AnimatePresence>

            {/* Ambient Background (Dynamic) */}
            <div className={`fixed inset-0 bg-gradient-to-br ${themeColors.gradient} opacity-30 pointer-events-none transition-all duration-1000`} />
            <div className="fixed top-[-20%] left-[-10%] w-[50vw] h-[50vw] bg-neon-cyan/10 blur-[120px] rounded-full pointer-events-none animate-blob" />
            <div className="fixed bottom-[-20%] right-[-10%] w-[50vw] h-[50vw] bg-neon-purple/10 blur-[120px] rounded-full pointer-events-none animate-blob animation-delay-2000" />

            <ConfettiEngine trigger={showConfetti} />
            <MotivationPopup show={!!motivationMsg} message={motivationMsg} onClose={() => setMotivationMsg(null)} />

            <div className="max-w-7xl mx-auto relative z-10">
                {/* Header */}
                <header className="flex flex-col md:flex-row justify-between items-center mb-10 gap-6">
                    <div>
                        <motion.h1
                            initial={{ x: -20, opacity: 0 }}
                            animate={{ x: 0, opacity: 1 }}
                            className="text-4xl md:text-6xl font-black italic tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-white via-neon-cyan to-neon-purple neon-text"
                        >
                            ANTIGRAVITY
                        </motion.h1>
                        <p className="text-slate-400 mt-2 font-mono text-xs uppercase tracking-[0.2em] flex items-center gap-2">
                            Bharath Life Dashboard v5.0
                            <span className="px-2 py-0.5 rounded-full bg-white/10 text-[10px]">{activeThemeId.toUpperCase()} MODE</span>
                        </p>
                    </div>

                    <div className="flex items-center gap-6">
                        {!zenMode && (
                            <DateNavigator
                                date={date}
                                onChangeDate={changeDate}
                                onToday={() => setDate(todayKey())}
                            />
                        )}

                        <div className="flex gap-2">
                            <Magnetic>
                                <button
                                    onClick={() => setZenMode(!zenMode)}
                                    className={`glass-btn text-xs ${zenMode ? 'bg-neon-purple text-white border-neon-purple' : 'hover:bg-white/10'}`}
                                >
                                    {zenMode ? 'Exit Zen' : 'Zen Mode'}
                                </button>
                            </Magnetic>

                            {!zenMode && (
                                <>
                                    <Magnetic>
                                        <button
                                            onClick={() => setMonkMode(!monkMode)}
                                            className={`glass-btn text-xs ${monkMode ? 'bg-white text-black' : 'hover:bg-white/10'}`}
                                        >
                                            {monkMode ? 'Monk Active' : 'Monk Mode'}
                                        </button>
                                    </Magnetic>
                                    <Magnetic>
                                        <button onClick={manualSave} className="glass-btn text-xs bg-neon-emerald/10 hover:bg-neon-emerald/20 text-neon-emerald border-neon-emerald/30">
                                            Save
                                        </button>
                                    </Magnetic>
                                </>
                            )}
                        </div>

                        {!zenMode && (
                            <div className={`text-[10px] px-2 py-1 rounded-full border ${syncStatus === 'connected' || syncStatus === 'synced' ? 'border-neon-emerald text-neon-emerald' : 'border-slate-600 text-slate-500'}`}>
                                {syncStatus === 'connected' ? '●' : syncStatus === 'syncing' ? '↻' : '○'}
                            </div>
                        )}
                    </div>
                </header>

                {/* Main Grid */}
                <AnimatePresence mode="wait">
                    {zenMode ? (
                        <motion.div
                            key="zen"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.9 }}
                            className="flex flex-col items-center justify-center min-h-[60vh]"
                        >
                            <div className="scale-150">
                                <FocusTimer />
                            </div>
                            <p className="mt-12 text-slate-500 text-sm font-mono animate-pulse">Focus on the process.</p>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="dashboard"
                            initial={{ opacity: 0, y: 20, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: -20, scale: 0.98 }}
                            transition={{ duration: 0.4, ease: "circOut" }}
                            className="grid grid-cols-1 lg:grid-cols-12 gap-6"
                        >

                            {/* Left Column: Stats & Hydration (3 cols) */}
                            <div className="lg:col-span-3 flex flex-col gap-6">
                                <ScoreCard score={score} message={getMotivationMessage(score)} />
                                <LevelUpWidget xp={totalXP} />
                                <TheOracle />
                                <BossWidget weeklyData={weeklyStats.weekData} />
                                <ThePact streaks={topStreaks} />
                                <HydrationWidget
                                    value={entry.hydration}
                                    onChange={(val) => handleUpdate('hydration', val)}
                                />
                                <StreaksPanel streaks={topStreaks} />
                            </div>

                            {/* Middle Column: Habits (Compact Grid) (6 cols) */}
                            <div className="lg:col-span-6 flex flex-col gap-6">
                                <div className="glass-panel p-6">
                                    <div className="flex justify-between items-center mb-4">
                                        <h2 className="text-lg font-bold text-white flex items-center gap-2">
                                            <span className="text-neon-cyan">⚡</span> Protocols
                                        </h2>
                                        <div className="flex bg-white/5 rounded-full p-1">
                                            <button
                                                onClick={() => setViewMode('grid')}
                                                className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${viewMode === 'grid' ? 'bg-neon-cyan text-black' : 'text-slate-400 hover:text-white'}`}
                                            >
                                                GRID
                                            </button>
                                            <button
                                                onClick={() => setViewMode('stack')}
                                                className={`px-3 py-1 rounded-full text-[10px] font-bold transition-all ${viewMode === 'stack' ? 'bg-neon-emerald text-black' : 'text-slate-400 hover:text-white'}`}
                                            >
                                                STACK
                                            </button>
                                        </div>
                                    </div>

                                    {viewMode === 'grid' ? (
                                        <div className="grid grid-cols-2 md:grid-cols-2 gap-3">
                                            {habits.map((h, i) => (
                                                <motion.div
                                                    key={h.key}
                                                    initial={{ opacity: 0, scale: 0.9 }}
                                                    animate={{ opacity: 1, scale: 1 }}
                                                    transition={{ delay: i * 0.03 }}
                                                >
                                                    <HabitCard
                                                        habit={h}
                                                        completed={!!entry[h.key]}
                                                        value={entry[h.key]}
                                                        onToggle={() => toggleHabit(h.key)}
                                                        onChange={(val) => handleUpdate(h.key, val)}
                                                    />
                                                </motion.div>
                                            ))}
                                        </div>
                                    ) : (
                                        <HabitStacks
                                            habits={habits}
                                            entry={entry}
                                            onToggle={toggleHabit}
                                        />
                                    )}
                                </div>

                                <ConsistencyHeatmap data={data} />
                                <NeuralLink />

                                {/* XP Store */}
                                <XPStore
                                    totalXP={availableXP}
                                    unlocks={unlocks}
                                    selectedTheme={userThemeId}
                                    onBuy={buyItem}
                                    onSelect={selectTheme}
                                />
                            </div>

                            {/* Right Column: Analytics & Journal (3 cols) */}
                            <div className="lg:col-span-3 flex flex-col gap-6">
                                <ChallengeWidget
                                    activeProtocol={activeProtocol}
                                    onToggle={toggleProtocol}
                                />
                                <VelocityWidget
                                    habits={habits}
                                    entry={entry}
                                />
                                <FocusTimer />
                                <DreamLab
                                    sleepData={entry.sleepData}
                                    onUpdate={(val) => handleUpdate('sleepData', val)}
                                />

                                <div className="h-[180px]">
                                    <WeeklyChart data={weeklyStats.weekData} />
                                </div>

                                <div className="flex-1 min-h-[200px] max-h-[300px] relative group">
                                    <JournalWidget
                                        value={entry.journal}
                                        onChange={(val) => handleUpdate('journal', val)}
                                    />
                                    <button
                                        onClick={() => setShowVoid(true)}
                                        className="absolute top-4 right-4 text-[10px] bg-white/10 hover:bg-white/20 px-2 py-1 rounded text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        ENTER VOID
                                    </button>
                                </div>
                            </div>

                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

export default App;

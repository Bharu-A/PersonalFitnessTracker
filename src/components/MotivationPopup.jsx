import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function MotivationPopup({ show, message, onClose }) {
    return (
        <AnimatePresence>
            {show && (
                <motion.div
                    initial={{ opacity: 0, y: 50, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.95 }}
                    className="fixed bottom-10 left-1/2 transform -translate-x-1/2 z-50"
                >
                    <div className="glass-panel px-8 py-4 border-neon-cyan/50 bg-deep/80 backdrop-blur-2xl flex items-center gap-4 shadow-[0_0_30px_rgba(6,182,212,0.3)]">
                        <span className="text-3xl animate-bounce">🔥</span>
                        <div>
                            <div className="font-bold text-white text-lg">{message}</div>
                            <div className="text-neon-cyan text-xs uppercase tracking-widest">Keep the momentum</div>
                        </div>
                        <button onClick={onClose} className="ml-4 text-slate-400 hover:text-white">×</button>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}

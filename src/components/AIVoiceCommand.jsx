import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function AIVoiceCommand({ onCommand }) {
    const [isListening, setIsListening] = useState(false);
    const [transcript, setTranscript] = useState('');
    const [feedback, setFeedback] = useState(null);

    useEffect(() => {
        if (!('webkitSpeechRecognition' in window)) {
            setFeedback("Voice API not supported in this browser.");
            return;
        }

        const recognition = new window.webkitSpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        recognition.onstart = () => setIsListening(true);
        recognition.onend = () => setIsListening(false);

        recognition.onresult = (event) => {
            const text = event.results[0][0].transcript.toLowerCase();
            setTranscript(text);
            processCommand(text);
        };

        if (isListening) {
            recognition.start();
        } else {
            recognition.stop();
        }

        return () => recognition.stop();
    }, [isListening]);

    const processCommand = (text) => {
        let action = null;

        // Simple Keyword Matching
        if (text.includes('zen') && text.includes('mode')) action = { type: 'TOGGLE_ZEN' };
        else if (text.includes('focus') && text.includes('start')) action = { type: 'START_FOCUS' };
        else if (text.includes('gym') || text.includes('workout')) action = { type: 'LOG_HABIT', key: 'gym' };
        else if (text.includes('water') || text.includes('hydrate')) action = { type: 'LOG_HABIT', key: 'water' };
        else if (text.includes('read') || text.includes('reading')) action = { type: 'LOG_HABIT', key: 'reading' };
        else if (text.includes('meditate') || text.includes('meditation')) action = { type: 'LOG_HABIT', key: 'meditation' };

        if (action) {
            onCommand(action);
            setFeedback(`Executed: ${text}`);
        } else {
            setFeedback(`Unknown command: "${text}"`);
        }

        setTimeout(() => {
            setTranscript('');
            setFeedback(null);
        }, 3000);
    };

    return (
        <div className="fixed bottom-8 right-8 z-50">
            <AnimatePresence>
                {feedback && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute bottom-full right-0 mb-4 bg-black/80 backdrop-blur-md text-neon-cyan px-4 py-2 rounded-lg border border-neon-cyan/30 text-xs font-mono whitespace-nowrap"
                    >
                        {feedback}
                    </motion.div>
                )}
            </AnimatePresence>

            <button
                onClick={() => setIsListening(!isListening)}
                className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-300 ${isListening ? 'bg-red-500 shadow-[0_0_30px_rgba(239,68,68,0.6)] animate-pulse' : 'bg-neon-cyan/10 hover:bg-neon-cyan/20 border border-neon-cyan/50 text-neon-cyan'}`}
            >
                {isListening ? (
                    <div className="w-6 h-6 bg-white rounded-sm" /> // Stop Icon
                ) : (
                    <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" />
                    </svg>
                )}
            </button>
        </div>
    );
}

'use client';

import { motion } from "framer-motion";
import { Mic, MicOff, X } from "lucide-react";
import { useState, useEffect } from "react";

interface VoiceInterfaceProps {
    planDuration: string;
    onEndSession: () => void;
}

/** Maps plan IDs to their duration in seconds */
const PLAN_DURATION_SECONDS: Record<string, number> = {
    demo: 30,
    short: 3 * 60,
    medium: 5 * 60,
    standard: 10 * 60,
    extended: 20 * 60,
    long: 30 * 60,
    full: 60 * 60,
};

const WAVEFORM_BAR_COUNT = 30;

export function VoiceInterface({ planDuration, onEndSession }: VoiceInterfaceProps) {
    const [isMicrophoneActive, setIsMicrophoneActive] = useState(false);
    const [remainingSeconds, setRemainingSeconds] = useState(PLAN_DURATION_SECONDS[planDuration] || 300);

    useEffect(() => {
        if (remainingSeconds > 0) {
            const timer = setTimeout(() => setRemainingSeconds((prev) => prev - 1), 1000);
            return () => clearTimeout(timer);
        } else {
            onEndSession();
        }
    }, [remainingSeconds, onEndSession]);

    const formattedTime = `${Math.floor(remainingSeconds / 60)}:${(remainingSeconds % 60).toString().padStart(2, '0')}`;

    return (
        <div className="relative h-screen w-full flex flex-col items-center justify-between overflow-hidden bg-slate-950">

            {/* Background Horizon Glow */}
            <div
                className="absolute bottom-[-20%] left-[-20%] w-[140%] h-[50vh] bg-indigo-600/20 blur-[100px] animate-breathe transition-opacity duration-1000"
                style={{ opacity: isMicrophoneActive ? 0.8 : 0.3 }}
            />
            <div className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[60vw] h-[30vh] bg-amber-500/10 blur-[80px] animate-pulse-slow" />

            {/* Top Bar */}
            <motion.div
                initial={{ y: -50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="w-full max-w-4xl flex justify-between items-center p-8 z-20"
            >
                <span className="text-slate-500 text-sm tracking-widest uppercase">Connected to Essence</span>
                <span className="text-slate-400 font-mono text-xs">
                    Session Time: {formattedTime}
                </span>
            </motion.div>

            {/* Main Visualizer Area */}
            <div className="flex-1 w-full flex items-center justify-center relative">
                <motion.div
                    animate={{ opacity: isMicrophoneActive ? 1 : 0 }}
                    transition={{ duration: 0.5 }}
                    className="text-amber-100/50 font-light text-2xl tracking-widest"
                >
                    Listening...
                </motion.div>

                {/* Dynamic Waveform */}
                {isMicrophoneActive && (
                    <WaveformVisualizer barCount={WAVEFORM_BAR_COUNT} />
                )}
            </div>

            {/* Controls */}
            <motion.div
                initial={{ y: 50, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="w-full flex justify-center items-center gap-12 pb-16 z-20"
            >
                <button
                    onClick={() => setIsMicrophoneActive(!isMicrophoneActive)}
                    className="group relative text-slate-400 hover:text-white transition-colors duration-300"
                >
                    {isMicrophoneActive ? <MicOff size={32} strokeWidth={1} /> : <Mic size={32} strokeWidth={1} />}
                    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                        {isMicrophoneActive ? 'Mute' : 'Speak'}
                    </span>
                </button>

                <button
                    onClick={onEndSession}
                    className="group relative text-slate-600 hover:text-red-400 transition-colors duration-300"
                >
                    <X size={32} strokeWidth={1} />
                    <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-[10px] tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity">
                        End
                    </span>
                </button>
            </motion.div>

        </div>
    );
}

// --- Waveform Visualizer subcomponent ---
function WaveformVisualizer({ barCount }: { barCount: number }) {
    return (
        <div className="absolute bottom-0 left-0 w-full h-32 flex items-end justify-center gap-1 opacity-40">
            {[...Array(barCount)].map((_, index) => (
                <motion.div
                    key={index}
                    className="w-1 bg-indigo-300/20 rounded-t-full"
                    animate={{
                        height: [20, Math.random() * 100 + 20, 20],
                        opacity: [0.2, 0.6, 0.2],
                    }}
                    transition={{
                        duration: 0.5 + Math.random(),
                        repeat: Infinity,
                        ease: "easeInOut",
                    }}
                />
            ))}
        </div>
    );
}

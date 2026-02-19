'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronDown, X } from 'lucide-react';
import Image from 'next/image';

// --- Types ---
type ViewState = 'landing' | 'identification' | 'duration' | 'active';

interface DurationOption {
    id: string;
    label: string;
    price: string;
    duration: number; // seconds
}

const DURATION_OPTIONS: DurationOption[] = [
    { id: '30sec', label: '30 SEC', price: '₹49', duration: 30 },
    { id: '15min', label: '15 MIN', price: '₹299', duration: 900 },
    { id: '20min', label: '20 MIN', price: '₹399', duration: 1200 },
    { id: '30min', label: '30 MIN', price: '₹599', duration: 1800 },
    { id: '60min', label: '60 MIN', price: '₹999', duration: 3600 },
];

// --- Main Component ---
export function ImmersiveExperience() {
    const [view, setView] = useState<ViewState>('landing');
    const [selectedDuration, setSelectedDuration] = useState<DurationOption | null>(null);
    const [timeLeft, setTimeLeft] = useState(0);

    const handleStartSession = () => setView('identification');
    const handleContinueAsGuest = () => setView('duration');

    const handleSelectDuration = (option: DurationOption) => {
        setSelectedDuration(option);
    };

    const handleBeginSession = () => {
        if (!selectedDuration) return;
        setTimeLeft(selectedDuration.duration);
        setView('active');
    };

    const handleEnd = useCallback(() => {
        setView('landing');
        setSelectedDuration(null);
        setTimeLeft(0);
    }, []);

    // Timer
    useEffect(() => {
        let timer: NodeJS.Timeout;
        if (view === 'active' && timeLeft > 0) {
            timer = setTimeout(() => setTimeLeft((prev) => prev - 1), 1000);
        } else if (timeLeft === 0 && view === 'active') {
            handleEnd();
        }
        return () => clearTimeout(timer);
    }, [timeLeft, view, handleEnd]);

    const formatTime = (seconds: number) => {
        const m = Math.floor(seconds / 60).toString().padStart(2, '0');
        const s = (seconds % 60).toString().padStart(2, '0');
        return `${m}:${s}`;
    };

    return (
        <section className="relative h-screen w-full overflow-hidden font-body selection:bg-soft-purple/30">
            {/* --- Persistent Background Layer --- */}
            {/* --- Persistent Background Layer --- */}
            {/* --- Persistent Background Layer --- */}
            <div
                className="absolute inset-0 z-0"
                style={{
                    background: 'linear-gradient(135deg, #1a0a2e 0%, #3d0a1e 40%, #2a0a35 70%, #1a1a3a 100%)'
                }}
            />

            {/* --- Content Layer --- */}
            <div className="relative z-10 w-full h-full">
                <AnimatePresence>
                    {view === 'landing' && (
                        <LandingView key="landing" onStart={handleStartSession} />
                    )}
                    {view === 'identification' && (
                        <IdentificationView key="identification" onContinue={handleContinueAsGuest} />
                    )}
                    {view === 'duration' && (
                        <DurationView
                            key="duration"
                            options={DURATION_OPTIONS}
                            selected={selectedDuration}
                            onSelect={handleSelectDuration}
                            onBegin={handleBeginSession}
                        />
                    )}
                    {view === 'active' && (
                        <ActiveView
                            key="active"
                            timeLeft={timeLeft}
                            formatTime={formatTime}
                            onEnd={handleEnd}
                        />
                    )}
                </AnimatePresence>
            </div>

            {/* Global N badge */}
            <div className="absolute bottom-6 left-6 w-8 h-8 rounded-full bg-white/10 flex items-center justify-center z-50 pointer-events-none">
                <span className="text-white text-xs font-bold">N</span>
            </div>
        </section>
    );
}

// --- Landing View ---
function LandingView({ onStart }: { onStart: () => void }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full h-full relative"
        >
            {/* Left Content */}
            <div className="absolute left-8 md:left-16 lg:left-24 top-1/2 -translate-y-1/2 z-20">
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                >
                    <p className="text-soft-purple text-sm md:text-base font-semibold tracking-wider mb-4">
                        • YOGI, MYSTIC & VISIONARY
                    </p>
                    <h1
                        className="text-white font-heading leading-[0.9] tracking-tight"
                        style={{ fontSize: 'clamp(3rem, 8vw, 6rem)' }}
                    >
                        Sadhguru.
                    </h1>
                </motion.div>

                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3, duration: 0.3 }}
                    onClick={onStart}
                    className="mt-10 px-8 py-3 rounded-full border-2 border-white/80 text-white text-sm font-semibold tracking-wider hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-2 cursor-pointer"
                >
                    Start Session <span className="text-lg">→</span>
                </motion.button>
            </div>

            {/* Right Image — organic blob shape */}
            <div className="absolute right-0 top-0 w-[55%] h-full z-10 flex items-center justify-center">
                <div
                    className="relative w-[80%] h-[85%]"
                    style={{
                        borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
                        overflow: 'hidden',
                    }}
                >
                    <Image
                        src="/assets/Sadhguru.jpg"
                        alt="Sreemukhi"
                        fill
                        className="object-cover object-center"
                        priority
                    />
                    {/* Golden rim glow */}
                    <div
                        className="absolute inset-0 pointer-events-none"
                        style={{
                            borderRadius: 'inherit',
                            boxShadow: 'inset 0 0 60px rgba(180, 130, 50, 0.3), 0 0 80px rgba(100, 50, 20, 0.4)',
                        }}
                    />
                </div>
            </div>
        </motion.div>
    );
}

// --- Blurred Backdrop Wrapper ---
function BlurredBackdrop({ children }: { children: React.ReactNode }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="w-full h-full relative flex items-center justify-center"
        >
            {/* Background Image (Syncs with Landing) */}
            <div className="absolute right-0 top-0 w-[55%] h-full z-0 flex items-center justify-center opacity-30 blur-sm pointer-events-none">
                <div
                    className="relative w-[80%] h-[85%]"
                    style={{
                        borderRadius: '30% 70% 70% 30% / 30% 30% 70% 70%',
                        overflow: 'hidden',
                    }}
                >
                    <Image
                        src="/assets/Sadhguru.jpg"
                        alt=""
                        fill
                        className="object-cover object-center"
                    />
                </div>
            </div>

            {/* Blur overlay */}
            <div className="absolute inset-0 backdrop-blur-md bg-black/40 z-10" />

            {/* Card content */}
            <div className="relative z-20 w-full h-full flex items-center justify-center pointer-events-auto">
                {children}
            </div>
        </motion.div>
    );
}

// --- Identification View ---
function IdentificationView({ onContinue }: { onContinue: () => void }) {
    return (
        <BlurredBackdrop>
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="w-[90%] max-w-md rounded-2xl p-8 md:p-10"
                style={{
                    background: 'linear-gradient(160deg, rgba(60, 20, 60, 0.8) 0%, rgba(30, 10, 40, 0.9) 100%)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    backdropFilter: 'blur(20px)',
                }}
            >
                <h2 className="text-white text-2xl md:text-3xl font-heading font-bold mb-2">
                    Identification.
                </h2>
                <p className="text-white/50 text-sm mb-8">
                    Choose how you would like to proceed.
                </p>
                <button
                    onClick={onContinue}
                    className="w-full py-3.5 rounded-full bg-white text-black font-semibold text-sm tracking-wide hover:bg-white/90 transition-colors cursor-pointer"
                >
                    Continue as Guest
                </button>
            </motion.div>
        </BlurredBackdrop>
    );
}

// --- Duration View ---
function DurationView({
    options,
    selected,
    onSelect,
    onBegin,
}: {
    options: DurationOption[];
    selected: DurationOption | null;
    onSelect: (option: DurationOption) => void;
    onBegin: () => void;
}) {
    return (
        <BlurredBackdrop>
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.1 }}
                className="w-[90%] max-w-md rounded-2xl p-8 md:p-10"
                style={{
                    background: 'linear-gradient(160deg, rgba(60, 20, 60, 0.8) 0%, rgba(30, 10, 40, 0.9) 100%)',
                    border: '1px solid rgba(255, 255, 255, 0.08)',
                    backdropFilter: 'blur(20px)',
                }}
            >
                <h2 className="text-white text-2xl md:text-3xl font-heading font-bold mb-2">
                    Duration.
                </h2>
                <p className="text-white/50 text-sm mb-8">
                    Select your preferred session length.
                </p>

                {/* Pricing Grid */}
                <div className="grid grid-cols-3 gap-3 mb-4">
                    {options.slice(0, 3).map((option) => (
                        <button
                            key={option.id}
                            onClick={() => onSelect(option)}
                            className={`
                                rounded-xl py-4 px-3 text-center transition-all duration-200 border cursor-pointer
                                ${selected?.id === option.id
                                    ? 'border-soft-purple bg-soft-purple/20 text-white'
                                    : 'border-white/10 bg-white/5 text-white/70 hover:border-white/25 hover:bg-white/10'
                                }
                            `}
                        >
                            <div className="text-[11px] tracking-wider font-semibold mb-1 opacity-70">
                                {option.label}
                            </div>
                            <div className="text-base font-bold">{option.price}</div>
                        </button>
                    ))}
                </div>
                <div className="grid grid-cols-2 gap-3 mb-8">
                    {options.slice(3).map((option) => (
                        <button
                            key={option.id}
                            onClick={() => onSelect(option)}
                            className={`
                                rounded-xl py-4 px-3 text-center transition-all duration-200 border cursor-pointer
                                ${selected?.id === option.id
                                    ? 'border-soft-purple bg-soft-purple/20 text-white'
                                    : 'border-white/10 bg-white/5 text-white/70 hover:border-white/25 hover:bg-white/10'
                                }
                            `}
                        >
                            <div className="text-[11px] tracking-wider font-semibold mb-1 opacity-70">
                                {option.label}
                            </div>
                            <div className="text-base font-bold">{option.price}</div>
                        </button>
                    ))}
                </div>

                {/* Begin Session Button */}
                <button
                    onClick={onBegin}
                    disabled={!selected}
                    className={`
                        w-full py-3.5 rounded-full font-semibold text-sm tracking-wide transition-all duration-300
                        ${selected
                            ? 'bg-gradient-to-r from-soft-purple to-pink-accent text-white hover:opacity-90 cursor-pointer'
                            : 'bg-white/10 text-white/30 cursor-not-allowed'
                        }
                    `}
                >
                    Begin Session
                </button>
            </motion.div>
        </BlurredBackdrop>
    );
}

// --- Active Session View ---
function ActiveView({
    timeLeft,
    formatTime,
    onEnd,
}: {
    timeLeft: number;
    formatTime: (s: number) => string;
    onEnd: () => void;
}) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="w-full h-full flex flex-col items-center justify-center relative"
        >
            {/* Ambient glow behind circle */}
            <div
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[55%] w-[500px] h-[500px] md:w-[600px] md:h-[600px] rounded-full pointer-events-none"
                style={{
                    background: 'radial-gradient(circle, rgba(140, 50, 120, 0.4) 0%, rgba(80, 30, 80, 0.2) 40%, transparent 70%)',
                }}
            />

            {/* Close Button */}
            <motion.button
                onClick={onEnd}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="absolute top-8 right-8 z-50 w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white/70 hover:text-white transition-all duration-300 cursor-pointer"
            >
                <X size={24} />
            </motion.button>

            {/* Circular portrait */}
            <div className="relative z-10">
                <div
                    className="w-[280px] h-[280px] md:w-[340px] md:h-[340px] rounded-full overflow-hidden relative"
                    style={{
                        boxShadow: '0 0 60px rgba(140, 50, 120, 0.5), 0 0 120px rgba(100, 30, 100, 0.3)',
                    }}
                >
                    <Image
                        src="/assets/Sadhguru.jpg"
                        alt="Sreemukhi"
                        fill
                        className="object-cover object-center"
                    />
                </div>

                {/* SPEAKING badge */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4 }}
                    className="absolute -bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-2 bg-black/60 backdrop-blur-sm rounded-full px-5 py-2 border border-white/10"
                >
                    <span className="w-2.5 h-2.5 rounded-full bg-green-500 animate-pulse" />
                    <span className="text-white text-xs font-bold tracking-widest uppercase">
                        Speaking
                    </span>
                </motion.div>
            </div>

            {/* Timer */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5, duration: 0.3 }}
                className="mt-12 flex flex-col items-center z-10"
            >
                <span className="text-white/40 text-xs tracking-[0.3em] uppercase mb-2">
                    Time Left
                </span>
                <div className="flex items-center gap-3">
                    <span className="text-white text-4xl md:text-5xl font-light tracking-wider font-mono">
                        {formatTime(timeLeft)}
                    </span>
                </div>
            </motion.div>
        </motion.div>
    );
}

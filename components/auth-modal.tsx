'use client';

import { motion } from "framer-motion";

interface AuthModalProps {
    onClose: () => void;
    onLogin: (method: 'google' | 'guest') => void;
}

// ... imports

export function AuthModal({ onClose, onLogin }: AuthModalProps) {
    return (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center p-6">

            {/* Full Screen Blur Backdrop */}
            <motion.div
                initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
                animate={{ opacity: 1, backdropFilter: "blur(24px)" }}
                exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
                transition={{ duration: 0.4 }}
                onClick={onClose}
                className="absolute inset-0 bg-slate-950/60 cursor-pointer"
            />

            {/* Glass Card Content */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ delay: 0, duration: 0.3 }}
                className="relative z-50 p-12 rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl flex flex-col items-center text-center space-y-10 max-w-sm w-full"
            >
                <h2 className="text-3xl font-heading font-light text-white tracking-widest">Identify Yourself</h2>

                <button
                    onClick={() => onLogin('guest')}
                    className="group relative w-full py-4 px-6 rounded-xl bg-white/10 hover:bg-white/20 border border-white/5 transition-all duration-300 overflow-hidden"
                >
                    <span className="relative z-10 text-xl font-light text-white tracking-widest uppercase group-hover:text-amber-100 transition-colors">
                        Begin Session
                    </span>

                    {/* Hover Glow */}
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-in-out" />
                </button>

                <button
                    onClick={onClose}
                    className="text-slate-500 text-xs hover:text-slate-300 transition-colors tracking-widest uppercase"
                >
                    Dismiss
                </button>

            </motion.div>
        </div>
    );
}

'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Image from 'next/image';

interface HeroProps {
    onStart: () => void;
}

export function Hero({ onStart }: HeroProps) {
    return (
        <section className="relative h-screen w-full flex flex-col justify-between overflow-hidden px-4 md:px-12 py-12">

            {/* Background Ambience - Fluid Blobs */}
            <div className="absolute top-[-20%] left-[-10%] w-[60vw] h-[60vw] bg-stone-800/20 rounded-full blur-[120px] animate-morph mix-blend-screen opacity-40" />

            {/* Massive Heading - Architectural Layout */}
            <div className="relative z-20 mt-20">
                <motion.h1
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="text-[12vw] leading-[0.8] font-heading font-normal tracking-tighter text-foreground/90 mix-blend-normal"
                >
                    Sadhguru
                </motion.h1>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.6 }}
                    className="flex flex-col md:flex-row gap-6 md:items-end mt-4 ml-2"
                >
                    <span className="text-amber-100/60 font-light tracking-[0.2em] uppercase text-sm md:text-base">
                        Yogi • Mystic • Visionary
                    </span>
                    <span className="h-[1px] w-12 bg-white/20 hidden md:block mb-2" />
                    <p className="text-slate-400 text-sm md:text-base font-light max-w-sm">
                        A dialogue with wisdom. <br />
                        Speak to the essence, find your clarity.
                    </p>
                </motion.div>
            </div>

            {/* CTA - Minimalist Floating Link */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, duration: 0.6 }}
                className="relative z-20"
            >
                <button
                    onClick={onStart}
                    className="group flex items-center gap-6 text-white text-xl md:text-2xl font-light tracking-widest hover:text-amber-100 transition-colors"
                >
                    <span className="relative">
                        Begin Conversation
                        <span className="absolute -bottom-2 left-0 w-0 h-[1px] bg-white group-hover:w-full transition-all duration-700 ease-in-out" />
                    </span>
                    <ArrowRight className="w-5 h-5 text-white/50 group-hover:translate-x-4 transition-transform duration-700" />
                </button>
            </motion.div>

            {/* Hero Image Slot - Bottom Right & Smaller */}
            <motion.div
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, ease: "easeOut" }}
                className="absolute bottom-0 right-0 z-10 h-[70vh] w-[80vw] md:w-[45vw] pointer-events-none mix-blend-lighten opacity-80"
            >
                <div className="relative w-full h-full">
                    <Image
                        src="/Sadguru.jpg"
                        alt="Sadhguru"
                        fill
                        className="object-contain object-bottom md:object-right-bottom"
                        style={{
                            maskImage: 'linear-gradient(to top, black 80%, transparent 100%)',
                            WebkitMaskImage: 'linear-gradient(to top, black 80%, transparent 100%)'
                        }}
                    />
                    {/* Soft glow behind the image for better integration */}
                    <div className="absolute inset-0 bg-gradient-to-l from-black/20 to-transparent" />
                </div>
            </motion.div>

        </section>
    );
}

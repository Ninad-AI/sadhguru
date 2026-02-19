'use client';

import { motion } from "framer-motion";

interface PricingPlan {
    id: string;
    duration: string;
    price: string;
    features: string[];
    recommended?: boolean;
}

const plans: PricingPlan[] = [
    { id: 'demo', duration: '30 Seconds', price: '₹20', features: ['Quick glimpse', 'Basic wisdom'] },
    { id: 'short', duration: '3 Minutes', price: '₹69', features: ['Focused answer', 'Brief meditation'] },
    { id: 'standard', duration: '10 Minutes', price: '₹249', features: ['Full session', 'Guided practice'], recommended: true },
    { id: 'long', duration: '30 Minutes', price: '₹899', features: ['Comprehensive', 'Life changing'] },
];

interface PricingPlansProps {
    onSelectPlan: (planId: string) => void;
    onBack: () => void;
}

export function PricingPlans({ onSelectPlan, onBack }: PricingPlansProps) {
    return (
        <div className="relative min-h-screen w-full flex flex-col items-center justify-center px-6 overflow-hidden">

            {/* Back Text Link */}
            <motion.button
                onClick={onBack}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="fixed top-12 left-12 text-white/30 hover:text-white transition-colors tracking-widest text-xs uppercase z-50 mix-blend-difference"
            >
                Return
            </motion.button>

            <div className="relative z-10 w-full max-w-5xl text-center">
                <motion.h2
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-4xl md:text-5xl font-heading font-light text-white/50 mb-32 tracking-[0.2em] uppercase"
                >
                    Menu of <span className="text-white">Moments</span>
                </motion.h2>

                <div className="grid grid-cols-1 gap-20">
                    {plans.map((plan, index) => (
                        <motion.div
                            key={plan.id}
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.05 }}
                            onClick={() => onSelectPlan(plan.id)}
                            className="group relative cursor-pointer flex flex-col items-center"
                        >
                            <div className="flex items-baseline gap-4 relative z-10 transition-transform duration-700 group-hover:scale-110">
                                <span className="text-6xl md:text-9xl font-heading font-normal text-white/20 group-hover:text-white transition-colors duration-500">
                                    {plan.duration.split(' ')[0]}
                                </span>
                                <span className="text-xl md:text-3xl font-light text-white/40 group-hover:text-white/80 uppercase tracking-widest transition-colors duration-500">
                                    {plan.duration.split(' ').slice(1).join(' ')}
                                </span>
                            </div>

                            {/* Price reveal on hover */}
                            <div className="overflow-hidden h-0 group-hover:h-auto transition-all duration-500 mt-2">
                                <span className="text-amber-200/60 font-mono text-lg tracking-widest">{plan.price}</span>
                            </div>

                        </motion.div>
                    ))}
                </div>
            </div>

        </div>
    );
}

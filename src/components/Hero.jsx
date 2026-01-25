import React from 'react';
import { motion } from 'framer-motion';
import MidnightTide from './ui/MidnightTide';
import MagneticButton from './ui/MagneticButton';
import Typewriter from './ui/Typewriter';

const Hero = () => {
    return (
        <section className="relative w-full overflow-hidden pt-20 pb-16 md:pt-32 md:pb-24 mt-16">
            <MidnightTide />

            <div className="relative z-10 flex flex-col items-center justify-center text-center px-4 max-w-5xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="mb-8 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-electric-violet/20 bg-electric-violet/5"
                >
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electric-violet opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-electric-violet"></span>
                    </span>
                    <span className="text-sm font-body text-electric-violet tracking-wide">Accepting builders now — applications rolling</span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.1 }}
                    className="text-5xl md:text-8xl font-gothic text-silver mb-6 leading-tight min-h-[1.2em]"
                >
                    <Typewriter />
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="text-lg md:text-xl text-blue-grey max-w-2xl mb-10 leading-relaxed"
                >
                    Stop building side projects that go nowhere. We connect high-velocity builders with creators who have the audience. You execute. We distribute.
                </motion.p>

                <MagneticButton>
                    <motion.button
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(45, 212, 191, 0.6)" }}
                        whileTap={{ scale: 0.98 }}
                        transition={{ duration: 0.3, delay: 0.3 }}
                        onClick={() => document.getElementById('vibe-check').scrollIntoView({ behavior: 'smooth' })}
                        className="px-8 py-3 bg-electric-violet text-midnight font-bold rounded-lg shadow-glow hover:bg-teal-400 transition-all duration-300"
                    >
                        Apply to Build
                    </motion.button>
                </MagneticButton>
            </div>
        </section>
    );
};

export default Hero;

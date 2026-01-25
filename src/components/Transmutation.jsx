import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Transmutation = () => {
    const textToType = "Build me a dashboard that tracks monthly revenue with a dark mode aesthetic and real-time analytics...";
    const [typedText, setTypedText] = useState("");
    const [showUI, setShowUI] = useState(false);

    useEffect(() => {
        let currentIndex = 0;
        const interval = setInterval(() => {
            if (currentIndex <= textToType.length) {
                setTypedText(textToType.slice(0, currentIndex));
                currentIndex++;
            } else {
                clearInterval(interval);
                setShowUI(true);
                setTimeout(() => {
                    // Reset loop
                    setTypedText("");
                    setShowUI(false);
                    currentIndex = 0;
                    // Wait a bit before restarting typing would require slightly more complex logic, 
                    // but let's just let the effect interval restart naturally or clear/restart logic.
                    // Actually cleanest is to clear interval and restart loop
                }, 6000);
            }
        }, 50);

        const loop = setInterval(() => {
            // quick hack to restart the typing animation
            if (currentIndex > textToType.length + 100) { // arbitrary wait
                currentIndex = 0;
                setShowUI(false);
            }
        }, 10000);

        return () => {
            clearInterval(interval);
            clearInterval(loop);
        }
    }, []);

    // Better loop logic
    useEffect(() => {
        const typeLoop = async () => {
            while (true) {
                // Type
                for (let i = 0; i <= textToType.length; i++) {
                    setTypedText(textToType.slice(0, i));
                    await new Promise(r => setTimeout(r, 40));
                }

                // Show UI
                setShowUI(true);
                await new Promise(r => setTimeout(r, 4000));

                // Reset
                setShowUI(false);
                setTypedText("");
                await new Promise(r => setTimeout(r, 1000));
            }
        };
        typeLoop();
    }, []);

    return (
        <section className="py-24 px-4 bg-midnight relative overflow-hidden">
            {/* Background Decoration */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-electric-violet/5 blur-[100px] rounded-full pointer-events-none" />

            <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
                {/* Left Column: The Prompt */}
                <div className="font-mono text-lg md:text-2xl text-silver h-48">
                    <span className="text-electric-violet mr-2">{'>'}</span>
                    {typedText}
                    <motion.span
                        animate={{ opacity: [0, 1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.8 }}
                        className="inline-block w-3 h-6 bg-electric-violet ml-1 align-middle"
                    />
                    <div className="mt-8">
                        <p className="text-sm font-sans text-slate-500 uppercase tracking-widest mb-2 font-semibold">Status</p>
                        <div className="flex items-center gap-2">
                            <div className={`w-3 h-3 rounded-full ${showUI ? 'bg-teal-500 shadow-[0_0_10px_#14b8a6]' : 'bg-yellow-500 animate-pulse'}`} />
                            <span className="text-slate-300 font-sans">{showUI ? 'Deployed' : 'Transmuting...'}</span>
                        </div>
                    </div>
                </div>

                {/* Center Beam (Visual only for now, can be enhanced with SVG lines connecting sides) */}

                {/* Right Column: The Result */}
                <div className="relative h-[400px] w-full bg-surface border border-slate-700 rounded-xl shadow-2xl overflow-hidden p-6 perspective-1000">
                    {!showUI && (
                        <div className="absolute inset-0 flex items-center justify-center">
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
                                className="w-16 h-16 border-4 border-electric-violet border-t-transparent rounded-full"
                                style={{ borderRadius: '50%' }}
                            />
                        </div>
                    )}

                    <AnimatePresence>
                        {showUI && (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 1.1 }}
                                transition={{ duration: 0.5 }}
                                className="h-full flex flex-col gap-4"
                            >
                                {/* Dashboard Mockup Elements */}
                                <div className="flex justify-between items-center mb-4">
                                    <motion.div
                                        initial={{ width: 0 }} animate={{ width: "40%" }} transition={{ delay: 0.2 }}
                                        className="h-8 bg-slate-800 rounded"
                                    />
                                    <motion.div
                                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.4 }}
                                        className="flex gap-2"
                                    >
                                        <div className="w-8 h-8 bg-slate-800 rounded-full" />
                                        <div className="w-8 h-8 bg-electric-violet rounded-full" />
                                    </motion.div>
                                </div>

                                <div className="grid grid-cols-3 gap-4 mb-4">
                                    {[1, 2, 3].map((i) => (
                                        <motion.div
                                            key={i}
                                            initial={{ y: 20, opacity: 0 }}
                                            animate={{ y: 0, opacity: 1 }}
                                            transition={{ delay: 0.4 + (i * 0.1) }}
                                            className="h-24 bg-slate-900 rounded border border-slate-800 p-3"
                                        >
                                            <div className="w-8 h-8 bg-slate-800 rounded mb-2" />
                                            <div className="w-16 h-2 bg-slate-800 rounded" />
                                        </motion.div>
                                    ))}
                                </div>

                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: "100%" }}
                                    transition={{ delay: 0.8 }}
                                    className="flex-1 bg-slate-900 rounded border border-slate-800 relative overflow-hidden"
                                >
                                    {/* Fake Graph */}
                                    <svg className="absolute bottom-0 left-0 w-full h-2/3" preserveAspectRatio="none">
                                        <motion.path
                                            d="M0,100 C150,50 250,80 400,20 L500,60"
                                            fill="none"
                                            stroke="#2DD4BF"
                                            strokeWidth="3"
                                            initial={{ pathLength: 0 }}
                                            animate={{ pathLength: 1 }}
                                            transition={{ duration: 1.5, delay: 1 }}
                                        />
                                        <motion.path
                                            d="M0,100 L0,100 C150,50 250,80 400,20 L500,60 L500,200 L0,200 Z"
                                            fill="rgba(45, 212, 191, 0.1)"
                                            stroke="none"
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ duration: 1, delay: 1.5 }}
                                        />
                                    </svg>
                                </motion.div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>

            <div className="text-center mt-12">
                <p className="font-gothic text-3xl text-slate-700">You speak. It builds. We ship.</p>
            </div>
        </section>
    );
};

export default Transmutation;

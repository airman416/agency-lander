import React from 'react';
import { motion } from 'framer-motion';

const MidnightTide = () => {
    return (
        <div
            className="absolute bottom-0 left-0 right-0 w-full h-[60vh] overflow-hidden pointer-events-none -z-10"
            style={{
                maskImage: 'linear-gradient(to bottom, black 0%, black 60%, transparent 100%), linear-gradient(to right, transparent 0%, black 20%, black 80%, transparent 100%)',
                WebkitMaskImage: 'linear-gradient(to bottom, black 0%, black 60%, transparent 100%), linear-gradient(to right, transparent 0%, black 20%, black 80%, transparent 100%)',
                maskComposite: 'intersect',
                WebkitMaskComposite: 'source-in'
            }}
        >
            <div className="absolute inset-0 flex items-end justify-center">
                {/* Gradient Definition */}
                <svg className="absolute w-0 h-0">
                    <defs>
                        <linearGradient id="tide-gradient" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="0%" stopColor="rgba(45, 212, 191, 0.08)" />
                            <stop offset="100%" stopColor="rgba(2, 6, 23, 0)" />
                        </linearGradient>
                    </defs>
                </svg>

                {/* Layer 1 - Furthest/Slowest */}
                <motion.div className="absolute bottom-0 w-full h-full">
                    <svg className="absolute bottom-0 left-0 w-full h-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
                        <motion.path
                            fill="url(#tide-gradient)"
                            d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                            animate={{
                                y: [0, -20, 0],
                                scaleY: [1, 1.05, 1]
                            }}
                            transition={{
                                duration: 15,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }}
                        />
                    </svg>
                </motion.div>

                {/* Layer 2 - Mid */}
                <motion.div className="absolute bottom-0 w-full h-full">
                    <svg className="absolute bottom-0 left-0 w-full h-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
                        <motion.path
                            fill="url(#tide-gradient)"
                            d="M0,160L48,176C96,192,192,224,288,224C384,224,480,192,576,165.3C672,139,768,117,864,128C960,139,1056,181,1152,197.3C1248,213,1344,203,1392,197.3L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                            animate={{
                                y: [0, -30, 0],
                                scaleY: [1, 1.1, 1]
                            }}
                            transition={{
                                duration: 10,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 1
                            }}
                        />
                    </svg>
                </motion.div>

                {/* Layer 3 - Closest/Fastest */}
                <motion.div className="absolute bottom-0 w-full h-full">
                    <svg className="absolute bottom-0 left-0 w-full h-full" viewBox="0 0 1440 320" preserveAspectRatio="none">
                        <motion.path
                            fill="url(#tide-gradient)"
                            d="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,122.7C960,117,1056,171,1152,197.3C1248,224,1344,224,1392,224L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
                            animate={{
                                y: [0, -25, 0],
                                scaleY: [1, 1.15, 1]
                            }}
                            transition={{
                                duration: 7,
                                repeat: Infinity,
                                ease: "easeInOut",
                                delay: 2
                            }}
                        />
                    </svg>
                </motion.div>
            </div>
        </div>
    );
};

export default MidnightTide;

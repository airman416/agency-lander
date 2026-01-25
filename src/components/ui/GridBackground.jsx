import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const GridBackground = () => {
    // Generate random positions for "shooting stars"
    const [beams, setBeams] = useState([]);

    useEffect(() => {
        const interval = setInterval(() => {
            const newBeam = {
                id: Date.now(),
                x: Math.random() * 100, // percentage
                delay: Math.random() * 2
            };
            setBeams(prev => [...prev.slice(-4), newBeam]); // Keep only last 5
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="absolute inset-0 overflow-hidden pointer-events-none -z-10 bg-midnight">
            {/* Sonar Pulse */}
            <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
                transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-electric-violet/5 blur-3xl"
            />

            {/* Flowing Lines */}
            <div className="absolute inset-0 flex flex-col justify-between opacity-20">
                {Array.from({ length: 6 }).map((_, i) => (
                    <motion.div
                        key={i}
                        animate={{
                            x: [0, 50, 0],
                            y: [0, 20, 0]
                        }}
                        transition={{
                            duration: 10 + i * 2,
                            repeat: Infinity,
                            ease: "easeInOut",
                            delay: i
                        }}
                        className="w-[200%] h-[1px] bg-gradient-to-r from-transparent via-electric-violet to-transparent"
                        style={{ marginLeft: '-50%' }}
                    />
                ))}
            </div>
        </div>
    );
};

export default GridBackground;

import React from 'react';
import { motion } from 'framer-motion';

const Marquee = () => {
    const tags = [
        "React", "SwiftUI", "Supabase", "Claude 3.5", "GPT-4o", "Stripe", "Framer Motion", "TailwindCSS", "PostgreSQL", "Next.js", "TypeScript", "Vercel"
    ];

    // Double the tags to ensure smooth looping
    const marqueeTags = [...tags, ...tags, ...tags];

    return (
        <div className="w-full py-8 bg-midnight border-y border-slate-900 border-opacity-50 overflow-hidden relative z-10 flex">
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-midnight to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-midnight to-transparent z-10" />

            <motion.div
                className="flex whitespace-nowrap"
                animate={{ x: [0, -1000] }}
                transition={{
                    x: {
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: 30,
                        ease: "linear",
                    },
                }}
            >
                {marqueeTags.map((tag, index) => (
                    <span
                        key={index}
                        className="mx-8 text-2xl font-gothic text-slate-600 hover:text-electric-violet hover:shadow-glow transition-all duration-300 cursor-default"
                        style={{ textShadow: '0 0 10px rgba(45, 212, 191, 0)' }}
                        onMouseEnter={(e) => {
                            e.target.style.textShadow = '0 0 15px rgba(45, 212, 191, 0.8)';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.textShadow = 'none';
                        }}
                    >
                        {tag}
                    </span>
                ))}
            </motion.div>
        </div>
    );
};

export default Marquee;

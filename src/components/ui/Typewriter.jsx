import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Typewriter = () => {
    const phrases = ["Code.", "Vibe.", "Ship."];
    const [index, setIndex] = useState(0);
    const [subIndex, setSubIndex] = useState(0);
    const [reverse, setReverse] = useState(false);

    // Typing logic
    useEffect(() => {
        // If we've reached the final phrase ("Ship.") and finished typing it, stop.
        if (index === phrases.length - 1 && subIndex === phrases[index].length && !reverse) {
            return;
        }

        if (subIndex === phrases[index].length + 1 && !reverse) {
            // Phrase fully typed, wait then delete (unless it's the last one)
            if (index < phrases.length - 1) {
                setTimeout(() => setReverse(true), 1000);
            }
            return;
        }

        if (subIndex === 0 && reverse) {
            setReverse(false);
            setIndex((prev) => prev + 1);
            return;
        }

        const timeout = setTimeout(() => {
            setSubIndex((prev) => prev + (reverse ? -1 : 1));
        }, Math.max(reverse ? 75 : subIndex === phrases[index].length ? 1000 : 150, parseInt(Math.random() * 350)));

        return () => clearTimeout(timeout);
    }, [subIndex, index, reverse, phrases]);

    return (
        <span>
            Get Paid to {phrases[index].substring(0, subIndex)}
            <motion.span
                animate={{ opacity: [0, 1, 0] }}
                transition={{ duration: 0.8, repeat: Infinity, ease: "linear" }}
                className="text-electric-violet inline-block ml-1 w-[3px] h-[0.8em] bg-electric-violet align-middle"
            />
        </span>
    );
};

export default Typewriter;

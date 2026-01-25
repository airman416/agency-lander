import React from 'react';
import { motion } from 'framer-motion';

const Navbar = () => {
    return (
        <motion.nav
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex justify-between items-center px-8 py-6 max-w-7xl mx-auto"
        >
            <div className="flex items-center space-x-4">
                <img src="/helmlabs.svg" alt="HelmLabs" className="h-14" />
                <span className="text-3xl font-gothic text-silver tracking-tight">Helm Labs</span>
            </div>
            <div className="flex items-center gap-6">

                <button
                    onClick={() => document.getElementById('vibe-check').scrollIntoView({ behavior: 'smooth' })}
                    className="px-5 py-2 border border-electric-violet text-electric-violet hover:bg-electric-violet/10 rounded-md font-medium transition-all duration-300"
                >
                    Apply to Build
                </button>
            </div>
        </motion.nav>
    );
};

export default Navbar;

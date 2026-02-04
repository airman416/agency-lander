import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import HowItWorks from '../components/HowItWorks';
import VibeCheckForm from '../components/VibeCheckForm';
import ScrollProgress from '../components/ui/ScrollProgress';
import Spotlight from '../components/ui/Spotlight';
import Marquee from '../components/ui/Marquee';
import Transmutation from '../components/Transmutation';
import IronFilings from '../components/ui/IronFilings';

function Careers() {
    return (
        <div className="min-h-screen selection:bg-electric-violet selection:text-white relative">
            <div className="fixed inset-0 bg-midnight -z-50" />
            <ScrollProgress />
            <Spotlight />

            <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-electric-violet/10 via-transparent to-transparent pointer-events-none -z-10" />
            <IronFilings />

            <div className="relative z-10">
                <Navbar />
                <main>
                    <Hero />
                    <Marquee />
                    <Transmutation />
                    <HowItWorks />
                    <VibeCheckForm />
                </main>

                <footer className="py-8 text-center text-slate-500 text-sm">
                    <p>© {new Date().getFullYear()} HelmLabs. All rights reserved.</p>
                </footer>
            </div>
        </div>
    );
}

export default Careers;

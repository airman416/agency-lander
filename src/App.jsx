import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import VibeCheckForm from './components/VibeCheckForm';
import ScrollProgress from './components/ui/ScrollProgress';
import Spotlight from './components/ui/Spotlight';
import Marquee from './components/ui/Marquee';
import Transmutation from './components/Transmutation';

function App() {
  return (
    <div className="min-h-screen bg-midnight selection:bg-electric-violet selection:text-white relative">
      <ScrollProgress />
      <Spotlight />

      <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-electric-violet/10 via-transparent to-transparent pointer-events-none -z-10" />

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

export default App;

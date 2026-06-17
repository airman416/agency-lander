import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { 
    ArrowRight, 
    Check, 
    ChevronDown, 
    Sparkles, 
    Code, 
    Terminal, 
    Smartphone, 
    Shield, 
    Zap, 
    Laptop, 
    ArrowUpRight, 
    Play, 
    ExternalLink,
    MessageSquare,
    Star,
    Layers,
    Cpu,
    Calendar,
    Users
} from 'lucide-react';
import MidnightTide from '../components/ui/MidnightTide';
import ScrollProgress from '../components/ui/ScrollProgress';
import Spotlight from '../components/ui/Spotlight';

// Pricing / Offerings (The Three Doors)
const offerings = [
    {
        num: "01",
        title: "Blueprint & V1 Prototype",
        price: "$1,000 – $5,000",
        timeline: "1–2 weeks",
        promise: "Validate the technical concept using your actual data before investing in full-scale builds.",
        bullets: [
            "Audit team workflows to identify high-leverage AI opportunities",
            "Ship a functional V1 proof of concept (app, tool, or automation script) in 14 days",
            "Deliver a detailed system blueprint, technical spec, and fixed-price phase roadmap"
        ],
        outcome: "Test a live working build, verify feasibility, and derisk the investment.",
        isHot: true
    },
    {
        num: "02",
        title: "Bespoke Production Build",
        price: "Milestone-based",
        timeline: "Fixed scope / timeline",
        promise: "Build custom, production-grade applications and data pipelines crafted specifically for your operations.",
        bullets: [
            "Full-scale software design, engineering, testing, and deployment",
            "Custom web systems, native mobile apps, database syncs, and agentic workflows",
            "Quoted as fixed-price milestones — you only pay for completed, accepted phases"
        ],
        outcome: "Deploy a custom system built exactly around how your business works, owned 100% by you."
    },
    {
        num: "03",
        title: "Embedded Engineering",
        price: "Monthly Retainer",
        timeline: "Ongoing partnership",
        promise: "An embedded engineering layer that operates like a fractional tech team to run, maintain, and scale your builds.",
        bullets: [
            "Ongoing maintenance, security patches, hosting management, and infrastructure monitoring",
            "Deploy new features, UI refinements, and integrations weekly",
            "Direct Slack and email line to the developers building your tools"
        ],
        outcome: "Accelerate your software iterations without the overhead of full-time hiring."
    }
];

// Capabilities
const capabilities = [
    {
        icon: Cpu,
        title: "AI Strategy & Discovery",
        desc: "We audit your manual workflows, calculate ROI potential, and draft clear technical specifications to integrate AI agents where they multiply efficiency."
    },
    {
        icon: Terminal,
        title: "Workflow Automation",
        desc: "Automate repetitive data loops. We deploy agents to process incoming files (OMs, leases, financial sheets), clean datasets, and sync with your Excel/CRMs."
    },
    {
        icon: Smartphone,
        title: "Native iOS Apps",
        desc: "High-performance, beautiful mobile products built from the ground up to integrate custom user interfaces, haptics, and secure local engines."
    },
    {
        icon: Laptop,
        title: "Bespoke Web Platforms",
        desc: "Custom operational dashboards, client portals, and agentic CRMs built to represent your exact database pipeline without renting generic SaaS."
    },
    {
        icon: Layers,
        title: "System Integration",
        desc: "Connect your legacy stacks, cloud databases, and third-party APIs into singular, fast-running hubs, ensuring your data is accessible and secure."
    },
    {
        icon: Shield,
        title: "Guardrails & Latency",
        desc: "We prioritize product-level engineering: low-latency query loops, prompt-injection defense, secure user gating, and robust error fallback states."
    }
];

// Projects Portfolio (from /projects folder)
const projects = [
    {
        title: "StagedAI",
        image: "/projects/stagedai.png",
        tag: "Generative AI / Image Processing",
        headline: "AI-Powered Virtual Staging Platform",
        desc: "An automated image processing system that redesigns empty rooms in seconds, allowing property operators and developers to virtually stage listings instantly."
    },
    {
        title: "DayTime",
        image: "/projects/daytime.png",
        tag: "iOS App / Productivity",
        headline: "Bespoke Scheduling & Calming Focus Interface",
        desc: "A native iOS application built with custom animations and time-blocking mechanisms to help users structure their days and limit digital fatigue."
    },
    {
        title: "SwipeFeed",
        image: "/projects/swipefeed.png",
        tag: "Mobile Product / Creator Tools",
        headline: "Algorithmic Creator Asset Feeds",
        desc: "Highly responsive social curation dashboards that allow content creators to share media assets, track audience analytics, and manage publishing pipelines in real-time."
    },
    {
        title: "SAM (Smart Assistant Manager)",
        image: "/projects/sam.png",
        tag: "AI Agent / Workflows",
        headline: "Autonomous Enterprise Copilot",
        desc: "A custom AI-agent dashboard that connects to company data lakes, allowing executives to query operational documents, generate reports, and draft replies using natural language."
    },
    {
        title: "Viral",
        image: "/projects/viral.png",
        tag: "Web App / Growth Analytics",
        headline: "Predictive Social Content Engine",
        desc: "An analytics-backed web portal that scrapes viral social media triggers, generates optimized copy layouts, and runs predictive engagement simulations."
    },
    {
        title: "Content Engine",
        image: "/projects/content.png",
        tag: "Web App / AI Writing Tools",
        headline: "AI-Powered Social Repurposing Platform",
        desc: "A three-pane distribution system that transforms single articles or posts into optimized LinkedIn carousels, newsletters, and image layouts with real-time editing previews."
    },
    {
        title: "Feedshare",
        image: "/projects/feedshare.png",
        tag: "Mobile Product / Community Platform",
        headline: "Campus Free-Food Sharing Network",
        desc: "A photo-first feed utilizing live maps, room tracking, and headcounts to prevent food waste and streamline real-time distribution across campus."
    }
];

// Media Features
const mediaFeatures = [
    {
        source: "The AI Runtime",
        type: "Builder Spotlight",
        title: "Armaan Agrawal ships like a forward-deployed engineer already",
        quote: "Seven production systems, one repeatable pattern, and the real-world skills most new grads don’t show up with... what makes the portfolio FDE-shaped is the real-world skills: latency as a product feature, guardrails as a default, schema as operational design.",
        link: "https://theairuntime.com/p/builder-spotlight-armaan-agrawal"
    },
    {
        source: "Builder Spotlight",
        type: "Video Interview",
        title: "Engineering Production Software at Record Speed",
        quote: "Discussion on leveraging generative engines for rapid PRD structuring, optimizing code architectures for the Apple Store approval pipeline, and building zero-friction auth loops.",
        link: "https://www.youtube.com/watch?v=G-ChHSyr-P0&t=3s"
    }
];

// LinkedIn Praise Comments
const comments = [
    {
        author: "Yi Zu",
        role: "Software Engineer",
        comment: "Goated 🐐",
        source: "LinkedIn"
    },
    {
        author: "Shourya Yadav",
        role: "Builder & Founder",
        comment: "This is genius",
        source: "LinkedIn"
    },
    {
        author: "Kranthi Manchikanti",
        role: "Developer",
        comment: "This is so cool Armaan, Learning by building!! Getting approved in the Appstore is no easy feat",
        source: "LinkedIn"
    },
    {
        author: "Mehr Anand",
        role: "Tech Operator",
        comment: "This is amazing!!",
        source: "LinkedIn"
    },
    {
        author: "Yasmil Montes",
        role: "Product Designer",
        comment: "This is awesome, Armaan!",
        source: "LinkedIn"
    },
    {
        author: "Joshua Segal",
        role: "Student & Developer",
        comment: "Awesome",
        source: "LinkedIn"
    }
];

// FAQs
const faqs = [
    {
        question: "Who owns the code that Helm Labs builds?",
        answer: "You do. 100%. Unlike typical agencies or SaaS rentals, we transfer all IP, repositories, database structures, and deployment pipelines directly into your cloud accounts. If you decide to walk away, your software keeps running exactly as is, completely independent of us."
    },
    {
        question: "What is a 'Blueprint & V1 Prototype' sprint?",
        answer: "It is a low-risk, high-speed 14-day sprint priced between $1,000 and $5,000. We audit your workflows, write a structured PRD/spec, and build a functioning prototype using your data. It lets you test and validate the technology in-hand before committing budget to a production-grade rollout."
    },
    {
        question: "How do we communicate during a build?",
        answer: "You talk directly to the engineers building your system. We run a forward-deployed engineering model, which means we do not use account executives or product managers. You will have a direct Slack/email line to discuss scopes and iterations."
    },
    {
        question: "What if the project needs to change mid-build?",
        answer: "Our milestones are completely modular. Because we build in structured phases that you approve in writing beforehand, you can pause, adjust scope, or redirect development at the end of any phase. If you prepay for a phase and cancel it before it starts, that amount is fully refunded."
    },
    {
        question: "What technology stack do you use?",
        answer: "We select the tools best suited to the task, prioritizing speed, reliability, and ease of handoff. Typically: React/Vite/Tailwind for web platforms; React Native, Expo, and Swift for mobile apps; Firebase, PostgreSQL, and Node.js for backend infrastructures; and integrations with OpenAI, Claude, and Gemini APIs for intelligence layers."
    }
];

// FAQ Accordion Component
const FAQItem = ({ question, answer, isOpen, onClick }) => (
    <div className="border-b border-slate-800">
        <button
            onClick={onClick}
            className="w-full py-6 flex justify-between items-center text-left group"
        >
            <span className="text-lg text-silver group-hover:text-electric-violet transition-colors">{question}</span>
            <motion.div
                animate={{ rotate: isOpen ? 180 : 0 }}
                transition={{ duration: 0.3 }}
            >
                <ChevronDown className="w-5 h-5 text-electric-violet" />
            </motion.div>
        </button>
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                >
                    <p className="pb-6 text-blue-grey leading-relaxed">{answer}</p>
                </motion.div>
            )}
        </AnimatePresence>
    </div>
);

const Home = () => {
    const [openFAQ, setOpenFAQ] = useState(null);

    // Initialize Cal.com if loaded
    useEffect(() => {
        if (window.Cal) {
            window.Cal("ui", {
                hideEventTypeDetails: false,
                layout: "month_view"
            });
        }
    }, []);

    return (
        <div className="min-h-screen selection:bg-electric-violet selection:text-white relative">
            <div className="fixed inset-0 bg-midnight -z-50" />
            <ScrollProgress />
            <Spotlight />

            {/* Background top glow */}
            <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-electric-violet/10 via-transparent to-transparent pointer-events-none -z-10" />

            {/* Navigation */}
            <motion.nav
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="fixed top-0 left-0 right-0 z-50 bg-midnight/80 backdrop-blur-lg border-b border-slate-800/50"
            >
                <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
                    <div className="flex items-center space-x-3">
                        <img src="/helmlabs.svg" alt="Helm Labs Logo" className="h-9 w-auto" />
                        <span className="text-xl font-gothic text-silver tracking-tight">Helm Labs</span>
                    </div>
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#capabilities" className="text-sm font-medium text-blue-grey hover:text-electric-violet transition-colors">Capabilities</a>
                        <a href="#offerings" className="text-sm font-medium text-blue-grey hover:text-electric-violet transition-colors">Engagement Model</a>
                        <a href="#portfolio" className="text-sm font-medium text-blue-grey hover:text-electric-violet transition-colors">Portfolio</a>
                        <a href="#spotlight" className="text-sm font-medium text-blue-grey hover:text-electric-violet transition-colors">Founder</a>
                        <a href="#media" className="text-sm font-medium text-blue-grey hover:text-electric-violet transition-colors">Media</a>
                        <a href="#faq" className="text-sm font-medium text-blue-grey hover:text-electric-violet transition-colors">FAQ</a>
                        <Link to="/careers" className="text-sm font-medium text-blue-grey hover:text-electric-violet transition-colors">Careers</Link>
                    </div>
                    <div>
                        <button
                            data-cal-link="armaanagrawal/15min"
                            data-cal-namespace="15min"
                            data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
                            className="px-5 py-2 border border-electric-violet/50 text-electric-violet font-semibold hover:bg-electric-violet hover:text-midnight transition-all duration-300 shadow-glow text-sm rounded-sm"
                        >
                            Book a Call
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Hero Section */}
            <section className="relative w-full overflow-hidden pt-36 pb-24 md:pt-48 md:pb-36 border-b border-slate-900">
                <MidnightTide />

                <div className="relative z-10 flex flex-col items-start justify-center px-8 max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="mb-8 inline-flex items-center gap-2 px-4 py-1.5 border border-electric-violet/30 bg-electric-violet/10 rounded-sm"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electric-violet opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-electric-violet"></span>
                        </span>
                        <span className="text-xs font-bold uppercase tracking-wider text-electric-violet font-body">Accepting 2 new projects this month</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-3xl md:text-5xl lg:text-6xl font-gothic text-silver mb-2 leading-[1.05] tracking-tight"
                    >
                        Ship the idea you've been sitting on
                    </motion.h1>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-3xl md:text-5xl lg:text-6xl font-gothic text-slate-500 mb-8 leading-[1.05] tracking-tight"
                    >
                        With us, in{" "}
                        <span className="relative inline-block text-silver">
                            just a few weeks.
                            <svg className="absolute left-0 -bottom-2 w-full h-3 text-electric-violet" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <motion.path
                                    d="M2,2 C40,9 60,9 98,2"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="4"
                                    strokeLinecap="round"
                                    initial={{ pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{ delay: 1.2, duration: 0.8, ease: "easeOut" }}
                                />
                            </svg>
                        </span>
                    </motion.h1>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-lg md:text-xl text-blue-grey max-w-2xl mb-8 leading-relaxed font-body font-light space-y-3"
                    >
                        <p>
                            You're spending months on something AI can ship in a few weeks. You've talked about the idea, you've sort of built it with Claude, but you can't seem to get it off the ground.
                        </p>
                        <p>
                            <strong className="text-silver font-semibold">The Solution:</strong> You bring the idea, we bring the experience. Together, we'll ship the product you've been sitting on. By the end, <span className="text-silver font-normal">you own everything.</span> The code, the workflows, the product.
                        </p>
                        <p>
                            Move fast and get ahead of your peers.
                        </p>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex flex-wrap gap-6 mb-10"
                    >
                        {["You own 100% of the code", "Direct line to the builder", "Pause or pivot at any phase"].map((item, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <Check className="w-5 h-5 text-electric-violet" />
                                <span className="text-silver font-medium text-sm">{item}</span>
                            </div>
                        ))}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="flex flex-wrap gap-4"
                    >
                        <button
                            data-cal-link="armaanagrawal/15min"
                            data-cal-namespace="15min"
                            data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
                            className="group relative overflow-hidden px-8 py-4 bg-electric-violet text-midnight font-bold hover:bg-white hover:shadow-glow transition-all duration-300 flex items-center gap-2 text-base rounded-sm"
                        >
                            <motion.span
                                className="absolute inset-0 w-[50%] h-full bg-gradient-to-r from-transparent via-white/25 to-transparent -skew-x-12 pointer-events-none"
                                initial={{ left: "-100%" }}
                                animate={{ left: "200%" }}
                                transition={{
                                    duration: 2.2,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                    repeatDelay: 1.8
                                }}
                            />
                            <span className="relative z-10 flex items-center gap-2">
                                Book an Intro Call
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </span>
                        </button>
                        <a
                            href="#portfolio"
                            className="px-8 py-4 border border-slate-700 text-silver hover:border-electric-violet hover:text-electric-violet transition-all duration-300 text-base rounded-sm"
                        >
                            View Portfolio
                        </a>
                    </motion.div>
                </div>
            </section>

            {/* Quick Metrics Banner */}
            <section className="py-12 bg-surface/10 border-b border-slate-900">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { value: "10+ Hours", label: "Weekly manual work saved per team member" },
                            { value: "1-2 Weeks", label: "Delivery timeline for working V1 prototypes" },
                            { value: "100% Owned", label: "All repositories and deployment code transferred" },
                            { value: "$1k - $5k", label: "Priced entry sprint for POC validation" }
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 15 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="text-center"
                            >
                                <p className="text-3xl md:text-4xl font-gothic text-electric-violet mb-2">{stat.value}</p>
                                <p className="text-blue-grey text-sm font-body font-light leading-snug">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Capabilities Section */}
            <section id="capabilities" className="py-24 px-8 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <p className="text-xs uppercase tracking-widest text-electric-violet font-bold font-body mb-3">Core Capabilities</p>
                    <h2 className="text-4xl md:text-5xl font-gothic text-silver mb-4">Engineering Bespoke Solutions</h2>
                    <p className="text-blue-grey max-w-2xl mx-auto font-body font-light">From data automations to App Store ready mobile apps — we write high-trust software shaped to your operational processes.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {capabilities.map((cap, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08 }}
                            className="group bg-surface/30 backdrop-blur-xl border border-white/5 p-8 hover:border-electric-violet/30 transition-all duration-500 rounded-sm"
                        >
                            <div className="bg-slate-950 p-4 mb-6 inline-block group-hover:bg-electric-violet/10 group-hover:text-electric-violet transition-colors duration-300 text-blue-grey rounded-sm">
                                <cap.icon className="w-6 h-6 transition-colors duration-300" />
                            </div>
                            <h3 className="text-2xl font-gothic text-silver mb-3">{cap.title}</h3>
                            <p className="text-blue-grey text-sm leading-relaxed font-body font-light">{cap.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Offerings Section (The Three Doors) */}
            <section id="offerings" className="py-24 px-8 bg-surface/20 border-y border-slate-900">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <p className="text-xs uppercase tracking-widest text-electric-violet font-bold font-body mb-3">Engagement Models</p>
                        <h2 className="text-4xl md:text-5xl font-gothic text-silver mb-4">Transparent Software Delivery</h2>
                        <p className="text-blue-grey max-w-2xl mx-auto font-body font-light">Three distinct engagement structures tailored to your project maturity, providing clarity, speed, and absolute budget protection.</p>
                    </motion.div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {offerings.map((offering, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className={`relative bg-midnight border p-8 flex flex-col justify-between rounded-sm ${offering.isHot ? 'border-electric-violet/40 shadow-[0_0_25px_rgba(45,212,191,0.08)]' : 'border-slate-800'}`}
                            >
                                {offering.isHot && (
                                    <span className="absolute -top-3 left-6 px-3 py-1 bg-electric-violet text-midnight text-xs font-bold uppercase tracking-wider rounded-sm">
                                        Most Popular
                                    </span>
                                )}
                                <div>
                                    <div className="flex justify-between items-start mb-6">
                                        <span className="text-slate-700 font-mono text-sm">{offering.num}</span>
                                        <div className="text-right">
                                            <p className="text-electric-violet font-semibold text-lg font-body">{offering.price}</p>
                                            <p className="text-slate-500 text-xs mt-1 font-body">{offering.timeline}</p>
                                        </div>
                                    </div>
                                    <h3 className="text-2xl font-gothic text-silver mb-4">{offering.title}</h3>
                                    <p className="text-blue-grey text-sm leading-relaxed mb-6 font-body font-light">{offering.promise}</p>
                                    
                                    <div className="space-y-3.5 mb-8 border-t border-slate-900 pt-6">
                                        {offering.bullets.map((bullet, idx) => (
                                            <div key={idx} className="flex items-start gap-2 text-xs leading-relaxed text-slate-300 font-body font-light">
                                                <Check className="w-4 h-4 text-electric-violet shrink-0 mt-0.5" />
                                                <span>{bullet}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                                <div className="border-t border-slate-900 pt-6 mt-auto">
                                    <p className="text-xs text-blue-grey font-body font-light leading-snug">
                                        <strong className="text-silver font-normal">Impact outcome:</strong> {offering.outcome}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Portfolio Showcase */}
            <section id="portfolio" className="py-24 px-8 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-20"
                >
                    <p className="text-xs uppercase tracking-widest text-electric-violet font-bold font-body mb-3">Portfolio</p>
                    <h2 className="text-4xl md:text-5xl font-gothic text-silver mb-4">Shops & System Assets</h2>
                    <p className="text-blue-grey max-w-2xl mx-auto font-body font-light">Examples of production applications, automation agents, and dashboard platforms we have engineered for clients.</p>
                </motion.div>

                <div className="space-y-20">
                    {projects.map((proj, i) => {
                        const isEven = i % 2 === 0;
                        return (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true, amount: 0.15 }}
                                transition={{ duration: 0.6 }}
                                className={`grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center`}
                            >
                                <div className={`lg:col-span-6 flex flex-col justify-center ${!isEven ? 'lg:order-2' : ''}`}>
                                    <span className="text-xs font-bold uppercase tracking-widest text-electric-violet font-body mb-2 inline-block">
                                        {proj.tag}
                                    </span>
                                    <h3 className="text-3xl md:text-4xl font-gothic text-silver mb-4 tracking-tight leading-snug">
                                        {proj.headline}
                                    </h3>
                                    <p className="text-blue-grey text-base leading-relaxed font-body font-light mb-6">
                                        {proj.desc}
                                    </p>
                                    <div className="flex items-center gap-3">
                                        <span className="px-3 py-1 bg-surface/50 border border-slate-800 text-xs font-semibold uppercase text-slate-400 rounded-sm">
                                            {proj.title} Showcase
                                        </span>
                                    </div>
                                </div>
                                <div className={`lg:col-span-6 ${!isEven ? 'lg:order-1' : ''}`}>
                                    <div className="relative rounded-sm border border-slate-800 overflow-hidden shadow-2xl bg-slate-950 group">
                                        <div className="absolute inset-0 bg-gradient-to-t from-midnight/60 to-transparent pointer-events-none z-10" />
                                        <img 
                                            src={proj.image} 
                                            alt={`${proj.title} Screenshot`} 
                                            className="w-full h-auto object-cover opacity-90 group-hover:opacity-100 group-hover:scale-[1.02] transition-all duration-700" 
                                        />
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </section>

            {/* Founder Spotlight Section */}
            <section id="spotlight" className="py-24 px-8 bg-surface/10 border-t border-slate-900">
                <div className="max-w-6xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
                        <motion.div 
                            initial={{ opacity: 0, x: -25 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="lg:col-span-5 flex justify-center"
                        >
                            <div className="relative border border-slate-800 p-2 max-w-sm w-full bg-slate-950/80 rounded-sm shadow-2xl">
                                <div className="absolute -inset-0.5 bg-gradient-to-r from-electric-violet/30 to-transparent blur opacity-45 pointer-events-none rounded-sm" />
                                <img 
                                    src="/consultant profile pic.JPG" 
                                    alt="Armaan Agrawal Headshot" 
                                    className="w-full h-auto object-cover border border-slate-800 aspect-[4/5] rounded-sm" 
                                />
                            </div>
                        </motion.div>
                        
                        <motion.div 
                            initial={{ opacity: 0, x: 25 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="lg:col-span-7 flex flex-col justify-center"
                        >
                            <p className="text-xs uppercase tracking-widest text-electric-violet font-bold font-body mb-3">Founder Spotlight</p>
                            <h2 className="text-4xl font-gothic text-silver mb-2 tracking-tight">Armaan Agrawal</h2>
                            <p className="text-sm font-semibold text-slate-500 uppercase tracking-widest font-body mb-6">Founder & Forward-Deployed Engineer</p>
                            
                            <div className="space-y-4 text-blue-grey text-base leading-relaxed font-body font-light">
                                <p>
                                    Talk directly with me.
                                </p>
                                <p>
                                    I study CS at Northeastern and build software that saves businesses time and money.
                                </p>
                                <p>
                                    Before Helm Labs, I wrote code for the <span className="text-silver font-normal">Boston Red Sox</span> — building ballpark tools that saved three hours of manual data entry every single game.
                                </p>
                                <p>
                                    At <span className="text-silver font-normal">NExT Consulting</span>, I led teams to deploy IoT platforms and client web apps serving thousands of users.
                                </p>
                                <p>
                                    I also launch my own profitable apps, scaling SwipeFeed and Staged AI to thousands of active users.
                                </p>
                            </div>

                            <div className="flex gap-4 mt-8">
                                <a 
                                    href="https://www.linkedin.com/in/agr1" 
                                    target="_blank" 
                                    rel="noreferrer" 
                                    className="px-4 py-2 border border-slate-800 hover:border-electric-violet text-slate-400 hover:text-electric-violet transition-colors text-sm font-semibold flex items-center gap-2 rounded-sm"
                                >
                                    Connect on LinkedIn
                                    <ExternalLink className="w-4 h-4" />
                                </a>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Media / Featured In Section */}
            <section id="media" className="py-24 px-8 bg-surface/20 border-y border-slate-900">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <p className="text-xs uppercase tracking-widest text-electric-violet font-bold font-body mb-3">Featured In</p>
                        <h2 className="text-4xl md:text-5xl font-gothic text-silver mb-4">Media Spotlights</h2>
                        <p className="text-blue-grey max-w-2xl mx-auto font-body font-light">Industry analysis and spotlights discussing Armaan's engineering velocity and building frameworks.</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {mediaFeatures.map((feat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="bg-midnight border border-slate-800 p-8 flex flex-col justify-between hover:border-slate-700 transition-all rounded-sm"
                            >
                                <div>
                                    <div className="flex justify-between items-center mb-6">
                                        <span className="text-electric-violet font-bold text-xs uppercase tracking-widest font-body border border-electric-violet/20 px-3 py-1 rounded-sm bg-electric-violet/5">
                                            {feat.source}
                                        </span>
                                        <span className="text-slate-500 text-xs font-body">{feat.type}</span>
                                    </div>
                                    <h3 className="text-2xl font-gothic text-silver mb-4 leading-tight">{feat.title}</h3>
                                    <p className="text-blue-grey text-sm leading-relaxed font-body font-light italic mb-8 border-l-2 border-slate-800 pl-4">
                                        "{feat.quote}"
                                    </p>
                                </div>
                                <a 
                                    href={feat.link} 
                                    target="_blank" 
                                    rel="noreferrer" 
                                    className="inline-flex items-center gap-1.5 text-electric-violet hover:text-white transition-colors text-sm font-semibold mt-auto"
                                >
                                    Explore Feature Source
                                    <ArrowUpRight className="w-4 h-4" />
                                </a>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Community Praise Section (LinkedIn Comments) */}
            <section className="py-24 px-8 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <p className="text-xs uppercase tracking-widest text-electric-violet font-bold font-body mb-3">Feedback</p>
                    <h2 className="text-4xl md:text-5xl font-gothic text-silver mb-4">Praise from the Community</h2>
                    <p className="text-blue-grey max-w-2xl mx-auto font-body font-light">Verified responses and commentary from tech operators on Armaan's rapid-build launches.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {comments.map((comment, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.08 }}
                            className="bg-surface/30 border border-slate-900 p-6 flex flex-col justify-between hover:border-slate-800 transition-colors rounded-sm"
                        >
                            <div>
                                <div className="flex gap-0.5 mb-4">
                                    {[...Array(5)].map((_, idx) => (
                                        <Star key={idx} className="w-4 h-4 fill-electric-violet text-electric-violet" />
                                    ))}
                                </div>
                                <p className="text-silver text-sm leading-relaxed mb-6 font-body font-light italic">
                                    "{comment.comment}"
                                </p>
                            </div>
                            <div className="flex justify-between items-center border-t border-slate-900 pt-4 mt-auto">
                                <div>
                                    <p className="text-silver font-semibold text-xs font-body">{comment.author}</p>
                                    <p className="text-slate-500 text-[10px] uppercase font-body mt-0.5">{comment.role}</p>
                                </div>
                                <span className="text-[10px] font-mono text-slate-600 bg-slate-950 px-2 py-0.5 rounded-sm">
                                    {comment.source}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Core Trust Pillars & Handoff Structure */}
            <section className="py-24 px-8 bg-surface/20 border-t border-slate-900">
                <div className="max-w-5xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <p className="text-xs uppercase tracking-widest text-electric-violet font-bold font-body mb-3">Our Alignment</p>
                        <h2 className="text-4xl md:text-5xl font-gothic text-silver mb-6">Zero Handoff Friction. Full Code Handoff.</h2>
                        <p className="text-lg md:text-xl text-blue-grey leading-relaxed mb-10 font-body font-light">
                            We don't believe in software locks. Once a build milestone is approved, the code, database configurations, API connections, and server hooks are fully signed over to your cloud profiles. Keep what we build, run it independently, and work directly with engineers without the account representative layers.
                        </p>
                        <button
                            data-cal-link="armaanagrawal/15min"
                            data-cal-namespace="15min"
                            data-cal-config='{"layout":"month_view","useSlotsViewOnSmallScreen":"true"}'
                            className="inline-flex items-center gap-2 px-8 py-4 bg-electric-violet text-midnight font-bold hover:bg-white hover:shadow-glow transition-all duration-300 rounded-sm text-base"
                        >
                            Book a 15-Minute Intro Call
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </motion.div>
                </div>
            </section>

            {/* FAQs */}
            <section id="faq" className="py-24 px-8 border-t border-slate-900">
                <div className="max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <p className="text-xs uppercase tracking-widest text-electric-violet font-bold font-body mb-3">Faq</p>
                        <h2 className="text-4xl font-gothic text-silver mb-4">Frequently Asked Questions</h2>
                        <p className="text-blue-grey font-body font-light">Everything you need to know about our code handoff and build structure.</p>
                    </motion.div>

                    <div>
                        {faqs.map((faq, i) => (
                            <FAQItem
                                key={i}
                                question={faq.question}
                                answer={faq.answer}
                                isOpen={openFAQ === i}
                                onClick={() => setOpenFAQ(openFAQ === i ? null : i)}
                            />
                        ))}
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-16 px-8 border-t border-slate-900">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center space-x-3">
                        <img src="/helmlabs.svg" alt="Helm Labs Logo" className="h-8" />
                        <span className="text-lg font-gothic text-silver">Helm Labs</span>
                    </div>
                    <div className="flex items-center gap-8">
                        <Link to="/careers" className="text-sm text-blue-grey hover:text-electric-violet transition-colors">Careers</Link>
                        <a href="#" className="text-sm text-blue-grey hover:text-electric-violet transition-colors">Privacy</a>
                        <a href="#" className="text-sm text-blue-grey hover:text-electric-violet transition-colors">Terms</a>
                    </div>
                    <p className="text-slate-600 text-xs font-body font-light">© {new Date().getFullYear()} Helm Labs. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Home;

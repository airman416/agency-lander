import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, ChevronDown, Palette, Code, Upload, Rocket, RefreshCw, BarChart3, Star } from 'lucide-react';
import MidnightTide from '../components/ui/MidnightTide';
import ScrollProgress from '../components/ui/ScrollProgress';
import Spotlight from '../components/ui/Spotlight';

// Fake reviews data
const reviews = [
    {
        role: "Fitness Influencer",
        followers: "2.1M followers",
        quote: "HelmLabs turned my workout content into a fully-featured fitness app in just 3 weeks. The revenue split model meant zero risk for me.",
        rating: 5
    },
    {
        role: "Finance Creator",
        followers: "890K followers",
        quote: "I pitched an idea on a Thursday call. By the next month, we had 50K downloads. These guys move incredibly fast.",
        rating: 5
    },
    {
        role: "Lifestyle Blogger",
        followers: "1.5M followers",
        quote: "The equity model aligned our incentives perfectly. They're not just developers—they're true partners in my success.",
        rating: 5
    },
    {
        role: "Education Creator",
        followers: "650K followers",
        quote: "From design mockups to App Store approval, they handled everything. I just focused on my audience.",
        rating: 5
    }
];

// FAQ data
const faqs = [
    {
        question: "What's the catch? How is development free?",
        answer: "There's no catch. We invest our time, resources, and expertise to build your app at no cost to you. In exchange, we take an equity stake in the app (typically 50-70%). When your app makes money, we both make money. We only win when you win."
    },
    {
        question: "How much equity do I keep?",
        answer: "You can keep up to 50% equity. The exact split depends on what you bring to the table—audience size, engagement, niche, and involvement level. Creators with larger, more engaged audiences typically negotiate higher equity stakes."
    },
    {
        question: "What exactly do you handle?",
        answer: "Literally everything. UI/UX design, iOS development, Android development, backend infrastructure, App Store account setup, app submission, review process, updates, bug fixes, server maintenance—all of it. You focus on your content and audience."
    },
    {
        question: "How long does it take to build an app?",
        answer: "Fast. We build your app in about 2 weeks. After that, App Store approval typically takes just a few days. From first call to live app, you're looking at roughly 3 weeks total."
    },
    {
        question: "Who owns the app?",
        answer: "We co-own the app based on the equity split. Both parties have a stake in its success. The app is built under a joint venture structure, and all terms are clearly defined in our partnership agreement."
    },
    {
        question: "What kinds of apps do you build?",
        answer: "We specialize in consumer apps for influencers and creators—fitness apps, finance apps, lifestyle apps, community apps, educational apps. If you have an engaged audience and a compelling app idea, we want to hear from you."
    },
    {
        question: "How do you make money?",
        answer: "We earn money when you earn money. Through our equity stake, we receive a percentage of all app revenue (subscriptions, in-app purchases, ads). This aligns our incentives perfectly—we're motivated to make your app as successful as possible."
    },
    {
        question: "What if the app doesn't make money?",
        answer: "That's the risk we take, not you. You've invested nothing financially. If the app doesn't perform, you've lost nothing but time. This is why we're selective about partnerships—we only build apps we genuinely believe will succeed."
    }
];

// Services grid data
const services = [
    { icon: Palette, title: "Design", description: "Custom UI/UX tailored to your brand and audience" },
    { icon: Code, title: "Development", description: "Native iOS & Android with scalable backend" },
    { icon: Upload, title: "Publishing", description: "App Store & Play Store submission handled" },
    { icon: Rocket, title: "Launch", description: "Coordinated launch strategy for maximum impact" },
    { icon: RefreshCw, title: "Updates", description: "Ongoing maintenance and feature releases" },
    { icon: BarChart3, title: "Analytics", description: "User insights and revenue optimization" }
];

// Process steps
const processSteps = [
    { step: "01", title: "Apply", description: "Tell us about your audience and app vision. We only take on projects we believe in." },
    { step: "02", title: "Partner", description: "We agree on equity split (up to 50% for you) and sign a simple partnership agreement." },
    { step: "03", title: "Build", description: "We design, develop, and handle everything. You focus on your audience." },
    { step: "04", title: "Launch", description: "Coordinated launch leveraging your audience. We publish to app stores." },
    { step: "05", title: "Grow", description: "We continuously optimize and update. You earn passive income." }
];

// FAQ Accordion Item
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

// Review Card
const ReviewCard = ({ review, index }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.1 }}
        className="bg-surface/50 backdrop-blur-xl border border-white/10 p-8 hover:shadow-[0_0_30px_rgba(45,212,191,0.1)] transition-all duration-500"
    >
        <div className="flex gap-1 mb-4">
            {[...Array(review.rating)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-electric-violet text-electric-violet" />
            ))}
        </div>
        <p className="text-silver text-lg mb-6 leading-relaxed">"{review.quote}"</p>
        <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-electric-violet/20 flex items-center justify-center text-electric-violet font-bold text-lg">
                {review.role.split(' ').map(n => n[0]).join('')}
            </div>
            <div>
                <p className="text-silver font-medium">{review.role}</p>
                <p className="text-blue-grey text-sm">{review.followers}</p>
            </div>
        </div>
    </motion.div>
);

const Home = () => {
    const [openFAQ, setOpenFAQ] = useState(null);
    const [formStatus, setFormStatus] = useState('idle'); // idle, submitting, success, error
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        platform: '',
        followers: '',
        username: '',
        message: '',
        botField: ''
    });

    const handleSubmit = async (e) => {
        e.preventDefault();

        // Don't submit if honeypot field is filled (bot detected)
        if (formData.botField) return;

        setFormStatus('submitting');

        try {
            const response = await fetch('/', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: new URLSearchParams({
                    'form-name': 'partnership-application',
                    'name': formData.name,
                    'email': formData.email,
                    'platform': formData.platform,
                    'followers': formData.followers,
                    'username': formData.username,
                    'message': formData.message,
                }).toString()
            });

            if (response.ok) {
                setFormStatus('success');
                setFormData({
                    name: '',
                    email: '',
                    platform: '',
                    followers: '',
                    username: '',
                    message: '',
                    botField: ''
                });
            } else {
                setFormStatus('error');
            }
        } catch (error) {
            console.error('Form submission error:', error);
            setFormStatus('error');
        }
    };


    return (
        <div className="min-h-screen selection:bg-electric-violet selection:text-white relative">
            <div className="fixed inset-0 bg-midnight -z-50" />
            <ScrollProgress />
            <Spotlight />

            <div className="fixed inset-0 bg-[radial-gradient(circle_at_top,_var(--tw-gradient-stops))] from-electric-violet/10 via-transparent to-transparent pointer-events-none -z-10" />

            {/* Navigation */}
            <motion.nav
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="fixed top-0 left-0 right-0 z-50 bg-midnight/80 backdrop-blur-lg border-b border-slate-800/50"
            >
                <div className="flex justify-between items-center px-8 py-4 max-w-7xl mx-auto">
                    <div className="flex items-center space-x-4">
                        <img src="/helmlabs.svg" alt="HelmLabs" className="h-10" />
                        <span className="text-2xl font-gothic text-silver tracking-tight">Helm Labs</span>
                    </div>
                    <div className="hidden md:flex items-center gap-8">
                        <a href="#how-it-works" className="text-blue-grey hover:text-electric-violet transition-colors">How It Works</a>
                        <a href="#reviews" className="text-blue-grey hover:text-electric-violet transition-colors">Reviews</a>
                        <a href="#faq" className="text-blue-grey hover:text-electric-violet transition-colors">FAQ</a>
                        <Link to="/careers" className="text-blue-grey hover:text-electric-violet transition-colors">Careers</Link>
                    </div>
                    <div className="flex items-center gap-4">
                        <a
                            href="#apply"
                            className="px-5 py-2 bg-electric-violet text-midnight font-bold hover:bg-teal-400 transition-all duration-300 shadow-glow"
                        >
                            Book a Call
                        </a>
                    </div>
                </div>
            </motion.nav>

            {/* Hero Section */}
            <section className="relative w-full overflow-hidden pt-32 pb-24 md:pt-40 md:pb-32">
                <MidnightTide />

                <div className="relative z-10 flex flex-col items-start justify-center px-8 max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                        className="mb-8 inline-flex items-center gap-2 px-4 py-2 border border-electric-violet/30 bg-electric-violet/10"
                    >
                        <span className="relative flex h-2 w-2">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-electric-violet opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-electric-violet"></span>
                        </span>
                        <span className="text-sm font-body text-electric-violet tracking-wide">now accepting 3 new partners</span>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.1 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-gothic text-silver mb-2 leading-[1.1]"
                    >
                        we build your app.
                    </motion.h1>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-gothic text-slate-600 mb-8 leading-[1.1]"
                    >
                        you keep the equity.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="text-lg md:text-xl text-blue-grey max-w-2xl mb-8 leading-relaxed"
                    >
                        <span className="text-silver font-medium">Don't have an app idea? We'll create one for you.</span> We partner with top influencers to build premium mobile apps—<span className="text-silver font-medium">completely free</span>. You focus on your audience. We handle everything else.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.4 }}
                        className="flex flex-wrap gap-6 mb-10"
                    >
                        {["No app idea needed", "100% free development", "We handle everything"].map((item, i) => (
                            <div key={i} className="flex items-center gap-2">
                                <Check className="w-5 h-5 text-electric-violet" />
                                <span className="text-silver">{item}</span>
                            </div>
                        ))}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.6, delay: 0.5 }}
                        className="flex flex-wrap gap-4"
                    >
                        <a
                            href="#apply"
                            className="group px-8 py-4 bg-electric-violet text-midnight font-bold hover:bg-teal-400 transition-all duration-300 shadow-glow flex items-center gap-2"
                        >
                            Book a Call
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </a>
                        <a
                            href="#reviews"
                            className="px-8 py-4 border border-slate-600 text-silver hover:border-electric-violet hover:text-electric-violet transition-all duration-300"
                        >
                            View Case Studies
                        </a>
                    </motion.div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="py-16 border-y border-slate-800 bg-surface/30">
                <div className="max-w-7xl mx-auto px-8">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                        {[
                            { value: "$0", label: "Your Investment" },
                            { value: "50%", label: "Your Equity (up to)" },
                            { value: "100%", label: "Development Covered" },
                            { value: "∞", label: "Maintenance Included" }
                        ].map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="text-center"
                            >
                                <p className="text-4xl md:text-5xl font-gothic text-electric-violet mb-2">{stat.value}</p>
                                <p className="text-blue-grey">{stat.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Services Grid Section */}
            <section id="how-it-works" className="py-24 px-8 max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center mb-16"
                >
                    <h2 className="text-4xl md:text-5xl font-gothic text-silver mb-4">We Handle Everything</h2>
                    <p className="text-blue-grey max-w-2xl mx-auto">From first pixel to App Store approval—you won't lift a finger.</p>
                </motion.div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="group bg-surface/50 backdrop-blur-xl border border-white/10 p-8 hover:shadow-[0_0_30px_rgba(45,212,191,0.1)] hover:border-electric-violet/30 transition-all duration-500"
                        >
                            <div className="bg-slate-900/50 p-4 mb-6 inline-block group-hover:bg-electric-violet/10 transition-colors duration-300">
                                <service.icon className="w-8 h-8 text-electric-violet" />
                            </div>
                            <h3 className="text-2xl font-gothic text-silver mb-2">{service.title}</h3>
                            <p className="text-blue-grey">{service.description}</p>
                        </motion.div>
                    ))}
                </div>
            </section>

            {/* Process Section */}
            <section className="py-24 px-8 bg-surface/30 border-y border-slate-800">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-gothic text-silver mb-4">How It Works</h2>
                        <p className="text-blue-grey max-w-2xl mx-auto">A simple 5-step process from idea to income.</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
                        {processSteps.map((step, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className="relative"
                            >
                                <div className="bg-midnight border border-slate-800 p-6 h-full hover:border-electric-violet/30 transition-colors duration-300">
                                    <span className="text-electric-violet font-mono text-sm mb-4 block">{step.step}</span>
                                    <h3 className="text-xl font-gothic text-silver mb-2">{step.title}</h3>
                                    <p className="text-blue-grey text-sm">{step.description}</p>
                                </div>
                                {i < processSteps.length - 1 && (
                                    <div className="hidden md:block absolute top-1/2 -right-4 transform -translate-y-1/2 z-10">
                                        <ArrowRight className="w-6 h-6 text-slate-600" />
                                    </div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Alignment Section */}
            <section className="py-24 px-8">
                <div className="max-w-4xl mx-auto text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-4xl md:text-5xl font-gothic text-silver mb-6">We Only Win When You Win</h2>
                        <p className="text-xl text-blue-grey leading-relaxed mb-8">
                            Our equity model means we're fully invested in your success. We don't get paid unless your app makes money. That's why we only partner with creators we believe in.
                        </p>
                        <a
                            href="#apply"
                            className="inline-flex items-center gap-2 px-8 py-4 bg-electric-violet text-midnight font-bold hover:bg-teal-400 transition-all duration-300 shadow-glow"
                        >
                            Apply Now
                            <ArrowRight className="w-5 h-5" />
                        </a>
                    </motion.div>
                </div>
            </section>

            {/* Reviews Section */}
            <section id="reviews" className="py-24 px-8 bg-surface/30 border-y border-slate-800">
                <div className="max-w-7xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-gothic text-silver mb-4">Creator Success Stories</h2>
                        <p className="text-blue-grey max-w-2xl mx-auto">Hear from creators who've partnered with us to build their apps.</p>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {reviews.map((review, i) => (
                            <ReviewCard key={i} review={review} index={i} />
                        ))}
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section id="faq" className="py-24 px-8">
                <div className="max-w-3xl mx-auto">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-gothic text-silver mb-4">Frequently Asked Questions</h2>
                        <p className="text-blue-grey">Everything you need to know about our equity partnership model.</p>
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

                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="text-center mt-12"
                    >
                        <p className="text-blue-grey mb-4">Still have questions?</p>
                        <a
                            href="#apply"
                            className="text-electric-violet hover:text-teal-400 transition-colors"
                        >
                            Get in Touch →
                        </a>
                    </motion.div>
                </div>
            </section>

            {/* CTA / Apply Section */}
            <section id="apply" className="py-24 px-8 bg-surface/30 border-t border-slate-800">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <h2 className="text-4xl md:text-5xl font-gothic text-silver mb-6">
                                Ready to Build<br />Your App?
                            </h2>
                            <p className="text-xl text-blue-grey mb-8">
                                Apply for a partnership. Tell us about your audience and your vision. If we're a good fit, we'll build your app for free and you keep up to 50% equity.
                            </p>
                            <div className="space-y-4 text-blue-grey">
                                <p className="flex items-center gap-3">
                                    <Check className="w-5 h-5 text-electric-violet" />
                                    We review every application personally.
                                </p>
                                <p className="flex items-center gap-3">
                                    <Check className="w-5 h-5 text-electric-violet" />
                                    We respond to every application within 48 hours.
                                </p>
                            </div>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-midnight border border-slate-800 p-8"
                        >
                            <h3 className="text-2xl font-gothic text-silver mb-6">Apply for Partnership</h3>

                            {formStatus === 'success' ? (
                                <motion.div
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-12"
                                >
                                    <div className="w-16 h-16 bg-electric-violet/20 flex items-center justify-center mx-auto mb-4">
                                        <Check className="w-8 h-8 text-electric-violet" />
                                    </div>
                                    <h4 className="text-2xl font-gothic text-silver mb-2">Application Submitted!</h4>
                                    <p className="text-blue-grey">We'll review your application and get back to you within 48 hours.</p>
                                </motion.div>
                            ) : (
                                <form
                                    name="partnership-application"
                                    method="POST"
                                    data-netlify="true"
                                    data-netlify-honeypot="bot-field"
                                    onSubmit={handleSubmit}
                                    className="space-y-4"
                                >
                                    {/* Hidden field for Netlify form name */}
                                    <input type="hidden" name="form-name" value="partnership-application" />

                                    {/* Honeypot field - hidden from users, catches bots */}
                                    <p className="hidden">
                                        <label>
                                            Don't fill this out if you're human:
                                            <input name="bot-field" onChange={(e) => setFormData({ ...formData, botField: e.target.value })} />
                                        </label>
                                    </p>

                                    <div className="grid grid-cols-2 gap-4">
                                        <input
                                            type="text"
                                            name="name"
                                            placeholder="Your Name"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full bg-surface border border-slate-700 px-4 py-3 text-silver placeholder-slate-500 focus:outline-none focus:border-electric-violet transition-colors"
                                        />
                                        <input
                                            type="email"
                                            name="email"
                                            placeholder="Email Address"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full bg-surface border border-slate-700 px-4 py-3 text-silver placeholder-slate-500 focus:outline-none focus:border-electric-violet transition-colors"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <select
                                            name="platform"
                                            required
                                            value={formData.platform}
                                            onChange={(e) => setFormData({ ...formData, platform: e.target.value })}
                                            className="w-full bg-surface border border-slate-700 px-4 py-3 text-slate-500 focus:outline-none focus:border-electric-violet transition-colors"
                                        >
                                            <option value="">Primary Platform</option>
                                            <option value="instagram">Instagram</option>
                                            <option value="tiktok">TikTok</option>
                                            <option value="youtube">YouTube</option>
                                            <option value="twitter">Twitter/X</option>
                                            <option value="other">Other</option>
                                        </select>
                                        <select
                                            name="followers"
                                            required
                                            value={formData.followers}
                                            onChange={(e) => setFormData({ ...formData, followers: e.target.value })}
                                            className="w-full bg-surface border border-slate-700 px-4 py-3 text-slate-500 focus:outline-none focus:border-electric-violet transition-colors"
                                        >
                                            <option value="">Follower Count</option>
                                            <option value="10k-50k">10K - 50K</option>
                                            <option value="50k-100k">50K - 100K</option>
                                            <option value="100k-500k">100K - 500K</option>
                                            <option value="500k-1m">500K - 1M</option>
                                            <option value="1m+">1M+</option>
                                        </select>
                                    </div>
                                    <input
                                        type="text"
                                        name="username"
                                        placeholder="@yourusername"
                                        required
                                        value={formData.username}
                                        onChange={(e) => setFormData({ ...formData, username: e.target.value })}
                                        className="w-full bg-surface border border-slate-700 px-4 py-3 text-silver placeholder-slate-500 focus:outline-none focus:border-electric-violet transition-colors"
                                    />
                                    <textarea
                                        name="message"
                                        placeholder="Tell us about your audience and any app ideas you have..."
                                        rows={4}
                                        required
                                        value={formData.message}
                                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                        className="w-full bg-surface border border-slate-700 px-4 py-3 text-silver placeholder-slate-500 focus:outline-none focus:border-electric-violet transition-colors resize-none"
                                    ></textarea>

                                    {formStatus === 'error' && (
                                        <p className="text-red-400 text-sm">Something went wrong. Please try again.</p>
                                    )}

                                    <button
                                        type="submit"
                                        disabled={formStatus === 'submitting'}
                                        className="w-full py-4 bg-electric-violet text-midnight font-bold hover:bg-teal-400 transition-all duration-300 shadow-glow disabled:opacity-50 disabled:cursor-not-allowed"
                                    >
                                        {formStatus === 'submitting' ? 'Submitting...' : 'Submit Application'}
                                    </button>
                                </form>
                            )}
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="py-12 px-8 border-t border-slate-800">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex items-center space-x-4">
                        <img src="/helmlabs.svg" alt="HelmLabs" className="h-8" />
                        <span className="text-xl font-gothic text-silver">Helm Labs</span>
                    </div>
                    <div className="flex items-center gap-8">
                        <Link to="/careers" className="text-blue-grey hover:text-electric-violet transition-colors">Careers</Link>
                        <a href="#" className="text-blue-grey hover:text-electric-violet transition-colors">Privacy</a>
                        <a href="#" className="text-blue-grey hover:text-electric-violet transition-colors">Terms</a>
                    </div>
                    <p className="text-slate-500 text-sm">© {new Date().getFullYear()} HelmLabs. All rights reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default Home;

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

const VibeCheckForm = () => {
    const [formStatus, setFormStatus] = useState('idle'); // idle, submitting, success, error
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        website: '',
        social: '',
        portfolio: '',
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
                    'form-name': 'builder-application',
                    'name': formData.name,
                    'email': formData.email,
                    'website': formData.website,
                    'social': formData.social,
                    'portfolio': formData.portfolio,
                }).toString()
            });

            if (response.ok) {
                setFormStatus('success');
                setFormData({
                    name: '',
                    email: '',
                    website: '',
                    social: '',
                    portfolio: '',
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
        <section id="vibe-check" className="px-4 py-16 pb-24 max-w-3xl mx-auto">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >
                <h2 className="text-4xl font-gothic text-center text-silver mb-2">Introduce Yourself</h2>
                <p className="text-center text-blue-grey mb-8">Show us what you've done. We'll be in touch.</p>

                <div className="bg-surface border border-slate-800 shadow-lg overflow-hidden p-8">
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
                            <p className="text-blue-grey">Thanks for reaching out. We'll review your work and get back to you soon.</p>
                        </motion.div>
                    ) : (
                        <form
                            name="builder-application"
                            method="POST"
                            data-netlify="true"
                            data-netlify-honeypot="bot-field"
                            onSubmit={handleSubmit}
                            className="space-y-6"
                        >
                            {/* Hidden field for Netlify form name */}
                            <input type="hidden" name="form-name" value="builder-application" />

                            {/* Honeypot field - hidden from users, catches bots */}
                            <p className="hidden">
                                <label>
                                    Don't fill this out if you're human:
                                    <input name="bot-field" onChange={(e) => setFormData({ ...formData, botField: e.target.value })} />
                                </label>
                            </p>

                            {/* Your Info Section */}
                            <div>
                                <h3 className="text-lg font-gothic text-silver mb-4">Your Info</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm text-blue-grey mb-2">
                                            Name <span className="text-electric-violet">*</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="name"
                                            required
                                            value={formData.name}
                                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                            className="w-full bg-midnight border border-slate-700 px-4 py-3 text-silver placeholder-slate-500 focus:outline-none focus:border-electric-violet transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-blue-grey mb-2">
                                            Email <span className="text-electric-violet">*</span>
                                        </label>
                                        <input
                                            type="email"
                                            name="email"
                                            required
                                            value={formData.email}
                                            onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                            className="w-full bg-midnight border border-slate-700 px-4 py-3 text-silver placeholder-slate-500 focus:outline-none focus:border-electric-violet transition-colors"
                                        />
                                    </div>
                                </div>
                            </div>

                            {/* Your Work Section */}
                            <div>
                                <h3 className="text-lg font-gothic text-silver mb-4">Your Work</h3>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm text-blue-grey mb-2">
                                            Personal Website <span className="text-slate-500">(optional)</span>
                                        </label>
                                        <input
                                            type="url"
                                            name="website"
                                            placeholder="https://yoursite.com"
                                            value={formData.website}
                                            onChange={(e) => setFormData({ ...formData, website: e.target.value })}
                                            className="w-full bg-midnight border border-slate-700 px-4 py-3 text-silver placeholder-slate-500 focus:outline-none focus:border-electric-violet transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-blue-grey mb-2">
                                            X or LinkedIn <span className="text-slate-500">(optional)</span>
                                        </label>
                                        <input
                                            type="text"
                                            name="social"
                                            placeholder="@username or profile URL"
                                            value={formData.social}
                                            onChange={(e) => setFormData({ ...formData, social: e.target.value })}
                                            className="w-full bg-midnight border border-slate-700 px-4 py-3 text-silver placeholder-slate-500 focus:outline-none focus:border-electric-violet transition-colors"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm text-blue-grey mb-2">
                                            What have you built before? Share links. <span className="text-electric-violet">*</span>
                                        </label>
                                        <textarea
                                            name="portfolio"
                                            required
                                            rows={4}
                                            placeholder="Tell us about projects you've shipped. Include links to demos, repos, or live apps."
                                            value={formData.portfolio}
                                            onChange={(e) => setFormData({ ...formData, portfolio: e.target.value })}
                                            className="w-full bg-midnight border border-slate-700 px-4 py-3 text-silver placeholder-slate-500 focus:outline-none focus:border-electric-violet transition-colors resize-none"
                                        ></textarea>
                                    </div>
                                </div>
                            </div>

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
                </div>
            </motion.div>
        </section>
    );
};

export default VibeCheckForm;

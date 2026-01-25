import React, { useEffect } from 'react';
import { motion } from 'framer-motion';

const VibeCheckForm = () => {
    useEffect(() => {
        // Tally embed script
        const d = document, w = "https://tally.so/widgets/embed.js";
        const v = function () {
            "undefined" != typeof Tally ? Tally.loadEmbeds() : d.querySelectorAll("iframe[data-tally-src]:not([src])").forEach((function (e) {
                e.src = e.dataset.tallySrc
            }))
        };
        if ("undefined" != typeof Tally) v();
        else if (d.querySelector('script[src="' + w + '"]') == null) {
            const s = d.createElement("script");
            s.src = w;
            s.onload = v;
            s.onerror = v;
            d.body.appendChild(s);
        }
    }, []);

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

                <div className="bg-surface border border-slate-800 rounded-xl shadow-lg overflow-hidden p-4">
                    <iframe
                        data-tally-src="https://tally.so/embed/rjo2R2?alignLeft=1&hideTitle=1&transparentBackground=1&dynamicHeight=1"
                        loading="lazy"
                        width="100%"
                        height="400"
                        frameBorder="0"
                        marginHeight="0"
                        marginWidth="0"
                        title="What's Your Vibe?"
                        className="w-full"
                    ></iframe>
                </div>
            </motion.div>
        </section>
    );
};

export default VibeCheckForm;

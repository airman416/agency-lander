import React from 'react';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { Smartphone, Code2, Zap } from 'lucide-react';

const Card = ({ icon: Icon, title, text, delay, stepNumber }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const rotateX = useTransform(y, [-100, 100], [30, -30]);
    const rotateY = useTransform(x, [-100, 100], [-30, 30]);

    function handleMouse(event) {
        const rect = event.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;
        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;
        x.set(xPct * 200); // amplify
        y.set(yPct * 200);
    }

    function handleMouseLeave() {
        x.set(0);
        y.set(0);
    }

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            style={{
                perspective: 1000
            }}
            className="group"
        >
            <motion.div
                onMouseMove={handleMouse}
                onMouseLeave={handleMouseLeave}
                style={{
                    rotateX,
                    rotateY,
                    transformStyle: "preserve-3d"
                }}
                className="bg-surface/50 backdrop-blur-xl border border-white/10 p-8 rounded-xl flex flex-col items-start transition-colors duration-300 h-full hover:shadow-[0_0_30px_rgba(45,212,191,0.1)] relative"
            >
                {/* Step Number */}
                <span className="absolute top-6 left-6 font-mono text-xs text-electric-violet opacity-80 tracking-widest transform translate-z-10">
                    {stepNumber} /
                </span>

                {/* Glow effect */}
                <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-xl"
                    style={{
                        background: 'radial-gradient(600px circle at var(--mouse-x, 50%) var(--mouse-y, 50%), rgba(45, 212, 191, 0.1), transparent 40%)'
                    }}
                />

                <div className="bg-slate-900/50 p-3 rounded-lg mb-4 mt-6 group-hover:bg-electric-violet/10 transition-colors duration-300 transform translate-z-10 group-hover:translate-z-12 transition-transform">
                    <Icon className="w-8 h-8 text-electric-violet" />
                </div>
                <h3 className="text-2xl font-gothic text-silver mb-2 transform translate-z-10">{title}</h3>
                <p className="text-blue-grey leading-relaxed transform translate-z-10">{text}</p>
            </motion.div>
        </motion.div>
    );
};

const HowItWorks = () => {
    const steps = [
        {
            icon: Smartphone,
            title: "Show Your Work",
            text: "Link a project you’ve prompted into existence. We value velocity and outcome over resume credentials."
        },
        {
            icon: Code2,
            title: "Quality Assurance",
            text: "We guarantee the output. Our consultancy reviews every line of code to ensure production-grade stability before handoff."
        },
        {
            icon: Zap,
            title: "Validated Demand",
            text: "Build what sells. We only assign projects with existing intent to pay from our network of influencers and businesses."
        }
    ];

    return (
        <section className="px-4 py-16 md:py-24 max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {steps.map((step, index) => (
                    <Card
                        key={index}
                        {...step}
                        stepNumber={`0${index + 1}`}
                        delay={index * 0.1 + 0.2}
                    />
                ))}
            </div>
        </section>
    );
};

export default HowItWorks;

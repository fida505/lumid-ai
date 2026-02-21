import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Heart,
    ArrowRight,
    CheckCircle2,
    MessageCircle,
    Activity,
    ShieldCheck,
    Smile,
    Plus,
    Minus,
    Brain,
    Zap,
    Star,
    Globe
} from 'lucide-react';
import { Link } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Users } from 'lucide-react';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const FeatureCard = ({ number, title, badge, description, color, delay }) => (
    <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay }}
        className="bg-white p-8 rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 flex flex-col h-full"
    >
        <span className="text-4xl font-bold text-slate-100 mb-4">{number}</span>
        <div className={`self-start px-4 py-1.5 rounded-full text-xs font-bold ${color} mb-6`}>
            {badge}
        </div>
        <h3 className="text-2xl font-bold text-slate-800 mb-4">{title}</h3>
        <p className="text-slate-500 leading-relaxed mb-8 flex-1">{description}</p>
        <div className="bg-slate-50 p-4 rounded-2xl flex items-center justify-between">
            <div className="flex -space-x-2">
                <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-200" />
                <div className="w-8 h-8 rounded-full border-2 border-white bg-slate-300" />
            </div>
            <ArrowRight size={20} className="text-slate-400" />
        </div>
    </motion.div>
);

const LandingPage = () => {
    const [openFaq, setOpenFaq] = useState(null);

    const StatCard = ({ label, value, icon: Icon }) => (
        <div className="bg-white/90 backdrop-blur-sm px-10 py-6 rounded-full pill-shadow flex items-center gap-6 border border-white/50">
            <div className="w-12 h-12 bg-lumid-dark text-white rounded-xl flex items-center justify-center shrink-0 shadow-lg shadow-lumid-dark/20">
                <Icon size={24} />
            </div>
            <div className="text-left">
                <p className="text-3xl font-bold text-slate-900 leading-tight">{value}</p>
                <p className="text-[13px] text-slate-400 font-semibold uppercase tracking-wider">{label}</p>
            </div>
        </div>
    );

    const FloatingCard = ({ children, className, delay = 0 }) => (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay, duration: 0.8 }}
            className={cn("glass rounded-2xl p-4 shadow-2xl absolute pointer-events-none", className)}
        >
            {children}
        </motion.div>
    );

    const stats = [
        { label: 'Datas Collected', value: '10K+', icon: Users },
        { label: 'Experts Approved', value: '100+', icon: Brain },
        { label: 'Responses Generated', value: '1000+', icon: Zap },
    ];

    const faqs = [
        { q: "Is Lumid AI a doctor?", a: "No, Lumid AI is an emotional support companion, not a medical professional. It helps you navigate emotions and provides grounding techniques." },
        { q: "Is it free?", a: "Yes, Lumid AI offers a free tier for individual users to ensure mental healthcare is accessible to everyone." },
        { q: "Does it need insurance?", a: "No insurance is required to use Lumid AI." },
        { q: "How does Lumid AI work?", a: "Lumid AI uses psychology-grounded chatbot architecture to understand your emotions and provide personalized support." },
    ];

    return (
        <div className="bg-white min-h-screen font-inter">
            <Navbar />

            {/* Hero Section */}
            <section className="relative pt-44 pb-32 px-6 overflow-hidden min-h-[900px] flex flex-col items-center">
                {/* Background with Dark Overlay */}
                <div className="absolute inset-0 bg-[#001a14]/90 z-0" />
                <div className="absolute inset-0 z-0">
                    <img
                        src="https://images.unsplash.com/photo-1516534775068-ba3e7458af70?auto=format&fit=crop&q=80&w=2070"
                        alt="Background"
                        className="w-full h-full object-cover opacity-40 mix-blend-overlay"
                    />
                </div>

                <div className="max-w-7xl mx-auto relative z-10 text-center">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="max-w-4xl mx-auto"
                    >
                        <h1 className="text-6xl md:text-8xl font-extrabold text-white leading-[1.1] mb-10 text-balance">
                            Help when you <br />
                            need it, right away.
                        </h1>
                        <p className="text-xl text-slate-300 leading-relaxed mb-12 max-w-2xl mx-auto opacity-90">
                            Feeling overwhelmed, anxious, or just need someone to talk to? Meet Lumid—your 24/7 emotional support companion. Always here to listen, comfort, and encourage you—completely free, with no waiting, no judgment.
                        </p>

                        {/* Hero CTAs */}
                        <div className="flex flex-col sm:flex-row gap-6 justify-center">
                            <Link to="/login" className="px-10 py-5 bg-lumid-teal hover:bg-lumid-green text-white rounded-full font-bold flex items-center justify-center gap-3 transition-all shadow-2xl shadow-lumid-teal/20 active:scale-95 text-lg">
                                Talk to Lumid AI <ArrowRight size={22} />
                            </Link>
                        </div>
                    </motion.div>

                    {/* Floating Figma Elements */}
                    <FloatingCard className="top-10 -right-20 w-80 rotate-3 hidden xl:block" delay={0.2}>
                        <div className="flex gap-4">
                            <div className="w-10 h-10 rounded-full bg-lumid-teal flex items-center justify-center text-white shrink-0">
                                <Smile size={20} />
                            </div>
                            <div className="text-left">
                                <p className="text-xs font-bold text-slate-800">Hi August, I have a stomach ache...</p>
                                <p className="text-[10px] text-slate-400 mt-1">Today, 10:45 AM</p>
                            </div>
                        </div>
                    </FloatingCard>

                    <FloatingCard className="top-40 right-20 w-64 -rotate-6 hidden xl:block" delay={0.4}>
                        <div className="flex gap-4 items-center">
                            <div className="w-10 h-10 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center shrink-0">
                                <Star size={20} />
                            </div>
                            <div className="text-left">
                                <p className="text-xs font-bold text-slate-800">Thyroid Report - 25</p>
                                <p className="text-[10px] text-slate-400 mt-1">Reviewing results...</p>
                            </div>
                        </div>
                    </FloatingCard>

                    {/* Stats Section with Figma Layout */}
                    <div className="mt-40 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
                        {stats.map((stat, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.6 + (i * 0.1) }}
                            >
                                <StatCard {...stat} />
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* How it works */}
            <section id="how-it-works" className="py-24 px-6 relative bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto text-center mb-24">
                    <p className="text-lumid-teal font-bold tracking-widest uppercase text-sm mb-4">How it works</p>
                    <h2 className="text-5xl md:text-6xl font-extrabold text-slate-900 mb-6">No downloads, No sign-ups</h2>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg">Gain access to expert Emotional Support at your fingertips, at no cost.</p>
                </div>

                <div className="relative max-w-5xl mx-auto flex justify-center">
                    {/* Centered Phone Mockup */}
                    <div className="relative w-72 md:w-80 h-[550px] md:h-[650px] bg-slate-100 rounded-[3rem] border-8 border-slate-900 shadow-2xl overflow-hidden z-10">
                        <img
                            src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=1000"
                            alt="Phone UI"
                            className="w-full h-full object-cover"
                        />
                    </div>

                    {/* Floating Cards around phone */}
                    <FloatingCard className="-left-20 top-20 w-80 hidden lg:block" delay={0.2}>
                        <div className="flex gap-4 items-center">
                            <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                                <CheckCircle2 size={16} />
                            </div>
                            <p className="text-xs font-semibold text-slate-700">How's your mood today?</p>
                        </div>
                    </FloatingCard>

                    <FloatingCard className="-right-20 top-40 w-80 hidden lg:block" delay={0.4}>
                        <div className="flex gap-4 items-center">
                            <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600">
                                <Activity size={16} />
                            </div>
                            <p className="text-xs font-semibold text-slate-700">Generating emotional insights...</p>
                        </div>
                    </FloatingCard>

                    <div className="mt-12 lg:hidden">
                        <Link to="/login" className="px-10 py-4 bg-lumid-teal text-white rounded-full font-bold inline-flex items-center gap-2">
                            Talk to Lumid AI <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* The Features */}
            <section id="features" className="py-24 px-6 bg-slate-50">
                <div className="max-w-7xl mx-auto text-center mb-20">
                    <p className="text-lumid-teal font-bold tracking-widest uppercase text-sm mb-4">The Features</p>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">What Lumid AI can Do For You</h2>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg">Lumid listens when others can't. A comforting, judgment free space — anytime you need to talk.</p>
                </div>

                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-10">
                    <div className="grid grid-cols-1 gap-10">
                        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col items-start gap-4">
                            <span className="text-6xl font-extrabold text-[#eef2f1]">01</span>
                            <div className="px-5 py-2 rounded-full bg-emerald-50 text-emerald-600 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-emerald-600" /> Emotional Check-Ins
                            </div>
                            <h3 className="text-2xl font-bold text-slate-800 mt-2">Your safe space for mental clarity</h3>
                            <p className="text-slate-500 leading-relaxed text-lg">Lumid gently tracks your emotional patterns over time, so you don't have to repeat your story. Whether it's anxiety, grief, or daily stress, Lumid listens and remembers, helping you reflect, grow, and feel supported — always at your pace.</p>
                        </div>

                        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col items-start gap-4 overflow-hidden relative group">
                            <span className="text-6xl font-extrabold text-[#eef2f1]">03</span>
                            <div className="px-5 py-2 rounded-full bg-blue-50 text-blue-600 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-blue-600" /> Emotional Guidance & Self-Care
                            </div>
                            <h3 className="text-2xl font-bold text-slate-800 mt-2">Know what you're feeling — and how to respond with kindness.</h3>
                            <p className="text-slate-500 leading-relaxed text-lg">Struggling to make sense of your emotions? Lumid helps you recognize your mental state, offers gentle insights, and suggests personalized self-care ideas.</p>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 gap-10">
                        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col items-start gap-4 overflow-hidden relative group">
                            <span className="text-6xl font-extrabold text-[#eef2f1]">02</span>
                            <div className="px-5 py-2 rounded-full bg-amber-50 text-amber-600 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-amber-600" /> Mood Awareness & Support
                            </div>
                            <h3 className="text-2xl font-bold text-slate-800 mt-2">Understand Your Feelings. Explore the "Why." Heal from Within.</h3>
                            <p className="text-slate-500 leading-relaxed text-lg">Confused by your mood swings or constant stress? Lumid helps you gently explore what's behind those feelings — offering clarity, emotional grounding, and guidance on how to cope or feel better. You're never alone in this.</p>
                        </div>

                        <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm flex flex-col items-start gap-4">
                            <span className="text-6xl font-extrabold text-[#eef2f1]">04</span>
                            <div className="px-5 py-2 rounded-full bg-purple-50 text-purple-600 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-purple-600" /> Reflective Support & Clarity
                            </div>
                            <h3 className="text-2xl font-bold text-slate-800 mt-2">Tired of emotional confusion? Gain clarity when your thoughts feel heavy.</h3>
                            <p className="text-slate-500 leading-relaxed text-lg">Lumid helps unpack your feelings in simple, caring ways — highlighting emotional triggers, patterns, and offering thoughtful, healing reflections. No pressure. Just clarity.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Use cases */}
            <section id="use-cases" className="py-24 px-6 bg-white">
                <div className="max-w-7xl mx-auto text-center mb-16">
                    <p className="text-lumid-teal font-bold tracking-widest uppercase text-sm mb-4">Use cases</p>
                    <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">See how others use Lumid AI</h2>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg text-balance">Real people, real questions—see how Lumid AI supports 2M users on their health journey.</p>
                </div>

                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-wrap justify-center gap-4 mb-16">
                        {["Heart Health", "Diabetes & Endocrine", "Mental Health", "Women's Health", "Skin Conditions", "Digestive Health"].map((cat, i) => (
                            <button key={i} className={cn("px-6 py-3 rounded-full font-bold text-sm transition-all", i === 0 ? "bg-lumid-teal text-white shadow-lg" : "bg-slate-50 text-slate-600 hover:bg-slate-100 border border-slate-200")}>
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { title: "Symptom Evaluation", query: "I've been feeling chest pain. Should I be concerned?", response: "Understanding chest pain types and when to seek help." },
                            { title: "Medication Concerns", query: "Beta-blockers are making me dizzy. Is that normal?", response: "Common side effects and what to do about them." },
                            { title: "Diagnostic Clarification", query: "My cholesterol numbers are confusing. Help?", response: "What HDL, LDL, and triglycerides mean." },
                            { title: "Lifestyle Adjustments", query: "Stroke recovery: what diet and exercise plan is best?", response: "Low-sodium meals and safe post-stroke exercises." }
                        ].map((card, i) => (
                            <div key={i} className="bg-white rounded-3xl border border-slate-100 shadow-sm overflow-hidden flex flex-col h-full hover:shadow-md transition-shadow">
                                <div className="p-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between">
                                    <div className="flex items-center gap-2">
                                        <div className="w-8 h-8 rounded-full bg-slate-200 flex items-center justify-center text-[10px] font-bold text-slate-500 uppercase">AU</div>
                                        <div className="flex items-center gap-1 font-bold text-sm text-slate-800">Lumid AI <CheckCircle2 size={14} className="text-lumid-teal" /></div>
                                    </div>
                                </div>
                                <div className="p-6 flex-grow flex flex-col">
                                    <div className="bg-[#1e3a45] text-white p-4 rounded-2xl rounded-bl-none mb-4 text-sm font-medium">
                                        {card.query}
                                    </div>
                                    <div className="bg-slate-50 p-4 rounded-2xl rounded-br-none ml-2 text-sm text-slate-500 mb-6">
                                        ...
                                    </div>
                                    <div className="mt-auto">
                                        <div className="flex items-center gap-2 text-emerald-600 mb-2">
                                            <ShieldCheck size={16} />
                                            <span className="text-xs font-bold uppercase tracking-wider">{card.title}</span>
                                        </div>
                                        <p className="text-sm text-slate-500">{card.response}</p>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="text-center mt-12">
                        <Link to="/login" className="px-10 py-4 bg-lumid-teal text-white rounded-full font-bold inline-flex items-center gap-2 hover:bg-lumid-dark transition-all">
                            Talk to Lumid AI <ArrowRight size={20} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Comparison Table */}
            <section className="py-24 px-6 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <p className="text-lumid-teal font-bold tracking-widest uppercase text-sm mb-4">Comparison</p>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">What You Actually Care About</h2>
                        <h3 className="text-2xl font-bold text-slate-600 mb-6 italic">august AI vs. Others</h3>
                        <p className="text-slate-500 max-w-3xl mx-auto text-lg">How does Lumid AI compare to Google and ChatGPT? Here's why Lumid AI is the future of personal healthcare.</p>
                    </div>

                    <div className="max-w-6xl mx-auto overflow-x-auto rounded-[2rem] border border-slate-100 shadow-sm bg-white p-2">
                        <table className="w-full border-collapse">
                            <thead>
                                <tr className="text-sm uppercase tracking-widest text-slate-400">
                                    <th className="py-8 px-6 text-left font-semibold">Care Aspects</th>
                                    <th className="py-8 px-6 text-center bg-emerald-50/50 rounded-t-2xl">
                                        <div className="flex items-center justify-center gap-2 text-lumid-teal font-bold">
                                            Lumid AI
                                        </div>
                                    </th>
                                    <th className="py-8 px-6 text-center font-bold text-slate-800">ChatGPT</th>
                                    <th className="py-8 px-6 text-center font-bold text-slate-800">Google</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-100">
                                {[
                                    ["Emotional Understanding", "Feels like a caring friend—deeply empathetic, emotionally attentive, and truly supportive.", "Polite and helpful, but emotional warmth can be lacking unless specifically prompted.", "Not designed for emotions—just data, no feelings."],
                                    ["Support Style", "Warm, human-like, and therapeutic—a safe space to be yourself, vent, and reflect.", "Often helpful, but responses can feel robotic or distant.", "Cold, info-heavy; just delivers search results."],
                                    ["Personalization", "Remembers your moods, adapts with you, and personalizes responses for your emotional journey.", "Some short-term memory (if enabled), but rarely offers emotional follow-ups.", "No memory, no personal touch."],
                                    ["Availability", "24/7, real-time chat—always ready to listen via web or WhatsApp.", "Always available, but only responds through certain apps or sites.", "Always on, but only returns web pages—no interactive chat."],
                                    ["Follow-Ups & Check-Ins", "Proactive: checks in with you and supports your progress, based on how you've felt before.", "Only offers this if specifically programmed to, not automatic.", "No check-ins, you're on your own."],
                                    ["Language Support", "Speaks your language—with emotional context and cultural awareness built in.", "Good with languages, but empathy isn't always present in translations.", "Literal machine translation; often misses the human meaning behind words."],
                                    ["Cost", "Absolutely FREE—all care and support, with no fees or catches.", "Free or paid, with limited meaningful support.", "Free to search but doesn't offer genuine care or support."]
                                ].map((row, i) => (
                                    <tr key={i} className="group transition-colors">
                                        <td className="py-8 px-6 text-slate-700 font-bold text-sm">{row[0]}</td>
                                        <td className="py-8 px-8 text-emerald-700 font-medium text-sm bg-emerald-50/50 leading-relaxed border-x border-emerald-100/30">
                                            {row[1].split('—').map((part, idx) => (
                                                <span key={idx} className={idx === 0 ? "font-bold text-emerald-800" : ""}>
                                                    {idx > 0 && "—"}{part}
                                                </span>
                                            ))}
                                        </td>
                                        <td className="py-8 px-8 text-slate-500 text-sm italic text-center leading-relaxed">{row[2]}</td>
                                        <td className="py-8 px-8 text-slate-500 text-sm text-center leading-relaxed">{row[3]}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* Why Choose Section */}
            <section className="py-24 px-6 bg-white overflow-hidden">
                <div className="max-w-6xl mx-auto">
                    <div className="bg-emerald-50/50 rounded-[4rem] p-12 md:p-24 text-center relative overflow-hidden border border-emerald-100">
                        <div className="relative z-10 flex flex-col items-center">
                            <p className="text-lumid-teal font-bold tracking-widest uppercase text-sm mb-4">Why Choose Lumid?</p>
                            <h2 className="text-4xl md:text-6xl font-extrabold text-[#002b21] mb-6">Not just smart—emotionally intelligent.</h2>
                            <p className="text-slate-500 max-w-2xl mx-auto mb-10 text-lg leading-relaxed">
                                Lumid isn't built for diagnoses. It's built to understand how you feel, offer comfort, and be there when no one else is.
                            </p>
                            <Link to="/login" className="px-10 py-4 bg-black text-white rounded-full font-bold text-lg hover:bg-slate-900 transition-all inline-flex items-center gap-3 shadow-xl">
                                Get Started
                            </Link>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mt-20 relative z-10">
                            {[
                                { icon: Brain, title: "Emotionally-Aware AI Companion", desc: "Built with expert-curated psychological insights—Lumid knows how to listen, validate, and support with care." },
                                { icon: ShieldCheck, title: "Trusted Conversations", desc: "92% of users feel calmer after chatting with Lumid" },
                                { icon: MessageCircle, title: "Always Available", desc: "Whether it's 2 PM or 2 AM, Lumid's here to help you breathe, reset, and feel a little more okay." }
                            ].map((item, i) => (
                                <div key={i} className="flex flex-col items-center">
                                    <div className="w-16 h-16 bg-lumid-teal rounded-2xl flex items-center justify-center text-white mb-6 shadow-xl shadow-lumid-teal/20">
                                        <item.icon size={28} />
                                    </div>
                                    <h4 className="font-bold text-slate-800 mb-4 text-lg">{item.title}</h4>
                                    <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Before And After Section */}
            <section className="py-24 px-6 bg-white overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-20">
                        <p className="text-lumid-teal font-bold tracking-widest uppercase text-sm mb-4">Before And After</p>
                        <h2 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Why Settle for Less? <br /> Upgrade to Lumid AI</h2>
                        <p className="text-slate-500 max-w-lg mx-auto text-lg">Have a medical companion right in your pocket.</p>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="p-10 space-y-10">
                            <div className="text-center lg:text-left mb-12">
                                <h3 className="text-3xl font-bold text-slate-800 mb-2">Old Way</h3>
                                <p className="text-slate-400 font-bold tracking-widest uppercase text-xs">DISCONNECTED CARE</p>
                            </div>
                            <div className="space-y-8">
                                {[
                                    "Cold, complicated health portals—no real human touch.",
                                    "Stressful doctor visits for simple questions, no one to talk to when you feel anxious.",
                                    "No emotional support; advice feels robotic and generic.",
                                    "Long waits, impersonal responses—or none at all when you're seeking comfort.",
                                    "Never remembers how you felt last time or adapts support for you."
                                ].map((item, i) => (
                                    <div key={i} className="flex gap-4 items-start text-slate-400">
                                        <div className="w-6 h-6 rounded-full border border-slate-200 flex items-center justify-center shrink-0 mt-1">
                                            <Minus size={14} />
                                        </div>
                                        <p className="text-lg leading-relaxed">{item}</p>
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="bg-emerald-50/30 p-10 md:p-16 rounded-[4rem] border border-emerald-100 shadow-2xl shadow-emerald-900/5">
                            <div className="text-center lg:text-left mb-12">
                                <h3 className="text-3xl font-bold text-lumid-teal mb-2">Lumid.ai Way</h3>
                                <p className="text-slate-400 font-bold tracking-widest uppercase text-xs">EMPATHY, SUPPORT, CONNECTION</p>
                            </div>
                            <div className="space-y-8">
                                {[
                                    "Genuine understanding—AI that recognizes your emotions and responds with care, like a friend.",
                                    "Instant, judgment-free support—for health worries, emotional moments, or just when you need someone to talk to.",
                                    "Personalized guidance—advice, reminders, and conversations that adapt to your feelings and needs over time.",
                                    "Always available—real-time chat 24/7, with proactive emotional check-ins from Lumid.",
                                    "Built for well-being—privacy-first, deeply empathetic, and focused on helping you feel better every day."
                                ].map((item, rowIdx) => (
                                    <div key={rowIdx} className="flex gap-4 items-start text-slate-700">
                                        <div className="w-6 h-6 rounded-full bg-lumid-teal flex items-center justify-center shrink-0 mt-1 text-white">
                                            <CheckCircle2 size={14} />
                                        </div>
                                        <p className="text-lg leading-relaxed">
                                            {item.split('—').map((part, idx) => (
                                                <span key={idx} className={idx === 0 ? "font-bold text-slate-900" : ""}>
                                                    {idx > 0 && "—"}{part}
                                                </span>
                                            ))}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* FAQs */}
            <section id="faqs" className="py-24 px-6 bg-slate-50">
                <div className="max-w-3xl mx-auto">
                    <div className="text-center mb-16">
                        <p className="text-lumid-teal font-bold tracking-widest uppercase text-sm mb-4">FAQs</p>
                        <h2 className="text-4xl font-bold text-slate-900 mb-6">Common Questions</h2>
                    </div>

                    <div className="space-y-4">
                        {faqs.map((faq, i) => (
                            <div key={i} className="bg-white rounded-2xl border border-slate-100 overflow-hidden">
                                <button
                                    onClick={() => setOpenFaq(openFaq === i ? null : i)}
                                    className="w-full p-6 flex items-center justify-between text-left hover:bg-slate-50 transition-colors"
                                >
                                    <span className="font-bold text-slate-800">{faq.q}</span>
                                    <div className={`w-8 h-8 rounded-full bg-lumid-teal/10 flex items-center justify-center text-lumid-teal transition-transform duration-300 ${openFaq === i ? 'rotate-180' : ''}`}>
                                        <Plus size={18} />
                                    </div>
                                </button>
                                <AnimatePresence>
                                    {openFaq === i && (
                                        <motion.div
                                            initial={{ height: 0 }}
                                            animate={{ height: 'auto' }}
                                            exit={{ height: 0 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="p-6 pt-0 text-slate-500 leading-relaxed border-t border-slate-50">
                                                {faq.a}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-32 px-6">
                <div className="max-w-7xl mx-auto">
                    <div className="bg-lumid-dark rounded-[4rem] p-12 md:p-24 text-center text-white relative overflow-hidden">
                        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
                            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-lumid-teal to-transparent" />
                        </div>
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                        >
                            <ShieldCheck size={64} className="mx-auto text-emerald-400 mb-8" />
                            <h2 className="text-4xl md:text-6xl font-bold mb-8">Your Privacy is Our Priority</h2>
                            <p className="text-white/60 max-w-2xl mx-auto mb-12 text-lg leading-relaxed">
                                Lumid AI never requires personally identifiable information to assist you. Your health data remains secure, protected by industry-leading encryption.
                            </p>
                            <Link to="/login" className="px-10 py-5 bg-white text-lumid-dark rounded-full font-bold text-lg hover:bg-emerald-50 transition-all inline-flex items-center gap-3">
                                Get Started Securely <ArrowRight size={22} />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
};

export default LandingPage;

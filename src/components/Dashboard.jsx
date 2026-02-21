import React from 'react';
import {
    TrendingUp,
    Activity,
    Brain,
    Calendar,
    Users,
    MessageCircle,
    Clock
} from 'lucide-react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon: Icon, trend, color }) => (
    <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-start justify-between">
        <div>
            <p className="text-slate-500 text-sm font-medium mb-1">{title}</p>
            <h3 className="text-2xl font-bold text-slate-800">{value}</h3>
            {trend && (
                <span className="text-emerald-500 text-xs font-semibold flex items-center gap-1 mt-2">
                    <TrendingUp size={14} /> {trend}
                </span>
            )}
        </div>
        <div className={`p-3 rounded-xl ${color} bg-opacity-10 ${color.replace('bg-', 'text-')}`}>
            <Icon size={24} />
        </div>
    </div>
);

const Dashboard = () => {
    return (
        <div className="flex-1 overflow-y-auto p-6 md:p-10 bg-slate-50">
            <div className="max-w-7xl mx-auto">
                <header className="mb-10">
                    <h1 className="text-3xl font-bold text-slate-800 mb-2">Welcome back, august!</h1>
                    <p className="text-slate-500">Here's your emotional well-being overview for this week.</p>
                </header>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
                    <StatCard
                        title="Emotional Resilience"
                        value="82%"
                        icon={Brain}
                        trend="+5% from last week"
                        color="bg-lumid-teal"
                    />
                    <StatCard
                        title="Active Sessions"
                        value="14"
                        icon={Activity}
                        color="bg-blue-500"
                    />
                    <StatCard
                        title="Check-ins Done"
                        value="28"
                        icon={Calendar}
                        color="bg-purple-500"
                    />
                    <StatCard
                        title="Insights Found"
                        value="7"
                        icon={MessageCircle}
                        color="bg-emerald-500"
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-10">
                    {/* Mood Tracking Card */}
                    <div className="lg:col-span-2 bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                        <h3 className="text-xl font-bold text-slate-800 mb-6">Mood Pattern</h3>
                        <div className="h-64 flex items-end justify-between gap-2">
                            {[60, 45, 80, 55, 90, 70, 85].map((height, i) => (
                                <div key={i} className="flex-1 flex flex-col items-center gap-2">
                                    <motion.div
                                        initial={{ height: 0 }}
                                        animate={{ height: `${height}%` }}
                                        transition={{ duration: 1, delay: i * 0.1 }}
                                        className="w-full bg-gradient-to-t from-lumid-teal/40 to-lumid-teal rounded-t-lg"
                                    />
                                    <span className="text-xs text-slate-400 font-medium">{['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}</span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Psychologist View Mockup */}
                    <div className="bg-lumid-dark text-white p-8 rounded-3xl shadow-xl">
                        <h3 className="text-xl font-bold mb-6">Psychologist Insights</h3>
                        <div className="space-y-6">
                            <div className="flex gap-4">
                                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                                    <Users size={20} />
                                </div>
                                <div>
                                    <p className="font-semibold">Professional Support</p>
                                    <p className="text-sm text-white/60">Dr. Sarah assigned a new exercise</p>
                                </div>
                            </div>
                            <div className="flex gap-4">
                                <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center shrink-0">
                                    <Clock size={20} />
                                </div>
                                <div>
                                    <p className="font-semibold">Next Session</p>
                                    <p className="text-sm text-white/60">Tuesday at 4:30 PM</p>
                                </div>
                            </div>
                            <button className="w-full mt-4 py-3 bg-lumid-green hover:bg-white hover:text-lumid-dark transition-all rounded-xl font-bold">
                                View Detailed Report
                            </button>
                        </div>
                    </div>
                </div>

                {/* Emotional Tracking UI Cards */}
                <h3 className="text-xl font-bold text-slate-800 mb-6">Emotional Insights</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="bg-emerald-50 p-6 rounded-2xl border border-emerald-100 border-l-4 border-l-emerald-500">
                        <p className="text-emerald-800 font-semibold mb-2">Growth Milestone</p>
                        <p className="text-emerald-600 text-sm">You've consistently practiced mindfulness for 5 days. Your stress levels have decreased by 12%.</p>
                    </div>
                    <div className="bg-amber-50 p-6 rounded-2xl border border-amber-100 border-l-4 border-l-amber-500">
                        <p className="text-amber-800 font-semibold mb-2">Focus Area</p>
                        <p className="text-amber-600 text-sm">Your late-night check-ins show slightly more anxiety. Let's try a guided relaxation tonight.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;

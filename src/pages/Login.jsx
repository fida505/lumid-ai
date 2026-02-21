import React from 'react';
import { Heart, Mail, Lock, ArrowRight, Github } from 'lucide-react';
import { Link } from 'react-router-dom';

const Login = () => {
    return (
        <div className="min-h-screen bg-lumid-bg flex items-center justify-center p-6">
            <div className="max-w-md w-full">
                {/* Branding */}
                <div className="text-center mb-10">
                    <div className="bg-lumid-teal w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-lumid-teal/20">
                        <Heart size={32} className="text-white fill-white" />
                    </div>
                    <h1 className="text-3xl font-bold text-slate-900 mb-2">Welcome to Lumid AI</h1>
                    <p className="text-slate-500">Your companion for emotional well-being.</p>
                </div>

                {/* Card */}
                <div className="bg-white p-8 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
                    <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Email Address</label>
                            <div className="relative">
                                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    type="email"
                                    placeholder="name@example.com"
                                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-lumid-teal/20 focus:border-lumid-teal transition-all"
                                />
                            </div>
                        </div>

                        <div>
                            <label className="block text-sm font-semibold text-slate-700 mb-2">Password</label>
                            <div className="relative">
                                <Lock className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-lumid-teal/20 focus:border-lumid-teal transition-all"
                                />
                            </div>
                        </div>

                        <div className="flex items-center justify-between text-xs sm:text-sm">
                            <label className="flex items-center gap-2 text-slate-600 cursor-pointer">
                                <input type="checkbox" className="rounded border-slate-300 text-lumid-teal focus:ring-lumid-teal" />
                                Remember me
                            </label>
                            <a href="#" className="text-lumid-teal font-semibold hover:underline">Forgot password?</a>
                        </div>

                        <Link
                            to="/chat"
                            className="w-full bg-lumid-teal hover:bg-lumid-dark text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-2 transition-all shadow-lg active:scale-95"
                        >
                            Sign In
                            <ArrowRight size={18} />
                        </Link>
                    </form>

                    <div className="relative my-8 text-center">
                        <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-slate-100"></div></div>
                        <span className="relative px-4 bg-white text-slate-400 text-sm">or continue with</span>
                    </div>

                    <button className="w-full py-3 border border-slate-200 rounded-xl flex items-center justify-center gap-2 hover:bg-slate-50 transition-all font-semibold text-slate-700">
                        <Github size={20} />
                        GitHub Account
                    </button>
                </div>

                <p className="text-center mt-8 text-slate-500 text-sm">
                    Don't have an account? <a href="#" className="text-lumid-teal font-bold hover:underline">Start free trial</a>
                </p>
            </div>
        </div>
    );
};

export default Login;

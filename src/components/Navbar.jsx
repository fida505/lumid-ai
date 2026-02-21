import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart, Menu, X, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'How it works', href: '#how-it-works' },
        { name: 'Features', href: '#features' },
        { name: 'Case Studies', href: '#use-cases' },
        { name: 'FAQs', href: '#faqs' },
    ];

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white/80 backdrop-blur-md py-4 shadow-sm' : 'bg-transparent py-6'
            }`}>
            <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                <Link to="/" className="flex items-center gap-2 group">
                    <div className="bg-lumid-teal p-1.5 rounded-lg group-hover:scale-110 transition-transform">
                        <Heart size={20} className="text-white fill-white" />
                    </div>
                    <span className="text-xl font-bold text-slate-900">Lumid AI</span>
                </Link>

                {/* Desktop Nav */}
                <div className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            className="text-sm font-semibold text-slate-600 hover:text-lumid-teal transition-colors"
                        >
                            {link.name}
                        </a>
                    ))}
                    <Link
                        to="/login"
                        className="px-6 py-2.5 bg-lumid-dark text-white rounded-full text-sm font-bold hover:bg-slate-800 transition-all active:scale-95"
                    >
                        Get Started
                    </Link>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden text-slate-900"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile Menu */}
            {isMobileMenuOpen && (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="absolute top-full left-0 right-0 bg-white border-b shadow-xl p-6 md:hidden flex flex-col gap-6"
                >
                    {navLinks.map((link) => (
                        <a
                            key={link.name}
                            href={link.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="text-lg font-semibold text-slate-800"
                        >
                            {link.name}
                        </a>
                    ))}
                    <Link
                        to="/login"
                        className="w-full py-4 bg-lumid-teal text-white rounded-2xl text-center font-bold"
                    >
                        Get Started
                    </Link>
                </motion.div>
            )}
        </nav>
    );
};

export default Navbar;

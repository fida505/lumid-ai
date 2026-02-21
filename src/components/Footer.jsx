import React from 'react';
import { Heart, Instagram, Twitter, Linkedin, Github } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-white py-20 px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
                <div className="col-span-1 md:col-span-1">
                    <div className="flex items-center gap-2 mb-6">
                        <div className="bg-lumid-teal p-1.5 rounded-lg">
                            <Heart size={20} className="text-white fill-white" />
                        </div>
                        <span className="text-xl font-bold">Lumid AI</span>
                    </div>
                    <p className="text-slate-400 text-sm leading-relaxed mb-6">
                        Building the future of mental well-being infrastructure through responsible AI.
                    </p>
                    <div className="flex gap-4">
                        <a href="#" className="text-slate-400 hover:text-lumid-teal transition-colors"><Twitter size={20} /></a>
                        <a href="#" className="text-slate-400 hover:text-lumid-teal transition-colors"><Linkedin size={20} /></a>
                        <a href="#" className="text-slate-400 hover:text-lumid-teal transition-colors"><Instagram size={20} /></a>
                    </div>
                </div>

                <div>
                    <h4 className="font-bold mb-6">Product</h4>
                    <ul className="space-y-4 text-slate-400 text-sm">
                        <li><a href="#" className="hover:text-white transition-colors">How it works</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Features</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Use Cases</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Security</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-6">Company</h4>
                    <ul className="space-y-4 text-slate-400 text-sm">
                        <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Careers</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Privacy Policy</a></li>
                        <li><a href="#" className="hover:text-white transition-colors">Terms of Service</a></li>
                    </ul>
                </div>

                <div>
                    <h4 className="font-bold mb-6">Contact</h4>
                    <ul className="space-y-4 text-slate-400 text-sm">
                        <li>support@lumidai.in</li>
                        <li>+91 (000) 000-0000</li>
                        <li>Bangalore, India</li>
                    </ul>
                </div>
            </div>
            <div className="max-w-7xl mx-auto pt-12 mt-12 border-t border-slate-800 text-center text-slate-500 text-xs">
                © {new Date().getFullYear()} Lumid AI. All rights reserved.
            </div>
        </footer>
    );
};

export default Footer;

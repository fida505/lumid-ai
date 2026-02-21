import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';
import {
    Settings,
    User,
    LogOut,
    Menu,
    X,
    Heart,
    Plus,
    MessageSquare
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

import { useChat } from '../context/ChatContext';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const Sidebar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const { chats, activeChatId, createNewChat, selectChat } = useChat();

    return (
        <>
            {/* Mobile Toggle */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-md text-lumid-green"
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Sidebar Overlay */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Sidebar Content */}
            <aside className={cn(
                "fixed inset-y-0 left-0 bg-white w-72 z-40 flex flex-col transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static lg:h-screen shadow-xl",
                isOpen ? "translate-x-0" : "-translate-x-full"
            )}>
                {/* Branding Area - Dark Green in Figma */}
                <div className="bg-[#002b21] p-6 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="bg-lumid-green p-2 rounded-xl text-white shadow-lg shadow-lumid-green/20">
                            <Heart size={20} fill="currentColor" />
                        </div>
                        <div>
                            <h1 className="text-xl font-bold text-white leading-tight">Lumid</h1>
                            <p className="text-[10px] text-lumid-green font-bold uppercase tracking-wider">Emotional AI</p>
                        </div>
                    </div>
                    <button onClick={() => setIsOpen(false)} className="lg:hidden text-white/60 hover:text-white">
                        <X size={20} />
                    </button>
                </div>

                {/* New Chat Button */}
                <div className="p-4 mt-2">
                    <button
                        onClick={() => {
                            createNewChat();
                            setIsOpen(false);
                        }}
                        className="w-full bg-lumid-green hover:bg-[#007a58] text-white py-4 px-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all shadow-xl shadow-lumid-green/10 active:scale-[0.98]"
                    >
                        <Plus size={20} strokeWidth={3} />
                        New Chat
                    </button>
                </div>

                {/* Chat List */}
                <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3">
                    {chats.map((chat) => (
                        <button
                            key={chat.id}
                            onClick={() => {
                                selectChat(chat.id);
                                setIsOpen(false);
                            }}
                            className={cn(
                                "w-full text-left p-4 rounded-[1.25rem] transition-all group relative",
                                activeChatId === chat.id
                                    ? "bg-emerald-50 text-slate-900 border border-emerald-100"
                                    : "hover:bg-slate-50 text-slate-500 border border-transparent"
                            )}
                        >
                            <div className="flex items-start gap-4">
                                <MessageSquare size={18} className={cn(
                                    "mt-0.5 shrink-0",
                                    activeChatId === chat.id ? "text-lumid-green" : "text-slate-300 group-hover:text-lumid-green"
                                )} />
                                <div className="overflow-hidden">
                                    <p className="text-sm font-bold truncate">{chat.title}</p>
                                    <p className="text-[10px] text-slate-400 mt-1.5 font-medium">{chat.date}</p>
                                </div>
                            </div>
                        </button>
                    ))}
                    {chats.length === 0 && (
                        <div className="px-4 py-8 text-center">
                            <p className="text-xs text-slate-400">No chat history yet</p>
                        </div>
                    )}
                </div>

                {/* Footer Actions */}
                <div className="p-4 space-y-2 border-t border-slate-50">
                    <NavLink
                        to="/settings"
                        className={({ isActive }) => cn(
                            "flex items-center gap-4 px-4 py-3.5 rounded-2xl text-[13px] font-bold transition-all",
                            isActive ? "bg-slate-50 text-lumid-green" : "text-slate-500 hover:bg-slate-50"
                        )}
                    >
                        <Settings size={18} />
                        Settings
                    </NavLink>
                    <NavLink
                        to="/profile"
                        className={({ isActive }) => cn(
                            "flex items-center gap-4 px-4 py-3.5 rounded-2xl text-[13px] font-bold transition-all",
                            isActive ? "bg-slate-50 text-lumid-green" : "text-slate-500 hover:bg-slate-50"
                        )}
                    >
                        <User size={18} />
                        Profile
                    </NavLink>
                </div>
            </aside>
        </>
    );
};

export default Sidebar;

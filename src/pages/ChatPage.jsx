import React, { useState, useEffect, useRef } from 'react';
import ChatBubble from '../components/ChatBubble';
import MessageInput from '../components/MessageInput';
import { sendMessage, sendMessageStream } from '../services/api';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Menu,
    User,
    Wind,
    BookOpen,
    Heart,
    Brain,
    ChevronDown
} from 'lucide-react';

import { useChat } from '../context/ChatContext';

const ActivityCard = ({ icon: Icon, title, subtitle, color, onClick }) => (
    <button
        onClick={onClick}
        className="bg-white p-6 rounded-2xl shadow-sm border border-slate-50 flex items-center gap-4 hover:shadow-md hover:border-lumid-green/20 transition-all text-left active:scale-[0.98] group"
    >
        <div className={cn(
            "w-12 h-12 rounded-xl flex items-center justify-center shrink-0 transition-transform group-hover:scale-110",
            color
        )}>
            <Icon size={24} className="text-white" />
        </div>
        <div>
            <h3 className="font-bold text-slate-800 text-sm">{title}</h3>
            <p className="text-xs text-slate-400 mt-0.5">{subtitle}</p>
        </div>
    </button>
);

const cn = (...inputs) => inputs.filter(Boolean).join(' ');

const ChatPage = () => {
    const { activeChatId, getActiveChat, saveMessage, setActiveChatId } = useChat();
    const [messages, setMessages] = useState([]);
    const [showWelcome, setShowWelcome] = useState(true);
    const [isLoading, setIsLoading] = useState(false);
    const messagesEndRef = useRef(null);

    // Sync local state with context when active chat changes
    useEffect(() => {
        const activeChat = getActiveChat();
        if (activeChat) {
            setMessages(activeChat.messages);
            setShowWelcome(false);
        } else {
            setMessages([]);
            setShowWelcome(true);
        }
    }, [activeChatId, getActiveChat]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const handleSendMessage = async (text) => {
        // If it's a new chat, generate a temporary ID until the first message is saved
        let currentChatId = activeChatId || Date.now();

        if (showWelcome) setShowWelcome(false);

        const userMessage = {
            id: Date.now(),
            message: text,
            isBot: false,
            timestamp: new Date().toISOString()
        };

        setMessages(prev => [...prev, userMessage]);
        setIsLoading(true);

        const botMessageId = Date.now() + 1;

        try {
            let fullReply = "";
            let botMessageCreated = false;

            await sendMessageStream(text, (chunk) => {
                if (!botMessageCreated) {
                    setIsLoading(false);
                    botMessageCreated = true;
                    fullReply += chunk;
                    setMessages(prev => [...prev, {
                        id: botMessageId,
                        message: fullReply,
                        isBot: true,
                        timestamp: new Date().toISOString()
                    }]);
                } else {
                    fullReply += chunk;
                    setMessages(prev => prev.map(msg =>
                        msg.id === botMessageId
                            ? { ...msg, message: fullReply }
                            : msg
                    ));
                }
            });

            // Save both messages to context for persistence
            saveMessage(currentChatId, text, false);
            saveMessage(currentChatId, fullReply, true);

            // If it was a new chat, make it the active one
            if (!activeChatId) {
                setActiveChatId(currentChatId);
            }

            setIsLoading(false);
        } catch (_error) {
            setIsLoading(false);
            const errorMsg = "I'm having a bit of trouble connecting right now. Please try again later.";
            setMessages(prev => [...prev, {
                id: Date.now() + 2,
                message: errorMsg,
                isBot: true,
                timestamp: new Date().toISOString()
            }]);

            // Persist the error interaction too
            saveMessage(currentChatId, text, false);
            saveMessage(currentChatId, errorMsg, true);
            if (!activeChatId) setActiveChatId(currentChatId);
        }
    };

    const activities = [
        { icon: Wind, title: "Breathing Exercise", subtitle: "Guided relaxation", color: "bg-[#4cc9f0]" },
        { icon: BookOpen, title: "Journal Thoughts", subtitle: "Express yourself", color: "bg-[#4cc9a7]" },
        { icon: Heart, title: "Positive Affirmation", subtitle: "Build confidence", color: "bg-[#4361ee]" },
        { icon: Brain, title: "Reframe Thoughts", subtitle: "New perspective", color: "bg-[#f72585]" },
    ];

    return (
        <div className="flex flex-col h-full bg-[#f9fdfc]">
            {/* Header */}
            <header className="h-16 bg-white flex items-center justify-between px-6 border-b border-slate-50">
                <div className="flex items-center gap-3">
                    <Menu className="lg:hidden text-slate-400 mr-2" size={20} />
                    <div className="bg-lumid-green/10 p-1.5 rounded-lg text-lumid-green">
                        <Heart size={18} fill="currentColor" />
                    </div>
                    <div>
                        <h2 className="text-sm font-bold text-slate-800">Lumid AI</h2>
                        <p className="text-[10px] text-lumid-green font-medium">Emotional Support Assistant</p>
                    </div>
                </div>
                <div className="bg-lumid-light p-1.5 rounded-full flex items-center justify-center text-lumid-green border border-lumid-green/20">
                    <User size={18} />
                </div>
            </header>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto px-4 py-8 relative">
                <div className="max-w-3xl mx-auto h-full">
                    <AnimatePresence mode="wait">
                        {showWelcome ? (
                            <motion.div
                                key="welcome"
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="flex flex-col items-center justify-center h-full text-center"
                            >
                                <div className="bg-lumid-green p-4 rounded-2xl text-white mb-6 shadow-xl shadow-lumid-green/20">
                                    <ChevronDown size={32} strokeWidth={3} />
                                </div>
                                <h1 className="text-3xl font-bold text-slate-800 mb-2">How can I help you today?</h1>
                                <p className="text-slate-500 mb-12 max-w-md">I'm here to provide emotional support and guidance. Share what's on your mind or choose an activity below.</p>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full">
                                    {activities.map((act, i) => (
                                        <ActivityCard key={i} {...act} onClick={() => handleSendMessage(act.title)} />
                                    ))}
                                </div>
                            </motion.div>
                        ) : (
                            <motion.div key="chat" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-2">
                                {messages.map((msg) => (
                                    <ChatBubble key={msg.id} {...msg} />
                                ))}

                                {isLoading && (
                                    <motion.div
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        className="flex justify-start px-4 mb-4"
                                    >
                                        <div className="bg-slate-100 px-5 py-4 rounded-2xl rounded-bl-none flex gap-1.5">
                                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                                            <span className="w-1.5 h-1.5 bg-slate-400 rounded-full animate-bounce" />
                                        </div>
                                    </motion.div>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                    <div ref={messagesEndRef} className="h-4" />
                </div>
            </div>

            {/* Input Area */}
            <div className="max-w-3xl mx-auto w-full">
                <MessageInput onSendMessage={handleSendMessage} disabled={isLoading} />
            </div>
        </div>
    );
};

export default ChatPage;

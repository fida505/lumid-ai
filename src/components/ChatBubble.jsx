import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs) {
    return twMerge(clsx(inputs));
}

const ChatBubble = ({ message, isBot, timestamp }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.4, ease: "easeOut" }}
            className={cn(
                "flex w-full mb-4",
                isBot ? "justify-start" : "justify-end"
            )}
        >
            <div className={cn(
                "max-w-[85%] px-5 py-3.5 rounded-[1.5rem] shadow-sm leading-relaxed text-[15px]",
                isBot
                    ? "bg-white text-slate-700 border border-slate-100 rounded-bl-none"
                    : "bg-[#00966d] text-white rounded-br-none"
            )}>
                <p className="whitespace-pre-wrap">{message}</p>
                {timestamp && (
                    <div className={cn(
                        "text-[9px] mt-1.5 font-bold uppercase tracking-widest opacity-40",
                        !isBot && "text-white"
                    )}>
                        {new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </div>
                )}
            </div>
        </motion.div>
    );
};

export default ChatBubble;

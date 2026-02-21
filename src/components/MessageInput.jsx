import React, { useState } from 'react';
import { Send, Smile, Paperclip } from 'lucide-react';

const MessageInput = ({ onSendMessage, disabled }) => {
    const [input, setInput] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (input.trim() && !disabled) {
            onSendMessage(input.trim());
            setInput('');
        }
    };

    return (
        <div className="p-6 bg-white border-t border-slate-50">
            <form
                onSubmit={handleSubmit}
                className="max-w-4xl mx-auto flex items-center gap-2 bg-white border border-slate-100 rounded-full pl-6 pr-2 py-2 shadow-sm focus-within:ring-4 focus-within:ring-lumid-teal/5 focus-within:border-lumid-teal/30 transition-all"
            >
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your message here..."
                    disabled={disabled}
                    className="flex-1 bg-transparent py-2 outline-none text-slate-700 placeholder:text-slate-400 font-medium"
                />
                <button
                    type="button"
                    className="p-2 text-slate-300 hover:text-slate-500 transition-colors"
                >
                    <Smile size={22} />
                </button>
                <button
                    type="submit"
                    disabled={!input.trim() || disabled}
                    className="bg-lumid-teal text-white p-3 rounded-full hover:bg-lumid-dark disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-lg shadow-lumid-teal/20 active:scale-95"
                >
                    <Send size={20} fill="currentColor" />
                </button>
            </form>
        </div>
    );
};

export default MessageInput;

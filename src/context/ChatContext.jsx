import React, { createContext, useContext, useState, useEffect } from 'react';

const ChatContext = createContext();

export const useChat = () => {
    const context = useContext(ChatContext);
    if (!context) {
        throw new Error('useChat must be used within a ChatProvider');
    }
    return context;
};

export const ChatProvider = ({ children }) => {
    const [chats, setChats] = useState([]);
    const [activeChatId, setActiveChatId] = useState(null);

    // Load chats from localStorage on mount
    useEffect(() => {
        const savedChats = localStorage.getItem('lumid_chats');
        if (savedChats) {
            const parsed = JSON.parse(savedChats);
            setChats(parsed);
            // Don't auto-set activeChatId to allow showWelcome on fresh load
        }
    }, []);

    // Save chats to localStorage whenever they change
    useEffect(() => {
        localStorage.setItem('lumid_chats', JSON.stringify(chats));
    }, [chats]);

    const createNewChat = () => {
        setActiveChatId(null);
    };

    const selectChat = (id) => {
        setActiveChatId(id);
    };

    const deleteChat = (id) => {
        setChats(prev => prev.filter(chat => chat.id !== id));
        if (activeChatId === id) {
            setActiveChatId(null);
        }
    };

    const getActiveChat = () => {
        return chats.find(chat => chat.id === activeChatId) || null;
    };

    const saveMessage = (chatId, message, isBot) => {
        const timestamp = new Date().toISOString();
        const newMessage = {
            id: Date.now(),
            message,
            isBot,
            timestamp
        };

        setChats(prev => {
            const existingChatIndex = prev.findIndex(c => c.id === chatId);

            if (existingChatIndex !== -1) {
                // Update existing chat
                const updatedChats = [...prev];
                updatedChats[existingChatIndex] = {
                    ...updatedChats[existingChatIndex],
                    messages: [...updatedChats[existingChatIndex].messages, newMessage],
                    lastActive: timestamp
                };
                return updatedChats;
            } else {
                // Create new chat entry
                // Generate a title from the first message if it's from user
                const title = !isBot ? (message.length > 30 ? message.substring(0, 27) + "..." : message) : "New Conversation";
                const newChat = {
                    id: chatId,
                    title,
                    date: new Date().toLocaleDateString('en-GB'),
                    lastActive: timestamp,
                    messages: [newMessage]
                };
                return [newChat, ...prev];
            }
        });

        // Ensure the chat we just saved to is the active one
        if (activeChatId !== chatId) {
            setActiveChatId(chatId);
        }
    };

    return (
        <ChatContext.Provider value={{
            chats,
            activeChatId,
            createNewChat,
            selectChat,
            deleteChat,
            getActiveChat,
            saveMessage,
            setActiveChatId
        }}>
            {children}
        </ChatContext.Provider>
    );
};

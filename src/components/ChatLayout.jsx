import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from './Sidebar';
import { ChatProvider } from '../context/ChatContext';

const ChatLayout = () => {
    return (
        <ChatProvider>
            <div className="flex h-screen w-full bg-lumid-bg overflow-hidden">
                <Sidebar />
                <main className="flex-1 flex flex-col relative overflow-hidden">
                    <Outlet />
                </main>
            </div>
        </ChatProvider>
    );
};

export default ChatLayout;

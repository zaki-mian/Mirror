import React, { useEffect, useState, useRef } from 'react';
import { io, Socket } from 'socket.io-client';
import { motion, AnimatePresence } from 'framer-motion';
// import { Button } from '@/components/ui/Button'; 
// import { Input } from '@/components/ui/Input'; // Assuming existence or using standard input
import { formatDistanceToNow } from 'date-fns';

const Button = ({ children, onClick, disabled, className }: any) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className={`px-4 py-2 rounded-lg font-medium transition-colors ${disabled ? 'bg-gray-200 text-white/20 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'
            } ${className}`}
    >
        {children}
    </button>
);

interface Message {
    id: string;
    senderId: string;
    content: string;
    timestamp: string;
    type: 'TEXT' | 'SYSTEM' | 'VOUCH_REQUEST';
}

interface ChatRoomProps {
    roomId: string; // Could be a match ID or a general channel
    userId: string;
    userName: string;
    recipientName?: string;
}

export const ChatRoom: React.FC<ChatRoomProps> = ({ roomId, userId, recipientName }) => {
    const [messages, setMessages] = useState<Message[]>([]);
    const [newMessage, setNewMessage] = useState('');
    const [isConnected, setIsConnected] = useState(false);
    const [typing, setTyping] = useState(false);

    const socketRef = useRef<Socket | null>(null);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        // Initialize Socket
        socketRef.current = io(import.meta.env.VITE_API_URL || 'http://localhost:3000', {
            auth: {
                token: localStorage.getItem('token') // Assuming auth strategy
            },
            query: { roomId }
        });

        socketRef.current.on('connect', () => {
            setIsConnected(true);
            console.log('Connected to chat server');
            socketRef.current?.emit('join_room', { roomId });
        });

        socketRef.current.on('disconnect', () => {
            setIsConnected(false);
        });

        socketRef.current.on('receive_message', (message: Message) => {
            setMessages((prev) => [...prev, message]);
        });

        socketRef.current.on('user_typing', ({ userId: typingUserId }) => {
            if (typingUserId !== userId) {
                setTyping(true);
                setTimeout(() => setTyping(false), 3000);
            }
        });

        return () => {
            socketRef.current?.disconnect();
        };
    }, [roomId]);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const handleSendMessage = (e?: React.FormEvent) => {
        e?.preventDefault();
        if (!newMessage.trim() || !socketRef.current) return;

        const messagePayload = {
            roomId,
            content: newMessage,
            senderId: userId,
            timestamp: new Date().toISOString(),
            type: 'TEXT'
        };

        // Optimistic update
        // setMessages((prev) => [...prev, { ...messagePayload, id: Date.now().toString() } as Message]);

        socketRef.current.emit('send_message', messagePayload);
        setNewMessage('');
    };

    const handleTyping = () => {
        socketRef.current?.emit('typing', { roomId });
    }

    return (
        <div className="flex flex-col h-[600px] w-full max-w-2xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden border border-gray-100">
            {/* Header */}
            <div className="bg-white border-b border-gray-100 p-4 flex items-center justify-between">
                <div>
                    <h3 className="font-semibold text-gray-800">
                        {recipientName ? `Chat with ${recipientName}` : 'Chat Room'}
                    </h3>
                    <div className="flex items-center gap-2 text-xs">
                        <span className={`w-2 h-2 rounded-full ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></span>
                        <span className="text-white/20">{isConnected ? 'Online' : 'Connecting...'}</span>
                    </div>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-gray-50/50">
                <AnimatePresence initial={false}>
                    {messages.map((msg) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className={`flex ${msg.senderId === userId ? 'justify-end' : 'justify-start'}`}
                        >
                            <div
                                className={`
                            max-w-[70%] p-3 rounded-2xl text-sm relative
                            ${msg.senderId === userId
                                        ? 'bg-blue-600 text-white rounded-tr-sm'
                                        : 'bg-white border border-gray-200 text-gray-800 rounded-tl-sm shadow-sm'
                                    }
                        `}
                            >
                                <p>{msg.content}</p>
                                <div className={`text-[10px] mt-1 text-right ${msg.senderId === userId ? 'text-blue-200' : 'text-white/30'}`}>
                                    {formatDistanceToNow(new Date(msg.timestamp), { addSuffix: true })}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {typing && (
                    <div className="flex items-center gap-1 text-white/30 text-xs ml-2">
                        <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6 }} className="w-1 h-1 bg-gray-400 rounded-full" />
                        <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.1 }} className="w-1 h-1 bg-gray-400 rounded-full" />
                        <motion.div animate={{ y: [0, -5, 0] }} transition={{ repeat: Infinity, duration: 0.6, delay: 0.2 }} className="w-1 h-1 bg-gray-400 rounded-full" />
                        <span className="ml-1">{recipientName} is typing...</span>
                    </div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-white border-t border-gray-100">
                <form onSubmit={handleSendMessage} className="flex gap-2">
                    <input
                        type="text"
                        value={newMessage}
                        onChange={(e) => {
                            setNewMessage(e.target.value);
                            handleTyping();
                        }}
                        placeholder="Type a message..."
                        className="flex-1 px-4 py-2 border border-gray-200 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-100 transition-all"
                    />
                    <Button
                        type="submit"
                        disabled={!newMessage.trim() || !isConnected}
                        className="w-24"
                    >
                        Send
                    </Button>
                </form>
            </div>
        </div>
    );
};

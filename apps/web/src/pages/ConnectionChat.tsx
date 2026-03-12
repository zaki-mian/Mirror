import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Smile, Shield, Sparkles, MoreHorizontal, Heart, MessageCircle, ChevronDown } from 'lucide-react';

interface Message {
    id: string;
    sender: 'me' | 'them';
    text: string;
    timestamp: Date;
    type: 'text' | 'prompt' | 'system';
    reaction?: string;
}

interface Connection {
    id: string;
    name: string;
    avatar: string;
    status: 'online' | 'offline' | 'reflecting';
    tier: string;
    compatibility: number;
    lastSeen?: Date;
    unread: number;
}

const CONNECTIONS: Connection[] = [
    { id: '1', name: 'Luna R.', avatar: '🌙', status: 'online', tier: 'GOLD', compatibility: 94, unread: 2 },
    { id: '2', name: 'Atlas K.', avatar: '🗺️', status: 'reflecting', tier: 'SILVER', compatibility: 87, unread: 0 },
    { id: '3', name: 'Nova S.', avatar: '✨', status: 'online', tier: 'DIAMOND', compatibility: 91, unread: 1 },
    { id: '4', name: 'Phoenix M.', avatar: '🔥', status: 'offline', tier: 'GOLD', compatibility: 82, lastSeen: new Date(Date.now() - 3600000), unread: 0 },
    { id: '5', name: 'Iris W.', avatar: '🌈', status: 'offline', tier: 'SILVER', compatibility: 78, lastSeen: new Date(Date.now() - 86400000), unread: 0 },
];

const MOCK_MESSAGES: Message[] = [
    { id: '1', sender: 'them', text: "I've been thinking about what you said in the community reflection yesterday.", timestamp: new Date(Date.now() - 3600000), type: 'text' },
    { id: '2', sender: 'me', text: 'Which part? I wrote a lot more than I expected to.', timestamp: new Date(Date.now() - 3500000), type: 'text' },
    { id: '3', sender: 'them', text: "The part about how vulnerability isn't weakness, it's the only real strength. That hit different.", timestamp: new Date(Date.now() - 3400000), type: 'text' },
    { id: 'sys1', sender: 'them', text: "\uD83D\uDD2E Mirror Prompt: What's one thing you've never told anyone that shaped who you are?", timestamp: new Date(Date.now() - 3000000), type: 'prompt' },
    { id: '4', sender: 'me', text: "That prompt is intense. I think... when I was 15, I realized I was performing a version of myself for my parents. The moment I saw it, I couldn't unsee it.", timestamp: new Date(Date.now() - 2500000), type: 'text' },
    { id: '5', sender: 'them', text: "I felt that. I think we all carry a version of ourselves that was built for survival. The work is in gently letting that version know it's safe to rest.", timestamp: new Date(Date.now() - 2000000), type: 'text', reaction: '\uD83D\uDC8E' },
    { id: '6', sender: 'me', text: "That's beautifully put. 'Safe to rest' - I need to sit with that.", timestamp: new Date(Date.now() - 1500000), type: 'text' },
];

const DEPTH_PROMPTS = [
    '\uD83D\uDD2E What emotion are you afraid to fully feel?',
    '\uD83C\uDF0A If your life had a soundtrack, what song is playing right now?',
    "\uD83D\uDD25 What would you do if you knew you couldn't fail?",
    "\uD83C\uDF19 What's the most honest thing you could say right now?",
    '\uD83D\uDC8E What part of yourself are you ready to reclaim?',
];

const statusColors: Record<string, string> = {
    online: 'bg-emerald-400',
    offline: 'bg-slate-600',
    reflecting: 'bg-amber-400',
};

const tierColors: Record<string, string> = {
    DIAMOND: 'text-cyan-300',
    GOLD: 'text-amber-300',
    SILVER: 'text-white/40',
    BRONZE: 'text-orange-400',
};

export default function ConnectionChat() {
    const navigate = useNavigate();
    const [selectedConnection, setSelectedConnection] = useState<Connection>(CONNECTIONS[0]);
    const [messages, setMessages] = useState<Message[]>(MOCK_MESSAGES);
    const [inputText, setInputText] = useState('');
    const [showSidebar, setShowSidebar] = useState(true);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }, [messages]);

    const sendMessage = () => {
        if (!inputText.trim()) return;
        const newMsg: Message = {
            id: Date.now().toString(),
            sender: 'me',
            text: inputText.trim(),
            timestamp: new Date(),
            type: 'text',
        };
        setMessages(prev => [...prev, newMsg]);
        setInputText('');
    };

    const sendPrompt = () => {
        const prompt = DEPTH_PROMPTS[Math.floor(Math.random() * DEPTH_PROMPTS.length)];
        const promptMsg: Message = {
            id: `prompt-${Date.now()}`,
            sender: 'me',
            text: prompt,
            timestamp: new Date(),
            type: 'prompt',
        };
        setMessages(prev => [...prev, promptMsg]);
    };

    const formatTime = (date: Date) => date.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });

    return (
        <div className="h-screen bg-[#020108] text-white flex overflow-hidden font-sans">
            {/* Sidebar */}
            <AnimatePresence>
                {showSidebar && (
                    <motion.div
                        initial={{ x: -300, opacity: 0 }}
                        animate={{ x: 0, opacity: 1 }}
                        exit={{ x: -300, opacity: 0 }}
                        className="w-80 border-r border-white/[0.04] bg-[#050a14] flex flex-col shrink-0"
                    >
                        {/* Sidebar header */}
                        <div className="p-5 border-b border-white/[0.04]">
                            <div className="flex items-center gap-3 mb-4">
                                <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                                    className="p-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.05] transition-colors">
                                    <ArrowLeft className="w-4 h-4 text-white/30" />
                                </motion.button>
                                <div>
                                    <h2 className="text-sm font-medium text-white">Connections</h2>
                                    <p className="text-[10px] text-white/15">{CONNECTIONS.filter(c => c.status === 'online').length} online</p>
                                </div>
                            </div>
                        </div>

                        {/* Connection list */}
                        <div className="flex-1 overflow-y-auto">
                            {CONNECTIONS.map(conn => (
                                <motion.button
                                    key={conn.id}
                                    whileHover={{ x: 2 }}
                                    onClick={() => setSelectedConnection(conn)}
                                    className={`w-full flex items-center gap-3 px-5 py-3.5 text-left transition-all ${selectedConnection.id === conn.id ? 'bg-white/[0.03] border-r-2 border-indigo-400' : 'hover:bg-white/[0.02]'}`}
                                >
                                    <div className="relative">
                                        <div className="w-10 h-10 rounded-xl bg-white/[0.03] flex items-center justify-center text-lg">
                                            {conn.avatar}
                                        </div>
                                        <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[#050a14] ${statusColors[conn.status]}`} />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-1.5">
                                            <span className="text-sm text-white font-medium truncate">{conn.name}</span>
                                            <span className={`text-[8px] ${tierColors[conn.tier]} font-bold`}>{conn.tier}</span>
                                        </div>
                                        <p className="text-[10px] text-white/15 truncate">
                                            {conn.status === 'reflecting' ? 'In a reflection...' : conn.status === 'online' ? 'Active now' : conn.lastSeen ? `Last seen ${formatTime(conn.lastSeen)}` : 'Offline'}
                                        </p>
                                    </div>
                                    <div className="flex flex-col items-end gap-1">
                                        <span className="text-[9px] text-indigo-400/60">{conn.compatibility}%</span>
                                        {conn.unread > 0 && (
                                            <span className="w-4 h-4 rounded-full bg-indigo-500 text-white text-[9px] flex items-center justify-center font-bold">
                                                {conn.unread}
                                            </span>
                                        )}
                                    </div>
                                </motion.button>
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Chat area */}
            <div className="flex-1 flex flex-col min-w-0">
                {/* Chat header */}
                <div className="px-6 py-4 border-b border-white/[0.04] flex items-center gap-4 bg-[#020108]/80 backdrop-blur-xl">
                    <button
                        onClick={() => setShowSidebar(!showSidebar)}
                        className="p-2 rounded-lg hover:bg-white/[0.03] transition-colors lg:hidden"
                    >
                        <MessageCircle className="w-4 h-4 text-white/30" />
                    </button>
                    <div className="relative">
                        <div className="w-9 h-9 rounded-xl bg-white/[0.03] flex items-center justify-center text-lg">
                            {selectedConnection.avatar}
                        </div>
                        <div className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-[#030712] ${statusColors[selectedConnection.status]}`} />
                    </div>
                    <div className="flex-1">
                        <h3 className="text-sm font-medium text-white">{selectedConnection.name}</h3>
                        <div className="flex items-center gap-2">
                            <span className={`text-[9px] ${tierColors[selectedConnection.tier]} font-bold`}>{selectedConnection.tier}</span>
                            <span className="text-[9px] text-white/15">•</span>
                            <span className="text-[9px] text-indigo-400/70">{selectedConnection.compatibility}% compatible</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2">
                        <button className="p-2 rounded-lg hover:bg-white/[0.03] transition-colors" title="Trust Score">
                            <Shield className="w-4 h-4 text-white/20" />
                        </button>
                        <button className="p-2 rounded-lg hover:bg-white/[0.03] transition-colors">
                            <MoreHorizontal className="w-4 h-4 text-white/20" />
                        </button>
                    </div>
                </div>

                {/* Messages */}
                <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
                    {/* Date separator */}
                    <div className="flex items-center gap-3 mb-6">
                        <div className="flex-1 h-px bg-white/[0.03]" />
                        <span className="text-[9px] text-white/15 uppercase tracking-wider">Today</span>
                        <div className="flex-1 h-px bg-white/[0.03]" />
                    </div>

                    {messages.map((msg, i) => (
                        <motion.div
                            key={msg.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.02 }}
                            className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
                        >
                            {msg.type === 'prompt' ? (
                                <div className="max-w-sm p-4 rounded-2xl bg-gradient-to-br from-indigo-500/10 to-purple-500/10 border border-indigo-500/15 text-center">
                                    <p className="text-sm text-indigo-200 leading-relaxed">{msg.text}</p>
                                    <p className="text-[9px] text-indigo-400/50 mt-2 uppercase tracking-wider">Depth Prompt</p>
                                </div>
                            ) : (
                                <div className={`max-w-sm group relative ${msg.sender === 'me' ? '' : ''}`}>
                                    <div className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${msg.sender === 'me'
                                        ? 'bg-indigo-500/15 text-white rounded-br-md'
                                        : 'bg-white/[0.03] text-white/40 rounded-bl-md'
                                        }`}>
                                        {msg.text}
                                    </div>
                                    <div className={`flex items-center gap-1.5 mt-1 ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}>
                                        <span className="text-[9px] text-white/10">{formatTime(msg.timestamp)}</span>
                                        {msg.reaction && <span className="text-xs">{msg.reaction}</span>}
                                    </div>
                                    {/* Hover actions */}
                                    <div className={`absolute top-0 ${msg.sender === 'me' ? '-left-8' : '-right-8'} opacity-0 group-hover:opacity-100 transition-opacity`}>
                                        <button className="p-1 rounded hover:bg-white/[0.04]">
                                            <Heart className="w-3 h-3 text-white/15" />
                                        </button>
                                    </div>
                                </div>
                            )}
                        </motion.div>
                    ))}
                    <div ref={messagesEndRef} />
                </div>

                {/* Input area */}
                <div className="px-6 py-4 border-t border-white/[0.04] bg-[#020108]/80 backdrop-blur-xl">
                    <div className="flex items-end gap-3">
                        <div className="flex gap-1.5">
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                onClick={sendPrompt}
                                className="p-2.5 rounded-xl bg-indigo-500/10 border border-indigo-500/15 hover:bg-indigo-500/15 transition-colors"
                                title="Send a depth prompt"
                            >
                                <Sparkles className="w-4 h-4 text-indigo-400" />
                            </motion.button>
                            <button className="p-2.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.04] transition-colors">
                                <Smile className="w-4 h-4 text-white/20" />
                            </button>
                        </div>
                        <div className="flex-1 relative">
                            <textarea
                                value={inputText}
                                onChange={e => setInputText(e.target.value)}
                                onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                                placeholder="Speak your truth..."
                                rows={1}
                                className="w-full bg-white/[0.03] border border-white/[0.04] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/10 resize-none focus:outline-none focus:border-indigo-500/20 transition-colors"
                            />
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={sendMessage}
                            disabled={!inputText.trim()}
                            className="p-3 rounded-xl bg-indigo-500/20 border border-indigo-500/25 text-indigo-300 disabled:opacity-30 disabled:cursor-not-allowed hover:bg-indigo-500/30 transition-all duration-500"
                        >
                            <Send className="w-4 h-4" />
                        </motion.button>
                    </div>

                    {/* Scroll to bottom indicator */}
                    <div className="flex items-center justify-center mt-2">
                        <button className="text-[9px] text-white/10 flex items-center gap-1 hover:text-white/20 transition-colors">
                            <ChevronDown className="w-3 h-3" /> Encrypted end-to-end
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}

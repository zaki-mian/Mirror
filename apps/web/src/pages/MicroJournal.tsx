import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Clock, Flame, ChevronRight, Sparkles, Tag } from 'lucide-react';

interface MicroEntry {
    id: string;
    text: string;
    timestamp: Date;
    tags: string[];
    mood: string;
    wordCount: number;
}

const QUICK_PROMPTS = [
    "One word for right now...",
    "What am I grateful for?",
    "What surprised me today?",
    "How did I show up?",
    "What do I need to let go of?",
    "Where did I feel alive?",
    "What am I avoiding?",
    "One small win today...",
];

const MOOD_QUICK = [
    { emoji: '☀️', label: 'Great' },
    { emoji: '🌤️', label: 'Good' },
    { emoji: '☁️', label: 'Okay' },
    { emoji: '🌧️', label: 'Low' },
    { emoji: '⛈️', label: 'Rough' },
];

const MOCK_ENTRIES: MicroEntry[] = [
    { id: '1', text: 'Chose honesty over comfort today. Small moment, big shift.', timestamp: new Date(Date.now() - 3600000 * 2), tags: ['honesty', 'growth'], mood: '☀️', wordCount: 9 },
    { id: '2', text: 'Noticed my jaw was clenched during the meeting. Released it. Progress.', timestamp: new Date(Date.now() - 86400000), tags: ['awareness', 'body'], mood: '🌤️', wordCount: 11 },
    { id: '3', text: 'The quiet after everyone left felt like a gift.', timestamp: new Date(Date.now() - 86400000 * 2), tags: ['solitude', 'peace'], mood: '☀️', wordCount: 10 },
    { id: '4', text: 'Still thinking about that conversation. Not ready to process it yet, and that is okay.', timestamp: new Date(Date.now() - 86400000 * 3), tags: ['processing', 'patience'], mood: '☁️', wordCount: 16 },
    { id: '5', text: 'Caught myself people-pleasing and stopped mid-sentence. The silence was uncomfortable but real.', timestamp: new Date(Date.now() - 86400000 * 4), tags: ['boundaries', 'honesty'], mood: '🌤️', wordCount: 14 },
    { id: '6', text: 'Rain on the window. Tea in hand. This is enough.', timestamp: new Date(Date.now() - 86400000 * 5), tags: ['gratitude', 'presence'], mood: '☀️', wordCount: 10 },
    { id: '7', text: 'Felt the collective weight of the week. Need to give myself permission to rest.', timestamp: new Date(Date.now() - 86400000 * 6), tags: ['rest', 'compassion'], mood: '🌧️', wordCount: 14 },
];

export default function MicroJournal() {
    const navigate = useNavigate();
    const [entries, setEntries] = useState<MicroEntry[]>(MOCK_ENTRIES);
    const [text, setText] = useState('');
    const [selectedMood, setSelectedMood] = useState('');
    const [activePrompt, setActivePrompt] = useState('');
    const [showSuccess, setShowSuccess] = useState(false);
    const inputRef = useRef<HTMLTextAreaElement>(null);

    const wordCount = text.trim().split(/\s+/).filter(Boolean).length;
    const todayEntries = entries.filter(e => {
        const today = new Date();
        return e.timestamp.toDateString() === today.toDateString();
    });
    const streak = 7; // Mock streak
    const totalWords = entries.reduce((a, e) => a + e.wordCount, 0);

    useEffect(() => {
        if (activePrompt) {
            inputRef.current?.focus();
        }
    }, [activePrompt]);

    const rotatePrompt = () => {
        const current = QUICK_PROMPTS.indexOf(activePrompt);
        const next = (current + 1) % QUICK_PROMPTS.length;
        setActivePrompt(QUICK_PROMPTS[next]);
    };

    const submitEntry = () => {
        if (!text.trim()) return;
        const newEntry: MicroEntry = {
            id: Date.now().toString(),
            text: text.trim(),
            timestamp: new Date(),
            tags: [],
            mood: selectedMood || '🌤️',
            wordCount: wordCount,
        };
        setEntries(prev => [newEntry, ...prev]);
        setText('');
        setSelectedMood('');
        setActivePrompt('');
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 2000);
    };

    const formatTimestamp = (date: Date) => {
        const now = new Date();
        const diff = now.getTime() - date.getTime();
        const hours = Math.floor(diff / 3600000);
        if (hours < 1) return 'Just now';
        if (hours < 24) return `${hours}h ago`;
        const days = Math.floor(hours / 24);
        if (days === 1) return 'Yesterday';
        if (days < 7) return `${days}d ago`;
        return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    return (
        <div className="min-h-screen bg-[#020108] text-white relative overflow-hidden font-sans">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-15%] w-[55%] h-[55%] rounded-full bg-emerald-950/10 blur-[160px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[45%] h-[45%] rounded-full bg-indigo-950/10 blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Micro Journal</h1>
                        <p className="text-xs text-white/20 mt-0.5">30 seconds. One honest thought. Every day.</p>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/15">
                        <Flame className="w-3.5 h-3.5 text-amber-400" />
                        <span className="text-xs text-amber-300 font-bold">{streak}</span>
                    </div>
                </header>

                {/* Quick Entry Area */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-3xl border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-6 mb-6"
                >
                    {/* Prompt */}
                    <div className="flex items-center justify-between mb-4">
                        <button onClick={rotatePrompt} className="flex items-center gap-2 group">
                            <Sparkles className="w-3.5 h-3.5 text-indigo-400 opacity-60" />
                            <span className="text-xs text-indigo-400/70 group-hover:text-indigo-300 transition-colors">
                                {activePrompt || 'Tap for a prompt'}
                            </span>
                        </button>
                        {text && (
                            <span className={`text-[10px] tabular-nums ${wordCount > 50 ? 'text-amber-400' : 'text-white/15'}`}>
                                {wordCount}/50 words
                            </span>
                        )}
                    </div>

                    {/* Text input */}
                    <textarea
                        ref={inputRef}
                        value={text}
                        onChange={e => setText(e.target.value)}
                        placeholder="One honest thought..."
                        rows={3}
                        className="w-full bg-transparent text-white text-sm placeholder:text-white/10 resize-none focus:outline-none font-light leading-relaxed"
                    />

                    {/* Mood Quick Select */}
                    <div className="flex items-center justify-between mt-4 pt-4 border-t border-white/[0.04]">
                        <div className="flex items-center gap-2">
                            {MOOD_QUICK.map(m => (
                                <motion.button
                                    key={m.label}
                                    whileHover={{ scale: 1.15 }}
                                    whileTap={{ scale: 0.9 }}
                                    onClick={() => setSelectedMood(m.emoji)}
                                    className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm transition-all ${selectedMood === m.emoji ? 'bg-white/[0.05] ring-1 ring-white/20 scale-110' : 'hover:bg-white/[0.03]'}`}
                                    title={m.label}
                                >
                                    {m.emoji}
                                </motion.button>
                            ))}
                        </div>
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={submitEntry}
                            disabled={!text.trim()}
                            className="p-2.5 rounded-xl bg-indigo-500/20 border border-indigo-500/25 text-indigo-300 disabled:opacity-20 disabled:cursor-not-allowed hover:bg-indigo-500/30 transition-all duration-500"
                        >
                            <Send className="w-4 h-4" />
                        </motion.button>
                    </div>
                </motion.div>

                {/* Success toast */}
                <AnimatePresence>
                    {showSuccess && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="mb-4 p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/15 text-center"
                        >
                            <p className="text-xs text-emerald-300">Captured. You showed up today. That matters.</p>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        className="p-3 rounded-xl border border-white/[0.04] bg-white/[0.01] text-center">
                        <p className="text-lg font-light text-white">{entries.length}</p>
                        <p className="text-[8px] text-white/15 uppercase tracking-wider">Entries</p>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                        className="p-3 rounded-xl border border-white/[0.04] bg-white/[0.01] text-center">
                        <p className="text-lg font-light text-white">{totalWords}</p>
                        <p className="text-[8px] text-white/15 uppercase tracking-wider">Words</p>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                        className="p-3 rounded-xl border border-amber-500/10 bg-amber-500/[0.02] text-center">
                        <p className="text-lg font-light text-amber-300">{todayEntries.length}</p>
                        <p className="text-[8px] text-amber-400/60 uppercase tracking-wider">Today</p>
                    </motion.div>
                </div>

                {/* Entry Feed */}
                <div className="space-y-2 mb-12">
                    {entries.map((entry, i) => (
                        <motion.div
                            key={entry.id}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.03 }}
                            className="group p-4 rounded-xl hover:bg-white/[0.02] transition-all cursor-pointer"
                        >
                            <div className="flex items-start gap-3">
                                <span className="text-lg shrink-0">{entry.mood}</span>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm text-white/40 leading-relaxed font-light">{entry.text}</p>
                                    <div className="flex items-center gap-3 mt-2">
                                        <div className="flex items-center gap-1 text-[9px] text-white/10">
                                            <Clock className="w-3 h-3" />
                                            {formatTimestamp(entry.timestamp)}
                                        </div>
                                        {entry.tags.length > 0 && (
                                            <div className="flex items-center gap-1">
                                                <Tag className="w-3 h-3 text-white/10" />
                                                {entry.tags.map(tag => (
                                                    <span key={tag} className="text-[8px] text-white/15 bg-white/[0.02] px-1.5 py-0.5 rounded-full">
                                                        {tag}
                                                    </span>
                                                ))}
                                            </div>
                                        )}
                                        <span className="text-[9px] text-white/10 ml-auto">{entry.wordCount} words</span>
                                    </div>
                                </div>
                                <ChevronRight className="w-3.5 h-3.5 text-white/5 opacity-0 group-hover:opacity-100 transition-opacity shrink-0 mt-1" />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}

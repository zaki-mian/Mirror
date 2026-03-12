import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, PenLine, Lock, Clock, Sparkles, Send, ChevronRight } from 'lucide-react';

interface JournalEntry {
    id: string;
    content: string;
    timestamp: string;
    wordCount: number;
    aiReflection?: string;
    mood?: string;
}

const SAMPLE_ENTRIES: JournalEntry[] = [
    {
        id: 'j1',
        content: 'I snapped at my partner today over something trivial. The real issue wasn\'t the dishes — it was that I\'ve been feeling invisible at work for three weeks and I\'m bringing that frustration home. I know this pattern. I don\'t know how to break it yet.',
        timestamp: 'Today, 9:14 PM',
        wordCount: 52,
        aiReflection: 'You\'re showing strong self-awareness by identifying displacement — projecting workplace frustration onto your partner. The phrase "I know this pattern" suggests you\'re in the recognition stage. Next step: naming the feeling at work before it transfers.',
        mood: '😤',
    },
    {
        id: 'j2',
        content: 'Something beautiful happened during breathwork today. About 8 minutes in, I felt this wave of emotion that wasn\'t sadness exactly — more like… grief for the version of me that spent years pretending. I cried. Not performatively. Just released.',
        timestamp: 'Yesterday, 10:32 PM',
        wordCount: 47,
        aiReflection: 'Somatic emotional release during breathwork is a sign of deep integration. The "grief for a past self" is a well-documented stage of authentic identity formation — mourning who you pretended to be to accept who you actually are.',
        mood: '🌊',
    },
    {
        id: 'j3',
        content: 'I realized I\'ve been using productivity as a shield against vulnerability. If I\'m busy enough, I never have to sit with the uncomfortable truth that I don\'t know who I am outside of my achievements. This journal is one of the few places I admit that.',
        timestamp: 'Feb 21, 8:47 PM',
        wordCount: 50,
        aiReflection: 'Productivity-as-armor is one of the most common shadow patterns Mirror detects. Your willingness to name it here — in your own words — places you ahead of 78% of users who share this pattern. The fact you\'re writing about it is already the crack in the shield.',
        mood: '🪞',
    },
];

const PROMPTS = [
    'What am I avoiding right now?',
    'When did I last feel truly seen?',
    'What would I do differently if no one was watching?',
    'What truth have I been whispering that wants to be spoken?',
    'Where am I performing a version of myself?',
    'What would I need to forgive to feel free?',
];

export default function TruthJournal() {
    const navigate = useNavigate();
    const [entries, setEntries] = useState<JournalEntry[]>(SAMPLE_ENTRIES);
    const [newEntry, setNewEntry] = useState('');
    const [writing, setWriting] = useState(false);
    const [currentPrompt] = useState(PROMPTS[Math.floor(Math.random() * PROMPTS.length)]);

    const submitEntry = () => {
        if (!newEntry.trim()) return;
        const entry: JournalEntry = {
            id: `j-${Date.now()}`,
            content: newEntry.trim(),
            timestamp: 'Just now',
            wordCount: newEntry.trim().split(/\s+/).length,
            mood: '✍️',
        };
        setEntries(prev => [entry, ...prev]);
        setNewEntry('');
        setWriting(false);
    };

    const totalWords = entries.reduce((s, e) => s + e.wordCount, 0);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-violet-950/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-15%] right-[-10%] w-[40%] h-[40%] bg-indigo-950/10 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Truth Journal</h1>
                        <p className="text-xs text-white/20 mt-0.5">Write what you can't say anywhere else</p>
                    </div>
                    <Lock className="w-5 h-5 text-violet-400/40" />
                </header>

                {/* Privacy Notice */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-violet-500/10 bg-violet-500/[0.02] p-5 mb-6">
                    <div className="flex items-center gap-2 mb-2">
                        <Lock className="w-3.5 h-3.5 text-violet-400" />
                        <span className="text-xs font-bold text-violet-400 uppercase tracking-[0.2em]">Completely Private</span>
                    </div>
                    <p className="text-xs text-white/30 leading-relaxed">
                        This journal is encrypted and never shared — not with matches, not with anyone. It feeds into your behavioral patterns <span className="text-white">anonymously</span>, helping Mirror understand your growth without exposing your words.
                    </p>
                </motion.div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-3 mb-6">
                    <div className="rounded-xl border border-white/[0.04] bg-white/[0.015] p-3 text-center">
                        <p className="text-lg font-light text-white">{entries.length}</p>
                        <p className="text-[9px] text-white/20 uppercase tracking-wider">Entries</p>
                    </div>
                    <div className="rounded-xl border border-white/[0.04] bg-white/[0.015] p-3 text-center">
                        <p className="text-lg font-light text-white">{totalWords.toLocaleString()}</p>
                        <p className="text-[9px] text-white/20 uppercase tracking-wider">Words</p>
                    </div>
                    <div className="rounded-xl border border-white/[0.04] bg-white/[0.015] p-3 text-center">
                        <p className="text-lg font-light text-white">{Math.round(totalWords / Math.max(entries.length, 1))}</p>
                        <p className="text-[9px] text-white/20 uppercase tracking-wider">Avg Depth</p>
                    </div>
                </div>

                {/* Write New */}
                <AnimatePresence>
                    {!writing ? (
                        <motion.button
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            whileHover={{ scale: 1.01 }}
                            onClick={() => setWriting(true)}
                            className="w-full rounded-2xl border border-dashed border-white/[0.05] bg-white/[0.01] p-6 mb-6 text-left hover:bg-white/[0.02] transition-all group"
                        >
                            <div className="flex items-center gap-3 mb-2">
                                <PenLine className="w-4 h-4 text-violet-400 group-hover:text-violet-300 transition-colors" />
                                <span className="text-sm text-white/30 group-hover:text-white/40 transition-colors">Write something true…</span>
                            </div>
                            <p className="text-[10px] text-white/15 italic">{currentPrompt}</p>
                        </motion.button>
                    ) : (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="rounded-2xl border border-violet-500/15 bg-violet-500/[0.02] p-6 mb-6"
                        >
                            <p className="text-[10px] text-violet-400 italic mb-3">{currentPrompt}</p>
                            <textarea
                                autoFocus
                                value={newEntry}
                                onChange={(e) => setNewEntry(e.target.value)}
                                placeholder="Be honest. No one reads this but you and your AI…"
                                className="w-full bg-transparent border-none resize-none text-sm text-white placeholder:text-white/15 focus:outline-none min-h-[120px] leading-relaxed"
                            />
                            <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.04]">
                                <div className="flex items-center gap-2">
                                    <span className="text-[10px] text-white/15">{newEntry.trim().split(/\s+/).filter(Boolean).length} words</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <button onClick={() => { setWriting(false); setNewEntry(''); }}
                                        className="text-xs text-white/15 hover:text-white/30 transition-colors px-3 py-1.5">
                                        Cancel
                                    </button>
                                    <motion.button
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={submitEntry}
                                        disabled={!newEntry.trim()}
                                        className="flex items-center gap-1.5 px-4 py-1.5 rounded-lg bg-violet-500/20 border border-violet-500/30 text-violet-300 text-xs font-medium disabled:opacity-30 hover:bg-violet-500/25 transition-all duration-500"
                                    >
                                        <Send className="w-3 h-3" /> Save
                                    </motion.button>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Entries */}
                <div className="space-y-4">
                    {entries.map((entry, i) => (
                        <motion.div key={entry.id}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.04 }}
                            className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6"
                        >
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm">{entry.mood}</span>
                                    <div className="flex items-center gap-1 text-white/15">
                                        <Clock className="w-3 h-3" />
                                        <span className="text-[10px]">{entry.timestamp}</span>
                                    </div>
                                </div>
                                <span className="text-[10px] text-white/15 font-mono">{entry.wordCount}w</span>
                            </div>

                            <p className="text-sm text-white/40 leading-relaxed mb-3">{entry.content}</p>

                            {entry.aiReflection && (
                                <div className="p-3 rounded-lg bg-indigo-500/[0.03] border border-indigo-500/10">
                                    <div className="flex items-center gap-1.5 mb-1.5">
                                        <Sparkles className="w-3 h-3 text-indigo-400" />
                                        <span className="text-[9px] text-indigo-400 font-bold uppercase tracking-[0.15em]">Mirror Reflection</span>
                                    </div>
                                    <p className="text-[10px] text-white/20 leading-relaxed">{entry.aiReflection}</p>
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* Bottom CTA */}
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.3 }}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => navigate('/insights')}
                    className="w-full mt-6 py-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium flex items-center justify-center gap-2 hover:bg-indigo-500/15 transition-all duration-500"
                >
                    View Behavioral Insights <ChevronRight className="w-4 h-4" />
                </motion.button>
            </div>
        </div>
    );
}

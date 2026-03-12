import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageSquare, User, Clock, Send, Pen, BookOpen, Heart, Zap } from 'lucide-react';

type DialogueMode = 'future' | 'past' | 'child';

interface Letter {
    id: string;
    from: string;
    subject: string;
    body: string;
    mode: DialogueMode;
}

const SAMPLE_LETTERS: Letter[] = [
    { id: '1', from: 'You at 60', subject: 'What I wish you knew right now', body: 'I\'m writing to you from a life that turned out differently than you expected — and better than you feared. The thing you\'re agonizing over right now? It doesn\'t matter. I promise. What matters is the quiet decision you\'re about to make about whether to keep performing or start being real. I chose real. It cost me some friends. It gained me a life.\n\nStop optimizing. Start feeling. The spreadsheets of life look nothing like the experience of it.\n\nWith love from the future you\'re building,\nYourself', mode: 'future' },
    { id: '2', from: 'You at 8', subject: 'Do you still remember me?', body: 'Hi. It\'s me. The one who used to believe everything was possible.\n\nI didn\'t know about bills or heartbreak or the way people pretend. I just knew that puddles were for jumping in and strangers were friends I hadn\'t met yet.\n\nWhen did you start walking around puddles? When did strangers become threats?\n\nI\'m still in here, you know. Under all the armor you built. I\'m the one who cries at movies when no one\'s watching. I\'m the one who wants to say "I love you" but you won\'t let me.\n\nPlease let me out sometimes.\n\nLove,\nThe you before the world happened', mode: 'child' },
    { id: '3', from: 'You, 5 years ago', subject: 'I never expected this', body: 'If I could see you now, I\'d be surprised.\n\nNot by what you\'ve achieved — I always knew you were capable. I\'d be surprised by what you\'ve endured. The things that broke you that you never posted about. The 3 AM thoughts. The relationships that ended in silence instead of closure.\n\nBut I\'d also be proud. You survived things I was terrified of. You made decisions I couldn\'t have imagined being brave enough to make.\n\nYou\'re harder than I was, and softer too. That\'s not a contradiction — that\'s growth.\n\nFrom someone who didn\'t know what was coming,\nYou, before', mode: 'past' },
];

const MODE_CONFIG: Record<DialogueMode, { label: string; color: string; bg: string; borderColor: string; icon: string; prompt: string }> = {
    future: { label: 'Future Self', color: 'text-indigo-400', bg: 'bg-indigo-500/10', borderColor: 'border-indigo-500/20', icon: '🔮', prompt: 'Write from who you want to become — the you who made the brave choices. What would they tell you right now?' },
    past: { label: 'Past Self', color: 'text-amber-400', bg: 'bg-amber-500/10', borderColor: 'border-amber-500/20', icon: '⏪', prompt: 'Write to who you were before. What do they need to hear? What would you thank them for?' },
    child: { label: 'Inner Child', color: 'text-emerald-400', bg: 'bg-emerald-500/10', borderColor: 'border-emerald-500/20', icon: '👶', prompt: 'Write to the child you were — or let them write to you. What did they need? What promise did you break to them?' },
};

export default function InnerDialogue() {
    const navigate = useNavigate();
    const [activeMode, setActiveMode] = useState<DialogueMode>('future');
    const [tab, setTab] = useState<'read' | 'write'>('read');
    const [letterText, setLetterText] = useState('');
    const [saved, setSaved] = useState(false);
    const [sentCount, setSentCount] = useState(0);
    const [favoriteIds, setFavoriteIds] = useState<Set<string>>(new Set());

    const filteredLetters = SAMPLE_LETTERS.filter(l => l.mode === activeMode);
    const mc = MODE_CONFIG[activeMode];

    const handleSave = () => {
        if (letterText.trim()) {
            setSaved(true);
            setSentCount(c => c + 1);
            setLetterText('');
            setTimeout(() => setSaved(false), 2000);
        }
    };

    const toggleFavorite = (id: string) => {
        setFavoriteIds(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
    };

    const wordCount = letterText.trim().split(/\s+/).filter(Boolean).length;

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-indigo-950/8 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Inner Dialogue</h1>
                        <p className="text-xs text-white/20 mt-0.5">Letters across time — to and from every version of you</p>
                    </div>
                    <MessageSquare className="w-6 h-6 text-indigo-400/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: BookOpen, label: 'Letters', value: String(SAMPLE_LETTERS.length), accent: 'text-indigo-400' },
                        { icon: Send, label: 'Sent', value: String(sentCount), accent: 'text-cyan-400' },
                        { icon: Heart, label: 'Favorites', value: String(favoriteIds.size), accent: 'text-rose-400' },
                        { icon: MessageSquare, label: 'Modes', value: '3', accent: 'text-amber-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Mode Selector */}
                <div className="flex gap-2 mb-5">
                    {(Object.entries(MODE_CONFIG) as [DialogueMode, typeof MODE_CONFIG['future']][]).map(([key, config]) => (
                        <button key={key} onClick={() => setActiveMode(key)}
                            className={`flex-1 p-3 rounded-xl text-center transition-all ${activeMode === key ? `${config.bg} border ${config.borderColor}` : 'bg-white/[0.02] border border-white/[0.04]'}`}>
                            <span className="text-lg block mb-1">{config.icon}</span>
                            <span className={`text-[10px] font-bold uppercase tracking-[0.15em] ${activeMode === key ? config.color : 'text-white/20'}`}>{config.label}</span>
                        </button>
                    ))}
                </div>

                {/* Read / Write tabs */}
                <div className="flex gap-2 mb-5">
                    <button onClick={() => setTab('read')}
                        className={`flex-1 py-2.5 rounded-lg text-xs font-medium transition-all ${tab === 'read' ? 'bg-white/[0.05] text-white border border-white/[0.1]' : 'bg-white/[0.02] text-white/20 border border-white/[0.04]'}`}>
                        <User className="w-3 h-3 inline mr-1.5" /> Read Letters
                    </button>
                    <button onClick={() => setTab('write')}
                        className={`flex-1 py-2.5 rounded-lg text-xs font-medium transition-all ${tab === 'write' ? 'bg-white/[0.05] text-white border border-white/[0.1]' : 'bg-white/[0.02] text-white/20 border border-white/[0.04]'}`}>
                        <Pen className="w-3 h-3 inline mr-1.5" /> Write a Letter
                    </button>
                </div>

                <AnimatePresence mode="wait">
                    {tab === 'read' ? (
                        <motion.div key="read" initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 10 }}
                            className="space-y-4">
                            {filteredLetters.map((letter, i) => (
                                <motion.div key={letter.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.08 }}
                                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6">
                                    <div className="flex items-center justify-between mb-1">
                                        <div className="flex items-center gap-2">
                                            <Clock className="w-3 h-3 text-white/15" />
                                            <span className="text-xs text-white/20">From: <span className={mc.color}>{letter.from}</span></span>
                                        </div>
                                        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                                            onClick={() => toggleFavorite(letter.id)}
                                            className="p-1.5 rounded-lg hover:bg-white/[0.03] transition-colors">
                                            <Heart className={`w-3.5 h-3.5 ${favoriteIds.has(letter.id) ? 'text-rose-400 fill-rose-400' : 'text-white/15'}`} />
                                        </motion.button>
                                    </div>
                                    <p className="text-sm font-medium text-white mb-3 italic">"{letter.subject}"</p>
                                    <p className="text-sm text-white/30 leading-relaxed whitespace-pre-line">{letter.body}</p>
                                </motion.div>
                            ))}
                        </motion.div>
                    ) : (
                        <motion.div key="write" initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -10 }}>
                            <div className={`rounded-xl ${mc.bg} border ${mc.borderColor} p-4 mb-4`}>
                                <p className="text-xs text-white/30 leading-relaxed">{mc.prompt}</p>
                            </div>
                            <textarea value={letterText} onChange={(e) => { setLetterText(e.target.value); setSaved(false); }}
                                placeholder={`Dear ${activeMode === 'future' ? 'future me' : activeMode === 'past' ? 'younger me' : 'little me'}...`}
                                className="w-full bg-white/[0.02] border border-white/[0.04] rounded-2xl p-6 text-white text-sm min-h-[240px] leading-relaxed resize-none focus:outline-none focus:ring-1 focus:ring-indigo-500/20 placeholder:text-white/10 transition-all duration-500" />
                            <div className="flex items-center justify-between mt-3">
                                <span className="text-[10px] text-white/15">{wordCount} words</span>
                                <button onClick={handleSave} disabled={!letterText.trim()}
                                    className={`px-5 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-all disabled:opacity-30 ${saved ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-white/[0.04] text-white border border-white/[0.05]'}`}>
                                    <Send className="w-3.5 h-3.5" /> {saved ? 'Sent ✓' : 'Send Across Time'}
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <Zap className="w-3.5 h-3.5 text-indigo-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Dialogue Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        The version of you that writes to your <span className="text-indigo-300 font-medium">future self</span> reveals your hopes.
                        The version writing to your <span className="text-amber-300 font-medium">past self</span> reveals your lessons.
                        The version writing to your <span className="text-emerald-300 font-medium">inner child</span> reveals your wounds.
                        All three are happening at once.
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

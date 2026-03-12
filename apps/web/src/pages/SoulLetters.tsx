import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Send, Feather, Heart, Clock, ChevronRight, Inbox, PenLine } from 'lucide-react';

interface Letter {
    id: string;
    from: string;
    resonance: number;
    preview: string;
    fullText: string;
    receivedAt: string;
    isRead: boolean;
}

const RECEIVED_LETTERS: Letter[] = [
    { id: '1', from: 'Soul #4721', resonance: 94, preview: 'I think I finally understand what it means to...', fullText: 'I think I finally understand what it means to be honest with yourself. For years, I wore a mask — not for others, but for myself. I convinced myself I was fine. The Mirror showed me I wasn\'t fine, but that not-being-fine is okay. It\'s actually the bravest thing. I don\'t know who you are, but your reflection on Day 7 about vulnerability resonated with me so deeply that I had to write. We are strangers, but somehow, you put into words what I couldn\'t.\n\nThank you for being real.', receivedAt: '2h ago', isRead: false },
    { id: '2', from: 'Soul #8293', resonance: 87, preview: 'There\'s something I\'ve never told anyone...', fullText: 'There\'s something I\'ve never told anyone, and maybe that\'s why I\'m writing it to a stranger. I spent most of my life trying to be what others expected of me. A good student. A reliable friend. A responsible adult. But I was never asked what I wanted. Day 4\'s question about sacrifice broke something open in me. I realized I sacrificed my curiosity for safety. And the worst part? I didn\'t even know I was doing it.\n\nI hope your journey is teaching you things too.', receivedAt: '1d ago', isRead: true },
    { id: '3', from: 'Soul #1156', resonance: 91, preview: 'Do you ever feel like you\'re performing your life...', fullText: 'Do you ever feel like you\'re performing your life rather than living it? Like every interaction is a scene and you\'re both the actor and the audience? I do. Every day. But here — in these letters — I don\'t have to perform. You don\'t know my name, my face, my job. You only know my truth.\n\nAnd isn\'t that the most terrifying and beautiful thing?', receivedAt: '3d ago', isRead: true },
];

export default function SoulLetters() {
    const navigate = useNavigate();
    const [tab, setTab] = useState<'inbox' | 'compose'>('inbox');
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [draft, setDraft] = useState('');
    const [sent, setSent] = useState(false);

    const unread = RECEIVED_LETTERS.filter(l => !l.isRead).length;

    const handleSend = () => {
        if (!draft.trim()) return;
        setSent(true);
        setTimeout(() => {
            setDraft('');
            setSent(false);
            setTab('inbox');
        }, 3000);
    };

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-pink-950/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-20%] left-[-10%] w-[40%] h-[40%] bg-indigo-950/10 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Soul Letters</h1>
                        <p className="text-xs text-white/20 mt-0.5">Anonymous words between kindred souls</p>
                    </div>
                    <Feather className="w-6 h-6 text-pink-400/40" />
                </header>

                {/* Explainer */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-pink-500/10 bg-pink-500/[0.02] p-5 mb-8">
                    <p className="text-sm text-white/30 leading-relaxed">
                        Soul Letters are <span className="text-white font-medium">anonymous messages</span> exchanged between people with high resonance scores.
                        No names. No photos. Just <span className="text-pink-400">raw, honest words</span> between humans trying to understand themselves.
                        <span className="text-white/20 block mt-2">Letters are delivered once you've reached Day 7, and only to matches above 85% resonance.</span>
                    </p>
                </motion.div>

                {/* Tabs */}
                <div className="flex gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.05] mb-6 w-fit">
                    <button onClick={() => setTab('inbox')}
                        className={`px-5 py-2 rounded-lg text-xs font-medium tracking-wide transition-all flex items-center gap-2 ${tab === 'inbox' ? 'bg-white/[0.05] text-white' : 'text-white/20 hover:text-white/40'}`}>
                        <Inbox className="w-3 h-3" />
                        Inbox {unread > 0 && <span className="w-4 h-4 bg-pink-500 rounded-full text-[9px] flex items-center justify-center">{unread}</span>}
                    </button>
                    <button onClick={() => { setTab('compose'); setSent(false); }}
                        className={`px-5 py-2 rounded-lg text-xs font-medium tracking-wide transition-all flex items-center gap-2 ${tab === 'compose' ? 'bg-white/[0.05] text-white' : 'text-white/20 hover:text-white/40'}`}>
                        <PenLine className="w-3 h-3" />
                        Compose
                    </button>
                </div>

                {/* INBOX */}
                {tab === 'inbox' && (
                    <div className="space-y-3">
                        {RECEIVED_LETTERS.map((letter, i) => (
                            <motion.div key={letter.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className={`rounded-2xl border overflow-hidden transition-all ${letter.isRead ? 'border-white/[0.04] bg-white/[0.01]' : 'border-pink-500/15 bg-pink-500/[0.02]'
                                    }`}>
                                <button onClick={() => setExpandedId(expandedId === letter.id ? null : letter.id)}
                                    className="w-full p-5 flex items-start gap-4 text-left hover:bg-white/[0.02] transition-colors">
                                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500/20 to-purple-500/20 border border-white/[0.04] flex items-center justify-center shrink-0">
                                        <Heart className="w-4 h-4 text-pink-400/60" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-sm font-medium text-white">{letter.from}</span>
                                            <span className="text-[9px] text-pink-400 bg-pink-500/10 px-1.5 py-0.5 rounded font-bold">{letter.resonance}%</span>
                                            {!letter.isRead && <div className="w-1.5 h-1.5 bg-pink-400 rounded-full" />}
                                        </div>
                                        <p className="text-xs text-white/20 truncate">{letter.preview}</p>
                                        <span className="text-[10px] text-white/15 mt-1 flex items-center gap-1"><Clock className="w-2.5 h-2.5" /> {letter.receivedAt}</span>
                                    </div>
                                    <ChevronRight className={`w-4 h-4 text-white/15 transition-transform shrink-0 mt-1 ${expandedId === letter.id ? 'rotate-90' : ''}`} />
                                </button>
                                <AnimatePresence>
                                    {expandedId === letter.id && (
                                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                            <div className="px-5 pb-6 border-t border-white/[0.04] pt-4">
                                                <p className="text-sm text-white/40 leading-relaxed whitespace-pre-line">{letter.fullText}</p>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </div>
                )}

                {/* COMPOSE */}
                {tab === 'compose' && (
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-8">
                        <AnimatePresence mode="wait">
                            {sent ? (
                                <motion.div key="sent" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                                    className="text-center py-12 space-y-4">
                                    <motion.div
                                        animate={{ scale: [1, 1.2, 1] }}
                                        transition={{ duration: 1.5, repeat: 2 }}
                                        className="w-16 h-16 mx-auto rounded-full bg-pink-500/10 border border-pink-500/20 flex items-center justify-center">
                                        <Heart className="w-7 h-7 text-pink-400" />
                                    </motion.div>
                                    <h3 className="text-xl font-light text-white">Letter Sent</h3>
                                    <p className="text-white/20 text-sm">Your words will reach a kindred soul anonymously.</p>
                                </motion.div>
                            ) : (
                                <motion.div key="compose" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                    <p className="text-xs text-white/20 mb-4 leading-relaxed">
                                        Write from the heart. This letter is anonymous — the recipient will only know your resonance score. Be honest. Be vulnerable. Be real.
                                    </p>
                                    <textarea
                                        value={draft}
                                        onChange={(e) => setDraft(e.target.value)}
                                        placeholder="Dear stranger, I want you to know..."
                                        className="w-full bg-white/[0.02] border border-white/[0.04] rounded-2xl p-5 text-white min-h-[200px] text-base leading-relaxed resize-none focus:outline-none focus:ring-1 focus:ring-pink-500/20 focus:border-pink-500/20 placeholder:text-white/15 transition-all duration-500"
                                    />
                                    <div className="flex items-center justify-between mt-4">
                                        <span className="text-[10px] text-white/15">{draft.trim().split(/\s+/).filter(Boolean).length} words</span>
                                        <motion.button
                                            whileHover={{ scale: 1.03 }}
                                            whileTap={{ scale: 0.97 }}
                                            onClick={handleSend}
                                            disabled={!draft.trim()}
                                            className="px-6 py-2.5 rounded-xl bg-pink-500/15 border border-pink-500/20 text-pink-300 text-sm font-medium flex items-center gap-2 hover:bg-pink-500/20 transition-all disabled:opacity-30">
                                            <Send className="w-4 h-4" /> Send Letter
                                        </motion.button>
                                    </div>
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </motion.div>
                )}
            </div>
        </div>
    );
}

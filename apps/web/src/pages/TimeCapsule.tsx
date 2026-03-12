import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Lock, Unlock, Calendar, Send, Clock, ChevronRight, Sparkles, Archive } from 'lucide-react';

interface Capsule {
    id: string;
    title: string;
    message: string;
    createdAt: Date;
    opensAt: Date;
    isOpen: boolean;
    emoji: string;
    gradient: string;
}

const MOCK_CAPSULES: Capsule[] = [
    {
        id: '1', title: 'Letter to Day-90 Me',
        message: "If you're reading this, you made it. I hope you stuck with the daily reflections even when it felt pointless. I hope you let someone in. I hope the version of you reading this is kinder to themselves than the version writing it.",
        createdAt: new Date(Date.now() - 86400000 * 30),
        opensAt: new Date(Date.now() + 86400000 * 24),
        isOpen: false, emoji: '💌', gradient: 'from-indigo-500 to-purple-500'
    },
    {
        id: '2', title: 'What I Learned About Fear',
        message: "Today I realized that my fear of rejection isn't about other people. It's about the part of me that still believes I need to be perfect to be loved. I want to remember this clarity.",
        createdAt: new Date(Date.now() - 86400000 * 45),
        opensAt: new Date(Date.now() - 86400000 * 5),
        isOpen: true, emoji: '🔥', gradient: 'from-amber-500 to-orange-500'
    },
    {
        id: '3', title: 'Gratitude Snapshot',
        message: "Things I never want to forget: the sound of rain on the window while journaling. The feeling after a really honest conversation. The moment I chose myself for the first time.",
        createdAt: new Date(Date.now() - 86400000 * 60),
        opensAt: new Date(Date.now() - 86400000 * 2),
        isOpen: true, emoji: '🙏', gradient: 'from-emerald-500 to-teal-500'
    },
    {
        id: '4', title: 'A Promise',
        message: "I promise to stop apologizing for taking up space. I promise to ask for what I need. I promise to keep showing up even when it is hard.",
        createdAt: new Date(Date.now() - 86400000 * 14),
        opensAt: new Date(Date.now() + 86400000 * 76),
        isOpen: false, emoji: '🌟', gradient: 'from-rose-500 to-pink-500'
    },
];

const SEAL_DURATIONS = [
    { label: '1 Week', days: 7 },
    { label: '30 Days', days: 30 },
    { label: '90 Days', days: 90 },
    { label: '6 Months', days: 180 },
    { label: '1 Year', days: 365 },
];

export default function TimeCapsule() {
    const navigate = useNavigate();
    const [capsules] = useState<Capsule[]>(MOCK_CAPSULES);
    const [showCreate, setShowCreate] = useState(false);
    const [title, setTitle] = useState('');
    const [message, setMessage] = useState('');
    const [sealDays, setSealDays] = useState(30);
    const [selectedCapsule, setSelectedCapsule] = useState<Capsule | null>(null);
    const [filter, setFilter] = useState<'all' | 'sealed' | 'opened'>('all');

    const filtered = capsules.filter(c => {
        if (filter === 'sealed') return !c.isOpen;
        if (filter === 'opened') return c.isOpen;
        return true;
    });

    const sealedCount = capsules.filter(c => !c.isOpen).length;
    const openedCount = capsules.filter(c => c.isOpen).length;

    const daysUntil = (date: Date) => {
        const diff = date.getTime() - Date.now();
        return Math.max(0, Math.ceil(diff / 86400000));
    };

    const formatDate = (date: Date) => date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

    return (
        <div className="min-h-screen bg-[#020108] text-white relative overflow-hidden font-sans">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-15%] w-[55%] h-[55%] rounded-full bg-indigo-950/8 blur-[160px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[45%] h-[45%] rounded-full bg-rose-950/10 blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Time Capsules</h1>
                        <p className="text-xs text-white/20 mt-0.5">Messages to your future self, sealed in time</p>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowCreate(true)}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm hover:bg-indigo-500/15 transition-all duration-500"
                    >
                        <Send className="w-4 h-4" />
                        <span className="hidden sm:inline">New Capsule</span>
                    </motion.button>
                </header>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        className="p-4 rounded-2xl border border-white/[0.04] bg-white/[0.02] text-center">
                        <Archive className="w-4 h-4 text-indigo-400 mx-auto mb-1.5 opacity-60" />
                        <p className="text-2xl font-light text-white">{capsules.length}</p>
                        <p className="text-[9px] text-white/15 uppercase tracking-wider">Total</p>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                        className="p-4 rounded-2xl border border-amber-500/10 bg-amber-500/[0.02] text-center">
                        <Lock className="w-4 h-4 text-amber-400 mx-auto mb-1.5 opacity-60" />
                        <p className="text-2xl font-light text-white">{sealedCount}</p>
                        <p className="text-[9px] text-amber-400/60 uppercase tracking-wider">Sealed</p>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                        className="p-4 rounded-2xl border border-emerald-500/10 bg-emerald-500/[0.02] text-center">
                        <Unlock className="w-4 h-4 text-emerald-400 mx-auto mb-1.5 opacity-60" />
                        <p className="text-2xl font-light text-white">{openedCount}</p>
                        <p className="text-[9px] text-emerald-400/60 uppercase tracking-wider">Opened</p>
                    </motion.div>
                </div>

                {/* Filter */}
                <div className="flex items-center gap-2 mb-6">
                    {(['all', 'sealed', 'opened'] as const).map(f => (
                        <button key={f} onClick={() => setFilter(f)}
                            className={`px-4 py-1.5 rounded-lg text-xs capitalize transition-all ${filter === f ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/20' : 'text-white/20 hover:text-white'}`}>
                            {f}
                        </button>
                    ))}
                </div>

                {/* Capsule List */}
                <div className="space-y-4 mb-12">
                    {filtered.map((capsule, i) => (
                        <motion.div
                            key={capsule.id}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.06 }}
                            whileHover={{ y: -2 }}
                            onClick={() => capsule.isOpen ? setSelectedCapsule(capsule) : null}
                            className={`rounded-2xl border overflow-hidden transition-all ${capsule.isOpen
                                ? 'border-white/[0.05] bg-white/[0.02] cursor-pointer hover:border-white/[0.12]'
                                : 'border-white/[0.04] bg-white/[0.01]'
                                }`}
                        >
                            <div className={`h-1 bg-gradient-to-r ${capsule.gradient} ${capsule.isOpen ? 'opacity-60' : 'opacity-30'}`} />
                            <div className="p-5">
                                <div className="flex items-start gap-3">
                                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 ${capsule.isOpen ? 'bg-white/[0.03]' : 'bg-white/[0.02] border border-white/[0.04]'}`}>
                                        {capsule.isOpen ? capsule.emoji : '🔒'}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <h4 className="text-sm font-medium text-white truncate">{capsule.title}</h4>
                                            {!capsule.isOpen && (
                                                <span className="text-[8px] px-1.5 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/15 font-bold uppercase tracking-wider">
                                                    Sealed
                                                </span>
                                            )}
                                        </div>
                                        {capsule.isOpen ? (
                                            <p className="text-xs text-white/30 leading-relaxed line-clamp-2">{capsule.message}</p>
                                        ) : (
                                            <div className="flex items-center gap-2">
                                                <Clock className="w-3 h-3 text-white/15" />
                                                <span className="text-xs text-white/20">
                                                    Opens in <span className="text-amber-400 font-medium">{daysUntil(capsule.opensAt)} days</span>
                                                </span>
                                            </div>
                                        )}
                                        <div className="flex items-center gap-3 mt-2 text-[9px] text-white/10">
                                            <span>Written {formatDate(capsule.createdAt)}</span>
                                            <span>-</span>
                                            <span>{capsule.isOpen ? `Opened ${formatDate(capsule.opensAt)}` : `Opens ${formatDate(capsule.opensAt)}`}</span>
                                        </div>
                                    </div>
                                    {capsule.isOpen && <ChevronRight className="w-4 h-4 text-white/10 shrink-0" />}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            {/* Read Capsule Modal */}
            <AnimatePresence>
                {selectedCapsule && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
                        onClick={() => setSelectedCapsule(null)}>
                        <motion.div initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }}
                            onClick={e => e.stopPropagation()}
                            className="w-full max-w-md rounded-3xl border border-white/[0.05] bg-[#0a0f1e] p-8 text-center">
                            <span className="text-4xl block mb-4">{selectedCapsule.emoji}</span>
                            <h3 className="text-lg font-light text-white mb-2">{selectedCapsule.title}</h3>
                            <p className="text-[10px] text-white/15 mb-6">Written on {formatDate(selectedCapsule.createdAt)}</p>
                            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.04] mb-6">
                                <p className="text-sm text-white/40 leading-relaxed font-light italic">
                                    "{selectedCapsule.message}"
                                </p>
                            </div>
                            <p className="text-xs text-white/20 mb-6">
                                You wrote this {Math.ceil((Date.now() - selectedCapsule.createdAt.getTime()) / 86400000)} days ago.
                                How far have you come?
                            </p>
                            <button onClick={() => setSelectedCapsule(null)}
                                className="px-6 py-2.5 rounded-xl border border-white/10 text-white text-sm hover:bg-white/[0.03] transition-all duration-500">
                                Close
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Create Capsule Modal */}
            <AnimatePresence>
                {showCreate && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
                        onClick={() => setShowCreate(false)}>
                        <motion.div initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 30 }}
                            onClick={e => e.stopPropagation()}
                            className="w-full max-w-lg rounded-3xl border border-white/[0.05] bg-[#0a0f1e] p-6 max-h-[85vh] overflow-y-auto">
                            <div className="text-center mb-6">
                                <Sparkles className="w-6 h-6 text-indigo-400 mx-auto mb-2 opacity-60" />
                                <h2 className="text-lg font-light text-white">Write to Your Future Self</h2>
                                <p className="text-xs text-white/20 mt-1">This message will be sealed until the date you choose</p>
                            </div>

                            <input
                                value={title}
                                onChange={e => setTitle(e.target.value)}
                                placeholder="Give your capsule a title..."
                                className="w-full bg-white/[0.02] border border-white/[0.04] rounded-xl px-4 py-3 text-sm text-white placeholder:text-white/10 focus:outline-none focus:border-indigo-500/30 transition-colors mb-4"
                            />

                            <textarea
                                value={message}
                                onChange={e => setMessage(e.target.value)}
                                placeholder="Dear future me..."
                                className="w-full h-40 bg-white/[0.02] border border-white/[0.04] rounded-xl p-4 text-sm text-white placeholder:text-white/10 resize-none focus:outline-none focus:border-indigo-500/30 transition-colors mb-4 font-light"
                            />

                            <div className="mb-6">
                                <p className="text-xs text-white/20 mb-3">Seal for:</p>
                                <div className="flex flex-wrap gap-2">
                                    {SEAL_DURATIONS.map(d => (
                                        <button key={d.days} onClick={() => setSealDays(d.days)}
                                            className={`px-3 py-1.5 rounded-lg text-xs transition-all ${sealDays === d.days ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/20' : 'border border-white/[0.04] text-white/20 hover:text-white'}`}>
                                            <Calendar className="w-3 h-3 inline mr-1.5" />{d.label}
                                        </button>
                                    ))}
                                </div>
                                <p className="text-[10px] text-white/15 mt-2">
                                    Opens on {new Date(Date.now() + sealDays * 86400000).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                                </p>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                disabled={!title.trim() || !message.trim()}
                                className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-sm font-medium disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                <Lock className="w-4 h-4" /> Seal Capsule
                            </motion.button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

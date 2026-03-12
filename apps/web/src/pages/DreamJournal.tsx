import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Moon, Pen, Send, Eye, Plus, Tag } from 'lucide-react';

interface Dream {
    id: string;
    date: string;
    title: string;
    content: string;
    symbols: string[];
    mood: string;
    interpretation: string;
    recurring: boolean;
}

const SAMPLE_DREAMS: Dream[] = [
    { id: '1', date: 'Feb 22', title: 'The Infinite Staircase', content: 'I was climbing a staircase that never ended. Each flight looked the same — same beige carpet, same fluorescent lighting. I kept climbing because I believed the top would have something important. But the higher I went, the more tired I became. At some point I realized there was no top. I sat down on a step and cried. Then I woke up.', symbols: ['Staircase', 'Climbing', 'Exhaustion', 'Tears'], mood: 'Anxious', interpretation: 'The infinite staircase represents your relentless pursuit of achievement without a defined endpoint. Sitting down and crying symbolizes the suppressed grief of realizing that "more" will never be "enough." This dream is your unconscious telling you to question: what are you actually climbing toward?', recurring: true },
    { id: '2', date: 'Feb 18', title: 'The Empty House', content: 'I walked into a house that was supposed to be mine, but all the rooms were empty. No furniture, no photos, no signs anyone had ever lived there. The walls were white. In the last room, there was a mirror, and when I looked into it, I had no face.', symbols: ['Empty house', 'Mirror', 'Facelessness', 'White walls'], mood: 'Unsettled', interpretation: 'The house represents your inner self. Empty rooms suggest areas of your personality you haven\'t developed or have abandoned. The faceless reflection is a powerful symbol of identity crisis — feeling like the "real you" doesn\'t exist yet, or has been lost under layers of social performance.', recurring: false },
    { id: '3', date: 'Feb 14', title: 'Falling into Water', content: 'I was standing on a cliff above an ocean. Someone I couldn\'t see pushed me, and I fell. But instead of hitting the water hard, I sank slowly, deeper and deeper. The water was warm. I could breathe. At the very bottom, there was a door. I opened it and — I woke up.', symbols: ['Falling', 'Ocean', 'Breathing underwater', 'Door'], mood: 'Peaceful', interpretation: 'Being pushed represents an external force (or internal readiness) for transformation. Breathing underwater suggests you can survive emotional depths you\'re afraid of. The door at the bottom is your unconscious offering access to deep self-knowledge — but you woke up before opening it. This dream invites you to go deeper in your waking life.', recurring: false },
];

const RECURRING_SYMBOLS = [
    { symbol: '🚪 Doors', meaning: 'Transition, opportunity, fear of the unknown', frequency: 7 },
    { symbol: '💧 Water', meaning: 'Emotions, the unconscious, cleansing', frequency: 11 },
    { symbol: '🏃 Being Chased', meaning: 'Avoidance, unprocessed fear, running from confrontation', frequency: 5 },
    { symbol: '🪞 Mirrors', meaning: 'Self-perception, identity questioning, truth', frequency: 4 },
    { symbol: '✈️ Flying', meaning: 'Freedom, transcendence, desire for control', frequency: 3 },
];

export default function DreamJournal() {
    const navigate = useNavigate();
    const [tab, setTab] = useState<'dreams' | 'symbols' | 'write'>('dreams');
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [newDream, setNewDream] = useState({ title: '', content: '', mood: '' });
    const [saved, setSaved] = useState(false);

    const handleSave = () => { if (newDream.content.trim()) { setSaved(true); setTimeout(() => { setSaved(false); setNewDream({ title: '', content: '', mood: '' }); }, 2000); } };

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-violet-950/15 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Dream Journal</h1>
                        <p className="text-xs text-white/20 mt-0.5">Messages from the unconscious mind</p>
                    </div>
                    <Moon className="w-6 h-6 text-violet-400/40" />
                </header>

                {/* Tabs */}
                <div className="flex gap-2 mb-6">
                    {([['dreams', 'Dreams', Eye], ['symbols', 'Symbols', Tag], ['write', 'Record', Plus]] as const).map(([key, label, Icon]) => (
                        <button key={key} onClick={() => setTab(key)}
                            className={`flex-1 py-2.5 rounded-xl text-xs font-medium flex items-center justify-center gap-1.5 transition-all ${tab === key ? 'bg-violet-500/10 text-violet-300 border border-violet-500/20' : 'bg-white/[0.02] text-white/20 border border-white/[0.04]'}`}>
                            <Icon className="w-3 h-3" /> {label}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    {tab === 'dreams' && (
                        <motion.div key="dreams" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="space-y-4">
                            {SAMPLE_DREAMS.map((dream, i) => {
                                const expanded = expandedId === dream.id;
                                return (
                                    <motion.div key={dream.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.06 }}
                                        className="rounded-2xl border border-white/[0.04] bg-white/[0.015] overflow-hidden">
                                        <button onClick={() => setExpandedId(expanded ? null : dream.id)}
                                            className="w-full p-5 text-left hover:bg-white/[0.02] transition-colors">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-[10px] text-white/15">{dream.date}</span>
                                                {dream.recurring && <span className="text-[9px] font-bold text-violet-400 bg-violet-500/10 px-1.5 py-0.5 rounded uppercase tracking-[0.1em]">Recurring</span>}
                                                <span className="text-[10px] text-white/15 ml-auto">{dream.mood}</span>
                                            </div>
                                            <h3 className="text-sm font-medium text-white">{dream.title}</h3>
                                        </button>
                                        {expanded && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                                className="overflow-hidden">
                                                <div className="px-5 pb-5 border-t border-white/[0.04] pt-4 space-y-4">
                                                    <p className="text-sm text-white/40 leading-relaxed">{dream.content}</p>
                                                    <div className="flex flex-wrap gap-1.5">
                                                        {dream.symbols.map(s => (
                                                            <span key={s} className="text-[10px] text-violet-300 bg-violet-500/10 px-2 py-1 rounded-lg">{s}</span>
                                                        ))}
                                                    </div>
                                                    <div className="rounded-xl bg-violet-500/[0.04] border border-violet-500/10 p-4">
                                                        <p className="text-[9px] font-bold text-violet-400 uppercase tracking-[0.2em] mb-2">Unconscious Interpretation</p>
                                                        <p className="text-xs text-white/30 leading-relaxed">{dream.interpretation}</p>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </motion.div>
                                );
                            })}
                        </motion.div>
                    )}

                    {tab === 'symbols' && (
                        <motion.div key="symbols" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                            <p className="text-xs text-white/20 mb-4">Symbols recurring across your dreams — patterns from your unconscious.</p>
                            <div className="space-y-3">
                                {RECURRING_SYMBOLS.map((sym, i) => (
                                    <motion.div key={sym.symbol} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.05 }}
                                        className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-5 flex items-center gap-4">
                                        <span className="text-lg">{sym.symbol.split(' ')[0]}</span>
                                        <div className="flex-1">
                                            <p className="text-sm font-medium text-white">{sym.symbol.split(' ').slice(1).join(' ')}</p>
                                            <p className="text-xs text-white/20">{sym.meaning}</p>
                                        </div>
                                        <span className="text-xs text-violet-400 font-mono">{sym.frequency}×</span>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {tab === 'write' && (
                        <motion.div key="write" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                            className="space-y-4">
                            <div className="rounded-xl bg-violet-500/[0.04] border border-violet-500/10 p-4 mb-4">
                                <p className="text-xs text-white/30 leading-relaxed">Record your dream immediately upon waking — details fade within minutes. Write first, interpret later. Don't censor; the unconscious speaks in symbols, not logic.</p>
                            </div>
                            <div>
                                <span className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] mb-1 block">Dream Title</span>
                                <input value={newDream.title} onChange={(e) => setNewDream({ ...newDream, title: e.target.value })}
                                    placeholder="Give it a name..."
                                    className="w-full bg-white/[0.02] border border-white/[0.04] rounded-xl p-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-violet-500/20 placeholder:text-white/10 transition-all duration-500" />
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-1.5">
                                    <Pen className="w-3 h-3 text-white/20" />
                                    <span className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em]">Dream Content</span>
                                </div>
                                <textarea value={newDream.content} onChange={(e) => { setNewDream({ ...newDream, content: e.target.value }); setSaved(false); }}
                                    placeholder="Describe everything you remember..."
                                    className="w-full bg-white/[0.02] border border-white/[0.04] rounded-xl p-4 text-white text-sm min-h-[150px] resize-none focus:outline-none focus:ring-1 focus:ring-violet-500/20 placeholder:text-white/10 transition-all duration-500" />
                            </div>
                            <div>
                                <span className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] mb-1 block">Mood Upon Waking</span>
                                <input value={newDream.mood} onChange={(e) => setNewDream({ ...newDream, mood: e.target.value })}
                                    placeholder="e.g. Anxious, Peaceful, Confused..."
                                    className="w-full bg-white/[0.02] border border-white/[0.04] rounded-xl p-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-violet-500/20 placeholder:text-white/10 transition-all duration-500" />
                            </div>
                            <div className="flex justify-end">
                                <button onClick={handleSave} disabled={!newDream.content.trim()}
                                    className={`px-5 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-all disabled:opacity-30 ${saved ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-violet-500/10 text-violet-300 border border-violet-500/20'}`}>
                                    <Send className="w-3.5 h-3.5" /> {saved ? 'Recorded ✓' : 'Record Dream'}
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, ChevronRight, Eye, Shield, Pen, Send, Target, CheckCircle2, Zap } from 'lucide-react';

interface Fear {
    id: string;
    name: string;
    emoji: string;
    intensity: number;
    category: string;
    origin: string;
    howItControls: string;
    whatItCosts: string;
    truthBehindIt: string;
}

const FEARS: Fear[] = [
    { id: 'rejection', name: 'Fear of Rejection', emoji: '🚪', intensity: 82, category: 'Social', origin: 'Early social experiences where acceptance was conditional on performance. You learned that the real you wasn\'t enough.', howItControls: 'You edit yourself in real-time during conversations. You sense what people want to hear and deliver it.', whatItCosts: 'Genuine connection. People respond to your performance, not your person.', truthBehindIt: 'Rejection is information, not verdict. The people who reject the real you would have rejected you eventually anyway.' },
    { id: 'failure', name: 'Fear of Failure', emoji: '📉', intensity: 75, category: 'Achievement', origin: 'A childhood where worth was measured in accomplishments. Good grades = good child.', howItControls: 'You procrastinate on important things. You over-prepare for everything. You avoid uncertain outcomes.', whatItCosts: 'Innovation, creativity, and growth. All require failure as fuel.', truthBehindIt: 'You\'ve already failed at many things and survived every single one. The fear isn\'t of failure — it\'s of the shame that follows.' },
    { id: 'abandonment', name: 'Fear of Abandonment', emoji: '💔', intensity: 71, category: 'Relational', origin: 'An experience of being left when you needed someone. Sometimes a parent was physically present but emotionally absent.', howItControls: 'You over-give in relationships to make yourself indispensable. You create tests of loyalty.', whatItCosts: 'Relaxation in love. You can\'t enjoy a relationship when you\'re scanning for evidence it\'s ending.', truthBehindIt: 'People leave. This is true. But you have survived every leaving so far.' },
    { id: 'seen', name: 'Fear of Being Truly Seen', emoji: '👁️', intensity: 68, category: 'Identity', origin: 'A belief that your inner reality is somehow worse or more broken than everyone else\'s.', howItControls: 'You maintain carefully curated personas for different contexts. You deflect deep questions with humor.', whatItCosts: 'Intimacy. Real intimacy requires being seen — including the parts you\'re hiding.', truthBehindIt: 'The parts of yourself you\'re most afraid to show are usually the parts that make you most human.' },
    { id: 'mediocrity', name: 'Fear of Being Ordinary', emoji: '⭐', intensity: 64, category: 'Identity', origin: 'Messages that special treatment requires being special. Ordinariness was equated with invisibility.', howItControls: 'You pursue excellence from terror, not love. You compare compulsively.', whatItCosts: 'Peace. The pursuit of extraordinary prevents appreciating what\'s already extraordinary: being alive.', truthBehindIt: 'You ARE ordinary. So is everyone. And that\'s not a tragedy — it\'s a liberation.' },
    { id: 'meaningless', name: 'Fear of Meaninglessness', emoji: '🕳️', intensity: 58, category: 'Existential', origin: 'Existential awareness that arrived earlier than emotional readiness.', howItControls: 'You fill every moment with productivity or stimulation. Silence terrifies you.', whatItCosts: 'Presence. You\'re so busy chasing meaning that you miss the meaning in what\'s already happening.', truthBehindIt: 'Meaning is not found — it\'s made. Every choice to love, create, or be honest is an act of meaning-making.' },
];

const CATEGORIES = Array.from(new Set(FEARS.map(f => f.category)));

export default function FearInventory() {
    const navigate = useNavigate();
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [journal, setJournal] = useState('');
    const [saved, setSaved] = useState(false);
    const [confrontedIds, setConfrontedIds] = useState<Set<string>>(new Set());
    const [filter, setFilter] = useState<string>('all');

    const handleSave = () => {
        if (journal.trim() && expandedId) {
            setSaved(true);
            setConfrontedIds(prev => new Set(prev).add(expandedId));
            setTimeout(() => setSaved(false), 2000);
        }
    };

    const avgIntensity = Math.round(FEARS.reduce((s, f) => s + f.intensity, 0) / FEARS.length);
    const highFears = FEARS.filter(f => f.intensity >= 70).length;
    const filtered = filter === 'all' ? FEARS : FEARS.filter(f => f.category === filter);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-red-950/10 rounded-full blur-[160px]" />
            </div>
            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Fear Inventory</h1>
                        <p className="text-xs text-white/20 mt-0.5">Name it. Understand it. Dissolve its power.</p>
                    </div>
                    <AlertTriangle className="w-6 h-6 text-red-400/40" />
                </header>

                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: AlertTriangle, label: 'Fears', value: String(FEARS.length), accent: 'text-red-400' },
                        { icon: Target, label: 'High', value: String(highFears), accent: 'text-rose-400' },
                        { icon: Zap, label: 'Avg Power', value: `${avgIntensity}%`, accent: 'text-amber-400' },
                        { icon: CheckCircle2, label: 'Confronted', value: `${confrontedIds.size}/${FEARS.length}`, accent: 'text-emerald-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Fear Intensity Chart */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-5 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold mb-3">Fear Power Rankings</p>
                    <div className="space-y-1.5">
                        {FEARS.map((f, i) => (
                            <div key={f.id} className="flex items-center gap-2">
                                <span className="text-xs w-6">{f.emoji}</span>
                                <span className="text-[10px] text-white/20 w-24 truncate">{f.name.replace('Fear of ', '')}</span>
                                <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden">
                                    <motion.div initial={{ width: 0 }} animate={{ width: `${f.intensity}%` }}
                                        transition={{ duration: 0.8, delay: 0.1 + i * 0.08 }}
                                        className="h-full rounded-full"
                                        style={{ backgroundColor: f.intensity >= 70 ? 'rgba(244,63,94,0.4)' : 'rgba(251,191,36,0.4)' }} />
                                </div>
                                <span className="text-[9px] text-white/20 w-7 text-right">{f.intensity}%</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Intro */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-red-500/10 bg-red-500/[0.02] p-5 mb-5">
                    <p className="text-sm text-white/30 leading-relaxed">
                        <span className="text-red-300 font-medium">Courage isn't the absence of fear — it's action despite fear.</span> The first step to freedom is cataloging what controls you.
                    </p>
                </motion.div>

                {/* Category Filter */}
                <div className="flex gap-2 mb-5 overflow-x-auto">
                    {[{ key: 'all', label: 'All' }, ...CATEGORIES.map(c => ({ key: c, label: c }))].map(f => (
                        <button key={f.key} onClick={() => setFilter(f.key)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.15em] whitespace-nowrap transition-all ${filter === f.key ? 'bg-white/[0.05] text-white' : 'bg-white/[0.02] text-white/20'}`}>
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* Fear Cards */}
                <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((fear, i) => {
                            const expanded = expandedId === fear.id;
                            const confronted = confrontedIds.has(fear.id);
                            return (
                                <motion.div key={fear.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: 0.05 + i * 0.04 }}
                                    className={`rounded-2xl border overflow-hidden ${confronted ? 'border-emerald-500/15 bg-emerald-500/[0.01]' : 'border-white/[0.04] bg-white/[0.015]'}`}>
                                    <button onClick={() => { setExpandedId(expanded ? null : fear.id); setJournal(''); setSaved(false); }}
                                        className="w-full p-5 text-left hover:bg-white/[0.02] transition-colors flex items-center gap-4">
                                        <span className="text-2xl">{fear.emoji}</span>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 flex-wrap">
                                                <span className="text-sm font-medium text-white">{fear.name}</span>
                                                <span className={`text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-0.5 rounded ${fear.intensity >= 70 ? 'text-rose-400 bg-rose-500/10' : 'text-amber-400 bg-amber-500/10'}`}>{fear.intensity}%</span>
                                                <span className="text-[10px] text-white/15">{fear.category}</span>
                                                {confronted && <span className="text-[8px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-bold uppercase">Confronted</span>}
                                            </div>
                                        </div>
                                        <ChevronRight className={`w-5 h-5 text-white/15 shrink-0 transition-transform ${expanded ? 'rotate-90' : ''}`} />
                                    </button>
                                    <AnimatePresence>
                                        {expanded && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                                <div className="px-5 pb-5 border-t border-white/[0.04] pt-5 space-y-3">
                                                    <div className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-4">
                                                        <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.2em] mb-1">Origin</p>
                                                        <p className="text-xs text-white/30 leading-relaxed">{fear.origin}</p>
                                                    </div>
                                                    <div className="rounded-xl bg-rose-500/[0.04] border border-rose-500/10 p-4">
                                                        <div className="flex items-center gap-2 mb-1"><Eye className="w-3 h-3 text-rose-400" /><p className="text-[9px] font-bold text-rose-400 uppercase tracking-[0.2em]">How It Controls You</p></div>
                                                        <p className="text-xs text-white/30 leading-relaxed">{fear.howItControls}</p>
                                                    </div>
                                                    <div className="rounded-xl bg-amber-500/[0.04] border border-amber-500/10 p-4">
                                                        <p className="text-[9px] font-bold text-amber-400 uppercase tracking-[0.2em] mb-1">What It Costs You</p>
                                                        <p className="text-xs text-white/30 leading-relaxed">{fear.whatItCosts}</p>
                                                    </div>
                                                    <div className="rounded-xl bg-emerald-500/[0.04] border border-emerald-500/10 p-4">
                                                        <div className="flex items-center gap-2 mb-1"><Shield className="w-3 h-3 text-emerald-400" /><p className="text-[9px] font-bold text-emerald-400 uppercase tracking-[0.2em]">The Truth Behind It</p></div>
                                                        <p className="text-xs text-white/30 leading-relaxed">{fear.truthBehindIt}</p>
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-2 mb-2"><Pen className="w-3 h-3 text-white/20" /><span className="text-[10px] text-white/20 uppercase tracking-[0.2em]">Confront This Fear</span></div>
                                                        <textarea value={journal} onChange={(e) => { setJournal(e.target.value); setSaved(false); }}
                                                            placeholder="What would you do this week if this fear didn't exist?"
                                                            className="w-full bg-white/[0.02] border border-white/[0.04] rounded-xl p-4 text-white text-sm min-h-[60px] resize-none focus:outline-none focus:ring-1 focus:ring-red-500/20 placeholder:text-white/10" />
                                                        <div className="flex justify-end mt-2">
                                                            <button onClick={handleSave} disabled={!journal.trim()}
                                                                className={`px-4 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all disabled:opacity-30 ${saved ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-white/[0.04] text-white border border-white/[0.05]'}`}>
                                                                <Send className="w-3 h-3" /> {saved ? 'Saved ✓' : 'Save'}
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>

                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <Zap className="w-3.5 h-3.5 text-red-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Fear Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        Your top fear — <span className="text-rose-300 font-medium">Rejection (82%)</span> — is a Social fear.
                        But look closely: 4 of your 6 fears are about <span className="text-white font-medium">being perceived</span>.
                        The common thread isn't danger — it's visibility. Your growth edge is learning that being seen is not the same as being judged.
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

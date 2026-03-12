import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Star, ArrowUpRight, ArrowDownRight, Compass, Filter, Eye, TrendingUp } from 'lucide-react';

interface EnneagramType {
    number: number;
    name: string;
    emoji: string;
    score: number;
    core: boolean;
    triad: 'Heart' | 'Head' | 'Body';
    coreFear: string;
    coreDesire: string;
    description: string;
    wing: string | null;
    stressDirection: string | null;
    growthDirection: string | null;
    keyBehavior: string;
}

const TYPES: EnneagramType[] = [
    { number: 4, name: 'The Individualist', emoji: '🎭', score: 84, core: true, triad: 'Heart', coreFear: 'Having no identity or personal significance', coreDesire: 'To be uniquely themselves, authentic and deeply understood', description: 'You feel everything deeply and believe your emotional intensity makes you both gifted and cursed. You\'re drawn to what\'s missing rather than what\'s present. Melancholy feels more authentic to you than happiness.', wing: '5 — The Bohemian', stressDirection: '2 — Under stress, you become people-pleasing and needy, seeking external validation for the identity you can\'t validate internally', growthDirection: '1 — At your best, you channel emotional depth into principled action rather than indulgent feeling', keyBehavior: 'Creating meaning through suffering — romanticizing pain as proof of depth' },
    { number: 5, name: 'The Investigator', emoji: '🔬', score: 72, core: false, triad: 'Head', coreFear: 'Being useless, incapable, or overwhelmed', coreDesire: 'To be competent and understand how the world works', description: 'You retreat into your mind when the world feels overwhelming. Knowledge is your safety net. You observe life more than you participate in it, and you need solitude to recharge.', wing: null, stressDirection: null, growthDirection: null, keyBehavior: 'Hoarding knowledge and energy — replacing experience with understanding' },
    { number: 1, name: 'The Reformer', emoji: '⚖️', score: 65, core: false, triad: 'Body', coreFear: 'Being corrupt, evil, or defective', coreDesire: 'To be good, virtuous, and have integrity', description: 'A strong inner critic that holds you to impossibly high standards. You see how things "should" be and feel responsible for the gap between "is" and "ought."', wing: null, stressDirection: null, growthDirection: null, keyBehavior: 'Critiquing yourself and others against an ideal that doesn\'t exist' },
    { number: 9, name: 'The Peacemaker', emoji: '☮️', score: 58, core: false, triad: 'Body', coreFear: 'Loss, fragmentation, and conflict', coreDesire: 'To maintain inner peace and harmony', description: 'You merge with others\' agendas to avoid confrontation. You "go along to get along," sometimes losing your own preferences in the process.', wing: null, stressDirection: null, growthDirection: null, keyBehavior: 'Numbing your own desires to avoid the friction of wanting' },
    { number: 2, name: 'The Helper', emoji: '🤲', score: 52, core: false, triad: 'Heart', coreFear: 'Being unworthy of love', coreDesire: 'To be loved and needed', description: 'You give to feel valuable. Your generosity is genuine but also strategic — being needed is safer than being wanted.', wing: null, stressDirection: null, growthDirection: null, keyBehavior: 'Over-giving to create emotional debt — then feeling unappreciated' },
    { number: 7, name: 'The Enthusiast', emoji: '🎪', score: 48, core: false, triad: 'Head', coreFear: 'Being trapped in pain or deprivation', coreDesire: 'To be satisfied, stimulated, and free', description: 'You chase novelty to avoid sitting with emptiness. Excitement is your drug of choice — used to outrun the quiet desperation underneath.', wing: null, stressDirection: null, growthDirection: null, keyBehavior: 'Planning the next experience before finishing the current one' },
    { number: 3, name: 'The Achiever', emoji: '🏆', score: 44, core: false, triad: 'Heart', coreFear: 'Being worthless or without inherent value', coreDesire: 'To feel valuable and admired', description: 'You shape-shift to match what each situation demands. Success is your identity — without achievement, you don\'t know who you are.', wing: null, stressDirection: null, growthDirection: null, keyBehavior: 'Performing competence while disconnecting from authentic feeling' },
    { number: 8, name: 'The Challenger', emoji: '🦁', score: 38, core: false, triad: 'Body', coreFear: 'Being controlled or harmed by others', coreDesire: 'To protect themselves and be in control', description: 'You lead with strength and assert dominance to avoid vulnerability. You respect honesty and despise manipulation.', wing: null, stressDirection: null, growthDirection: null, keyBehavior: 'Protecting the vulnerable — including the vulnerable child within you' },
    { number: 6, name: 'The Loyalist', emoji: '🛡️', score: 35, core: false, triad: 'Head', coreFear: 'Being without support or guidance', coreDesire: 'To have security, stability, and trust', description: 'You scan for threats and test loyalty. Trust is earned through consistency. Your anxiety is actually an attempt to control an uncontrollable world.', wing: null, stressDirection: null, growthDirection: null, keyBehavior: 'Projecting worst-case scenarios to feel prepared for them' },
];

export default function EnneagramProfile() {
    const navigate = useNavigate();
    const [expandedNum, setExpandedNum] = useState<number | null>(null);
    const [filter, setFilter] = useState<string>('all');
    const [explored, setExplored] = useState<Set<number>>(new Set());

    const toggleExplored = (num: number) => {
        setExplored(prev => { const n = new Set(prev); n.has(num) ? n.delete(num) : n.add(num); return n; });
    };

    const coreType = TYPES.find(t => t.core)!;
    const avgScore = Math.round(TYPES.reduce((s, t) => s + t.score, 0) / TYPES.length);


    const displayed = filter === 'all' ? TYPES : TYPES.filter(t => t.triad === filter);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-violet-950/10 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Enneagram Profile</h1>
                        <p className="text-xs text-white/20 mt-0.5">Your core motivation pattern — what drives everything beneath the surface</p>
                    </div>
                    <Compass className="w-6 h-6 text-violet-400/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: Star, label: 'Core Type', value: `Type ${coreType.number}`, accent: 'text-violet-400' },
                        { icon: Compass, label: 'Triad', value: coreType.triad, accent: 'text-pink-400' },
                        { icon: TrendingUp, label: 'Avg Score', value: `${avgScore}%`, accent: 'text-white/40' },
                        { icon: Eye, label: 'Explored', value: `${explored.size}/${TYPES.length}`, accent: 'text-indigo-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Type Strength Chart */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold mb-3">Type Strength</p>
                    <div className="space-y-1.5">
                        {TYPES.map((t, i) => (
                            <div key={t.number} className="flex items-center gap-2">
                                <span className="text-xs w-5">{t.emoji}</span>
                                <span className="text-[10px] text-white/20 w-24 truncate">{t.name}</span>
                                <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden">
                                    <motion.div initial={{ width: 0 }} animate={{ width: `${t.score}%` }}
                                        transition={{ duration: 0.8, delay: 0.1 + i * 0.06 }}
                                        className="h-full rounded-full"
                                        style={{ backgroundColor: t.core ? 'rgba(139,92,246,0.5)' : t.triad === 'Heart' ? 'rgba(244,114,182,0.35)' : t.triad === 'Head' ? 'rgba(99,102,241,0.35)' : 'rgba(52,211,153,0.35)' }} />
                                </div>
                                <span className={`text-[9px] w-7 text-right ${t.triad === 'Heart' ? 'text-pink-400/70' : t.triad === 'Head' ? 'text-indigo-400/70' : 'text-emerald-400/70'}`}>{t.score}%</span>
                            </div>
                        ))}
                    </div>
                    <div className="flex gap-4 mt-2">
                        <span className="text-[9px] text-pink-400/60 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-pink-400/35" /> Heart</span>
                        <span className="text-[9px] text-indigo-400/60 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-400/35" /> Head</span>
                        <span className="text-[9px] text-emerald-400/60 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400/35" /> Body</span>
                    </div>
                </motion.div>

                {/* Core Type Hero */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-[2rem] border border-violet-500/15 bg-violet-500/[0.02] p-8 mb-6">
                    <div className="text-center mb-6">
                        <span className="text-5xl block mb-3">{coreType.emoji}</span>
                        <p className="text-[10px] text-violet-400 font-bold uppercase tracking-[0.2em] mb-1">Type {coreType.number} — {coreType.triad} Triad</p>
                        <h2 className="text-2xl font-light text-white mb-1">{coreType.name}</h2>
                        <p className="text-xs text-white/20">Wing: {coreType.wing}</p>
                    </div>
                    <p className="text-sm text-white/40 leading-relaxed text-center max-w-lg mx-auto mb-6">{coreType.description}</p>
                    <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
                        <div className="rounded-xl bg-rose-500/[0.04] border border-rose-500/10 p-4">
                            <p className="text-[9px] font-bold text-rose-400 uppercase tracking-[0.2em] mb-1">Core Fear</p>
                            <p className="text-xs text-white/30">{coreType.coreFear}</p>
                        </div>
                        <div className="rounded-xl bg-emerald-500/[0.04] border border-emerald-500/10 p-4">
                            <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-[0.2em] mb-1">Core Desire</p>
                            <p className="text-xs text-white/30">{coreType.coreDesire}</p>
                        </div>
                    </div>
                </motion.div>

                {/* Stress & Growth */}
                <div className="grid grid-cols-2 gap-3 mb-6">
                    <motion.div initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
                        className="rounded-2xl border border-rose-500/10 bg-rose-500/[0.02] p-5">
                        <div className="flex items-center gap-2 mb-2">
                            <ArrowDownRight className="w-4 h-4 text-rose-400" />
                            <p className="text-[9px] font-bold text-rose-400 uppercase tracking-[0.2em]">Under Stress → Type {coreType.stressDirection?.[0]}</p>
                        </div>
                        <p className="text-xs text-white/30 leading-relaxed">{coreType.stressDirection?.slice(4)}</p>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}
                        className="rounded-2xl border border-emerald-500/10 bg-emerald-500/[0.02] p-5">
                        <div className="flex items-center gap-2 mb-2">
                            <ArrowUpRight className="w-4 h-4 text-emerald-400" />
                            <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-[0.2em]">Growth → Type {coreType.growthDirection?.[0]}</p>
                        </div>
                        <p className="text-xs text-white/30 leading-relaxed">{coreType.growthDirection?.slice(4)}</p>
                    </motion.div>
                </div>

                {/* Signature Pattern */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
                    className="rounded-2xl border border-amber-500/10 bg-amber-500/[0.02] p-5 mb-6">
                    <p className="text-[9px] font-bold text-amber-400 uppercase tracking-[0.2em] mb-1">Signature Pattern</p>
                    <p className="text-sm text-white/40 leading-relaxed">{coreType.keyBehavior}</p>
                </motion.div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-2 mb-4">
                    <Filter className="w-3.5 h-3.5 text-white/15 shrink-0" />
                    {[{ key: 'all', label: 'All' }, { key: 'Heart', label: '♥ Heart' }, { key: 'Head', label: '🧠 Head' }, { key: 'Body', label: '💪 Body' }].map(f => (
                        <button key={f.key} onClick={() => setFilter(f.key)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.15em] whitespace-nowrap transition-all ${filter === f.key ? 'bg-white/[0.05] text-white' : 'bg-white/[0.02] text-white/20'}`}>
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* All Types */}
                <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-4 px-1 flex items-center gap-2">
                    <Star className="w-3.5 h-3.5" /> Full Spectrum
                </h3>
                <div className="space-y-2">
                    <AnimatePresence mode="popLayout">
                        {displayed.map((type, i) => {
                            const expanded = expandedNum === type.number;
                            const isExplored = explored.has(type.number);
                            return (
                                <motion.div key={type.number} layout initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: 0.05 + i * 0.03 }}
                                    className={`rounded-xl border overflow-hidden ${type.core ? 'border-violet-500/15 bg-violet-500/[0.02]' : isExplored ? 'border-indigo-500/10 bg-indigo-500/[0.01]' : 'border-white/[0.04] bg-white/[0.015]'}`}>
                                    <button onClick={() => setExpandedNum(expanded ? null : type.number)}
                                        className="w-full p-4 flex items-center gap-3 text-left hover:bg-white/[0.02] transition-colors">
                                        <span className="text-lg">{type.emoji}</span>
                                        <span className="text-[10px] text-white/20 font-mono w-4">{type.number}</span>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2">
                                                <span className="text-sm font-medium text-white">{type.name}</span>
                                                {type.core && <Star className="w-3 h-3 text-violet-400" />}
                                                {isExplored && <span className="text-[8px] text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded font-bold uppercase">Explored</span>}
                                            </div>
                                            <span className={`text-[9px] ${type.triad === 'Heart' ? 'text-pink-400/60' : type.triad === 'Head' ? 'text-indigo-400/60' : 'text-emerald-400/60'}`}>{type.triad} triad</span>
                                        </div>
                                        <div className="w-16 h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: `${type.score}%` }}
                                                transition={{ duration: 0.8, delay: 0.2 + i * 0.05 }}
                                                className="h-full rounded-full bg-violet-400/40" />
                                        </div>
                                        <span className="text-xs font-mono text-white/20 w-8 text-right">{type.score}%</span>
                                        <ChevronRight className={`w-4 h-4 text-white/15 shrink-0 transition-transform ${expanded ? 'rotate-90' : ''}`} />
                                    </button>
                                    <AnimatePresence>
                                        {expanded && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                                <div className="px-4 pb-4 border-t border-white/[0.04] pt-3 space-y-3">
                                                    <p className="text-xs text-white/30 leading-relaxed">{type.description}</p>
                                                    <div className="grid grid-cols-2 gap-2">
                                                        <div className="rounded-lg bg-rose-500/[0.04] border border-rose-500/10 p-2.5">
                                                            <p className="text-[8px] font-bold text-rose-400 uppercase tracking-[0.15em] mb-0.5">Fear</p>
                                                            <p className="text-[10px] text-white/30">{type.coreFear}</p>
                                                        </div>
                                                        <div className="rounded-lg bg-emerald-500/[0.04] border border-emerald-500/10 p-2.5">
                                                            <p className="text-[8px] font-bold text-emerald-400 uppercase tracking-[0.15em] mb-0.5">Desire</p>
                                                            <p className="text-[10px] text-white/30">{type.coreDesire}</p>
                                                        </div>
                                                    </div>
                                                    <p className="text-[10px] text-white/20 italic">{type.keyBehavior}</p>
                                                    <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                                                        onClick={(e) => { e.stopPropagation(); toggleExplored(type.number); }}
                                                        className={`w-full py-2 rounded-xl border text-[10px] font-medium flex items-center justify-center gap-1.5 transition-all ${isExplored ? 'border-indigo-500/20 bg-indigo-500/10 text-indigo-400' : 'border-white/[0.04] bg-white/[0.02] text-white/20 hover:text-white'}`}>
                                                        <Eye className="w-3 h-3" />
                                                        {isExplored ? 'Explored ✓' : 'Mark as Explored'}
                                                    </motion.button>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>

                {/* Enneagram Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <TrendingUp className="w-3.5 h-3.5 text-violet-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Enneagram Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        Your core type is <span className="text-violet-300 font-medium">Type {coreType.number}: {coreType.name} ({coreType.score}%)</span> in the <span className="text-pink-300 font-medium">{coreType.triad}</span> triad.
                        {explored.size > 0
                            ? <> You've explored <span className="text-indigo-300 font-medium">{explored.size} type{explored.size > 1 ? 's' : ''}</span>. <span className="text-white font-medium">Understanding all nine types is the key to understanding why people behave as they do.</span></>
                            : <> Your Enneagram type isn't who you are — it's the <span className="text-white font-medium">lens through which you see and distort reality</span>.</>
                        }
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

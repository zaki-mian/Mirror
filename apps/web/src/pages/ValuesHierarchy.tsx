import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowUp, ArrowDown, Compass, AlertTriangle, CheckCircle, TrendingUp, Eye, Filter } from 'lucide-react';

interface Value {
    id: string;
    name: string;
    claimedRank: number;
    behaviorRank: number;
    emoji: string;
    description: string;
}

const VALUES: Value[] = [
    { id: 'honesty', name: 'Honesty', claimedRank: 1, behaviorRank: 4, emoji: '🪞', description: 'You say this is your #1 value, but your behavior suggests you prioritize comfort and social harmony above raw truth-telling.' },
    { id: 'family', name: 'Family', claimedRank: 2, behaviorRank: 1, emoji: '🏠', description: 'Although ranked #2 in your self-report, your actual time allocation and emotional investment reveal this is your true top priority.' },
    { id: 'growth', name: 'Personal Growth', claimedRank: 3, behaviorRank: 5, emoji: '🌱', description: 'You value growth in theory, but your behavioral patterns show risk-aversion and preference for familiar routines over challenging new experiences.' },
    { id: 'freedom', name: 'Freedom', claimedRank: 4, behaviorRank: 2, emoji: '🕊️', description: 'Freedom matters more to you than you admit. Your strongest emotional reactions occur when autonomy is threatened.' },
    { id: 'love', name: 'Romantic Love', claimedRank: 5, behaviorRank: 3, emoji: '❤️', description: 'You downplay romance in self-assessment, but your reflections reveal deep longing for intimate connection. This gap suggests protective distancing.' },
    { id: 'success', name: 'Success', claimedRank: 6, behaviorRank: 6, emoji: '🏆', description: 'Rare alignment. Your claimed and behavioral ranking match — achievement matters to you, but it\'s genuinely not your primary driver.' },
    { id: 'security', name: 'Security', claimedRank: 7, behaviorRank: 3, emoji: '🛡️', description: 'You dismiss security as unimportant, but your decision-making consistently prioritizes safety. This shadow value invisibly drives your choices.' },
    { id: 'creativity', name: 'Creativity', claimedRank: 8, behaviorRank: 8, emoji: '🎨', description: 'Another alignment. Creativity enriches your life but doesn\'t dominate your decisions — and you\'re honest about that.' },
];

export default function ValuesHierarchy() {
    const navigate = useNavigate();
    const [userOrder, setUserOrder] = useState<Value[]>([...VALUES].sort((a, b) => a.claimedRank - b.claimedRank));
    const [showReality, setShowReality] = useState(false);
    const [filter, setFilter] = useState<string>('all');
    const [acknowledged, setAcknowledged] = useState<Set<string>>(new Set());

    const moveValue = (index: number, direction: 'up' | 'down') => {
        const newOrder = [...userOrder];
        const target = direction === 'up' ? index - 1 : index + 1;
        if (target < 0 || target >= newOrder.length) return;
        [newOrder[index], newOrder[target]] = [newOrder[target], newOrder[index]];
        setUserOrder(newOrder);
    };

    const toggleAcknowledge = (id: string) => {
        setAcknowledged(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
    };

    const realityOrder = [...VALUES].sort((a, b) => a.behaviorRank - b.behaviorRank);
    const aligned = VALUES.filter(v => Math.abs(v.claimedRank - v.behaviorRank) <= 1).length;
    const misaligned = VALUES.length - aligned;
    const biggestShift = [...VALUES].sort((a, b) => Math.abs(b.claimedRank - b.behaviorRank) - Math.abs(a.claimedRank - a.behaviorRank))[0];

    const filteredReality = filter === 'all' ? realityOrder : filter === 'aligned' ? realityOrder.filter(v => Math.abs(v.claimedRank - v.behaviorRank) <= 1) : realityOrder.filter(v => Math.abs(v.claimedRank - v.behaviorRank) > 1);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-amber-950/10 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Values Hierarchy</h1>
                        <p className="text-xs text-white/20 mt-0.5">What you say matters vs what your behavior reveals</p>
                    </div>
                    <Compass className="w-6 h-6 text-amber-400/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: Compass, label: 'Values', value: String(VALUES.length), accent: 'text-amber-400' },
                        { icon: CheckCircle, label: 'Aligned', value: String(aligned), accent: 'text-emerald-400' },
                        { icon: AlertTriangle, label: 'Misaligned', value: String(misaligned), accent: 'text-rose-400' },
                        { icon: Eye, label: 'Acknowledged', value: `${acknowledged.size}/${VALUES.length}`, accent: 'text-indigo-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Alignment Chart */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold mb-3">Alignment Map</p>
                    <div className="space-y-1.5">
                        {VALUES.map((v, i) => {
                            const gap = Math.abs(v.claimedRank - v.behaviorRank);
                            const isAligned = gap <= 1;
                            return (
                                <div key={v.id} className="flex items-center gap-2">
                                    <span className="text-xs w-5">{v.emoji}</span>
                                    <span className="text-[10px] text-white/20 w-24 truncate">{v.name}</span>
                                    <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden">
                                        <motion.div initial={{ width: 0 }} animate={{ width: `${(1 - gap / 7) * 100}%` }}
                                            transition={{ duration: 0.8, delay: 0.1 + i * 0.06 }}
                                            className="h-full rounded-full"
                                            style={{ backgroundColor: isAligned ? 'rgba(52,211,153,0.5)' : gap <= 3 ? 'rgba(251,191,36,0.4)' : 'rgba(244,63,94,0.5)' }} />
                                    </div>
                                    <span className={`text-[9px] w-12 text-right ${isAligned ? 'text-emerald-400' : 'text-rose-400'}`}>
                                        {isAligned ? '✓ aligned' : `±${gap} shift`}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Explainer */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-amber-500/10 bg-amber-500/[0.02] p-5 mb-6">
                    <p className="text-sm text-white/30 leading-relaxed">
                        <span className="text-amber-300 font-medium">Rank your values</span> in order of importance using the arrows. Then reveal what your behavior actually prioritizes.
                        <span className="text-white font-medium"> The gap between these two lists is where self-deception lives.</span>
                    </p>
                </motion.div>

                {/* Side by Side */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* YOUR RANKING */}
                    <div>
                        <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-4 px-1">Your Claimed Ranking</h3>
                        <div className="space-y-2">
                            {userOrder.map((value, i) => (
                                <motion.div key={value.id} layout transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                    className="flex items-center gap-3 p-4 rounded-2xl border border-white/[0.04] bg-white/[0.015]">
                                    <span className="text-lg font-light text-white/15 w-6 text-center">{i + 1}</span>
                                    <span className="text-xl">{value.emoji}</span>
                                    <span className="text-sm text-white font-medium flex-1">{value.name}</span>
                                    <div className="flex flex-col gap-0.5">
                                        <button onClick={() => moveValue(i, 'up')} disabled={i === 0}
                                            className="p-1 rounded hover:bg-white/[0.05] disabled:opacity-20 transition-all duration-500">
                                            <ArrowUp className="w-3 h-3 text-white/30" />
                                        </button>
                                        <button onClick={() => moveValue(i, 'down')} disabled={i === userOrder.length - 1}
                                            className="p-1 rounded hover:bg-white/[0.05] disabled:opacity-20 transition-all duration-500">
                                            <ArrowDown className="w-3 h-3 text-white/30" />
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    {/* BEHAVIOR RANKING */}
                    <div>
                        <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-4 px-1">What Your Behavior Reveals</h3>
                        {!showReality ? (
                            <div className="flex items-center justify-center h-full">
                                <motion.button whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
                                    onClick={() => setShowReality(true)}
                                    className="px-8 py-4 rounded-2xl bg-gradient-to-r from-amber-500/10 to-orange-500/10 border border-amber-500/20 text-amber-300 text-sm font-medium">
                                    Reveal Reality →
                                </motion.button>
                            </div>
                        ) : (
                            <>
                                {/* Filter */}
                                <div className="flex items-center gap-2 mb-3">
                                    <Filter className="w-3.5 h-3.5 text-white/15 shrink-0" />
                                    {[{ key: 'all', label: 'All' }, { key: 'aligned', label: 'Aligned' }, { key: 'misaligned', label: 'Misaligned' }].map(f => (
                                        <button key={f.key} onClick={() => setFilter(f.key)}
                                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.15em] whitespace-nowrap transition-all ${filter === f.key ? 'bg-white/[0.05] text-white' : 'bg-white/[0.02] text-white/20'}`}>
                                            {f.label}
                                        </button>
                                    ))}
                                </div>
                                <div className="space-y-2">
                                    <AnimatePresence mode="popLayout">
                                        {filteredReality.map((value, i) => {
                                            const gap = value.claimedRank - value.behaviorRank;
                                            const isAligned = Math.abs(gap) <= 1;
                                            const isAcked = acknowledged.has(value.id);
                                            return (
                                                <motion.div key={value.id} layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}
                                                    exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: i * 0.06 }}
                                                    className={`p-4 rounded-2xl border ${isAligned ? 'border-emerald-500/15 bg-emerald-500/[0.02]' : 'border-rose-500/10 bg-rose-500/[0.02]'}`}>
                                                    <div className="flex items-center gap-3 mb-2">
                                                        <span className="text-lg font-light text-white/15 w-6 text-center">{value.behaviorRank}</span>
                                                        <span className="text-xl">{value.emoji}</span>
                                                        <span className="text-sm text-white font-medium flex-1">{value.name}</span>
                                                        {isAligned ? (
                                                            <CheckCircle className="w-4 h-4 text-emerald-400" />
                                                        ) : (
                                                            <span className="flex items-center gap-1 text-[10px] font-mono text-rose-400">
                                                                <AlertTriangle className="w-3 h-3" />
                                                                {gap > 0 ? `+${gap}` : gap} shift
                                                            </span>
                                                        )}
                                                    </div>
                                                    <p className="text-xs text-white/20 leading-relaxed pl-[3.75rem] mb-2">{value.description}</p>
                                                    {!isAligned && (
                                                        <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                                                            onClick={() => toggleAcknowledge(value.id)}
                                                            className={`ml-[3.75rem] py-1.5 px-3 rounded-lg border text-[10px] font-medium flex items-center gap-1.5 transition-all ${isAcked ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400' : 'border-white/[0.04] bg-white/[0.02] text-white/20 hover:text-white'}`}>
                                                            <Eye className="w-3 h-3" />
                                                            {isAcked ? 'Acknowledged ✓' : 'Acknowledge Gap'}
                                                        </motion.button>
                                                    )}
                                                </motion.div>
                                            );
                                        })}
                                    </AnimatePresence>
                                </div>
                            </>
                        )}
                    </div>
                </div>

                {/* Values Insight */}
                {showReality && (
                    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                        className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                        <div className="flex items-center gap-2 mb-3">
                            <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
                            <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Values Insight</span>
                        </div>
                        <p className="text-sm text-white/30 leading-relaxed">
                            Your biggest misalignment is <span className="text-rose-300 font-medium">{biggestShift.name}</span> — a ±{Math.abs(biggestShift.claimedRank - biggestShift.behaviorRank)} position shift.
                            {` `}{aligned} of {VALUES.length} values are aligned with your behavior.
                            {acknowledged.size > 0
                                ? <> You've acknowledged <span className="text-indigo-300 font-medium">{acknowledged.size} gap{acknowledged.size > 1 ? 's' : ''}</span>. <span className="text-white font-medium">Awareness doesn't fix the gap — but it removes the blindfold.</span></>
                                : <> The values you practice unconsciously reveal more than the ones you proclaim.</>
                            }
                        </p>
                    </motion.div>
                )}
            </div>
        </div>
    );
}

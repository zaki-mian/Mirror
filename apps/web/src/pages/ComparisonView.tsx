import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, TrendingUp, Calendar, ChevronRight, Filter, Award, Target, CheckCircle2 } from 'lucide-react';

interface DimensionComparison {
    label: string;
    before: number;
    after: number;
    color: string;
    category: 'emotional' | 'behavioral' | 'relational';
}

const COMPARISONS: DimensionComparison[] = [
    { label: 'Vulnerability Depth', before: 34, after: 71, color: 'bg-emerald-400', category: 'emotional' },
    { label: 'Behavioral Consistency', before: 52, after: 82, color: 'bg-indigo-400', category: 'behavioral' },
    { label: 'Moral Alignment', before: 61, after: 78, color: 'bg-amber-400', category: 'behavioral' },
    { label: 'Self-Awareness', before: 38, after: 74, color: 'bg-cyan-400', category: 'emotional' },
    { label: 'Emotional Regulation', before: 45, after: 68, color: 'bg-pink-400', category: 'emotional' },
    { label: 'Growth Trajectory', before: 29, after: 88, color: 'bg-violet-400', category: 'behavioral' },
    { label: 'Relational Integrity', before: 55, after: 71, color: 'bg-blue-400', category: 'relational' },
    { label: 'Identity Coherence', before: 41, after: 67, color: 'bg-rose-400', category: 'relational' },
];

export default function ComparisonView() {
    const navigate = useNavigate();
    const [filter, setFilter] = useState<string>('all');
    const [milestones, setMilestones] = useState<Set<number>>(new Set());

    const toggleMilestone = (idx: number) => {
        setMilestones(prev => { const n = new Set(prev); n.has(idx) ? n.delete(idx) : n.add(idx); return n; });
    };

    const filtered = filter === 'all' ? COMPARISONS : COMPARISONS.filter(c => c.category === filter);

    const avgBefore = Math.round(COMPARISONS.reduce((a, c) => a + c.before, 0) / COMPARISONS.length);
    const avgAfter = Math.round(COMPARISONS.reduce((a, c) => a + c.after, 0) / COMPARISONS.length);
    const improvement = avgAfter - avgBefore;
    const biggest = [...COMPARISONS].sort((a, b) => (b.after - b.before) - (a.after - a.before))[0];
    const biggestChange = biggest.after - biggest.before;

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-emerald-950/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-15%] right-[-10%] w-[40%] h-[40%] bg-indigo-950/10 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Your Growth</h1>
                        <p className="text-xs text-white/20 mt-0.5">Behavioral profile — Day 1 vs. Day 60</p>
                    </div>
                    <TrendingUp className="w-6 h-6 text-emerald-400/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: TrendingUp, label: 'Avg Before', value: `${avgBefore}%`, accent: 'text-white/30' },
                        { icon: Target, label: 'Avg Now', value: `${avgAfter}%`, accent: 'text-emerald-400' },
                        { icon: Award, label: 'Improvement', value: `+${improvement}`, accent: 'text-indigo-400' },
                        { icon: CheckCircle2, label: 'Milestones', value: `${milestones.size}/${COMPARISONS.length}`, accent: 'text-amber-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Summary Card */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-emerald-500/10 bg-emerald-500/[0.02] p-6 mb-6 text-center">
                    <div className="flex items-center justify-center gap-8 mb-3">
                        <div>
                            <p className="text-3xl font-light text-white/20">{avgBefore}</p>
                            <p className="text-[9px] text-white/15 uppercase tracking-wider">Day 1</p>
                        </div>
                        <div className="text-emerald-400">
                            <ChevronRight className="w-6 h-6" />
                        </div>
                        <div>
                            <p className="text-3xl font-light text-emerald-400">{avgAfter}</p>
                            <p className="text-[9px] text-white/15 uppercase tracking-wider">Day 60</p>
                        </div>
                    </div>
                    <p className="text-xs text-emerald-400/80">+{improvement} average improvement across 8 dimensions</p>
                </motion.div>

                {/* Growth Map Chart */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold mb-3">Growth Map</p>
                    <div className="space-y-1.5">
                        {COMPARISONS.map((dim, i) => {
                            const change = dim.after - dim.before;
                            return (
                                <div key={dim.label} className="flex items-center gap-2">
                                    <span className="text-[10px] text-white/20 w-32 truncate">{dim.label}</span>
                                    <div className="flex-1 h-3 bg-white/[0.03] rounded-full overflow-hidden relative">
                                        <motion.div initial={{ width: 0 }} animate={{ width: `${dim.before}%` }}
                                            transition={{ duration: 0.6, delay: 0.1 + i * 0.05 }}
                                            className="absolute top-0 h-1.5 rounded-t-full bg-white/[0.05]" />
                                        <motion.div initial={{ width: 0 }} animate={{ width: `${dim.after}%` }}
                                            transition={{ duration: 1, delay: 0.3 + i * 0.05 }}
                                            className={`absolute bottom-0 h-1.5 rounded-b-full ${dim.color}/30`} />
                                    </div>
                                    <span className={`text-[9px] w-7 text-right font-medium ${change > 20 ? 'text-emerald-400' : 'text-emerald-400/70'}`}>
                                        +{change}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                    <div className="flex gap-4 mt-2">
                        <span className="text-[9px] text-white/15 flex items-center gap-1"><span className="w-3 h-1 bg-white/10 rounded" /> Before</span>
                        <span className="text-[9px] text-white/15 flex items-center gap-1"><span className="w-3 h-1 bg-emerald-400/30 rounded" /> Now</span>
                    </div>
                </motion.div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-2 mb-5">
                    <Filter className="w-3.5 h-3.5 text-white/15 shrink-0" />
                    {[{ key: 'all', label: 'All' }, { key: 'emotional', label: 'Emotional' }, { key: 'behavioral', label: 'Behavioral' }, { key: 'relational', label: 'Relational' }].map(f => (
                        <button key={f.key} onClick={() => setFilter(f.key)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.15em] whitespace-nowrap transition-all ${filter === f.key ? 'bg-white/[0.05] text-white' : 'bg-white/[0.02] text-white/20'}`}>
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* Time range */}
                <div className="flex items-center gap-2 mb-4">
                    <Calendar className="w-3.5 h-3.5 text-white/15" />
                    <span className="text-[10px] text-white/15">Comparing: Day 1 (baseline) → Day 60 (current)</span>
                </div>

                {/* Dimension Cards */}
                <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((dim, i) => {
                            const change = dim.after - dim.before;
                            const realIdx = COMPARISONS.indexOf(dim);
                            const milestone = milestones.has(realIdx);
                            return (
                                <motion.div key={dim.label} layout initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: i * 0.04 }}
                                    className={`p-5 rounded-2xl border ${milestone ? 'border-emerald-500/15 bg-emerald-500/[0.02]' : 'border-white/[0.04] bg-white/[0.015]'}`}>
                                    <div className="flex items-center justify-between mb-2">
                                        <div className="flex items-center gap-2">
                                            <span className="text-xs text-white font-medium">{dim.label}</span>
                                            <span className="text-[8px] text-white/15 bg-white/[0.03] px-1.5 py-0.5 rounded capitalize">{dim.category}</span>
                                            {milestone && <span className="text-[8px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-bold uppercase">Milestone</span>}
                                        </div>
                                        <span className={`text-[10px] font-medium ${change > 20 ? 'text-emerald-400' : 'text-emerald-400/70'}`}>
                                            +{change}
                                        </span>
                                    </div>
                                    <div className="relative h-6 rounded-md overflow-hidden bg-white/[0.03]">
                                        <motion.div initial={{ width: 0 }} animate={{ width: `${dim.before}%` }}
                                            transition={{ duration: 0.8, delay: i * 0.05 }}
                                            className="absolute top-0 left-0 h-3 rounded-t-md bg-white/[0.05]" />
                                        <motion.div initial={{ width: 0 }} animate={{ width: `${dim.after}%` }}
                                            transition={{ duration: 1.2, delay: i * 0.05 + 0.3 }}
                                            className={`absolute bottom-0 left-0 h-3 rounded-b-md ${dim.color}/30`} />
                                        <div className="absolute left-2 top-0.5 text-[8px] text-white/20">Before: {dim.before}%</div>
                                        <div className="absolute left-2 bottom-0.5 text-[8px] text-white/60">Now: {dim.after}%</div>
                                    </div>
                                    <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                                        onClick={() => toggleMilestone(realIdx)}
                                        className={`mt-3 w-full py-2 rounded-xl border text-[10px] font-medium flex items-center justify-center gap-1.5 transition-all ${milestone ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400' : 'border-white/[0.04] bg-white/[0.02] text-white/20 hover:text-white'}`}>
                                        <CheckCircle2 className="w-3 h-3" />
                                        {milestone ? 'Milestone Marked ✓' : 'Mark as Milestone'}
                                    </motion.button>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>

                {/* Biggest improvement */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
                    className="mt-6 rounded-2xl border border-white/[0.04] bg-white/[0.015] p-5">
                    <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-3">Biggest Breakthrough</h3>
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-violet-500/10 border border-violet-500/15 flex items-center justify-center text-xl">
                            🚀
                        </div>
                        <div>
                            <p className="text-sm text-white font-medium">{biggest.label}: +{biggestChange} points</p>
                            <p className="text-[11px] text-white/30">From {biggest.before} → {biggest.after}. Your willingness to evolve is your strongest dimension.</p>
                        </div>
                    </div>
                </motion.div>

                {/* Growth Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.65 }}
                    className="mt-5 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Growth Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        In 60 days, you've gained an average of <span className="text-emerald-300 font-medium">+{improvement} points</span> across all dimensions.
                        {milestones.size > 0
                            ? <> You've marked <span className="text-amber-300 font-medium">{milestones.size} milestone{milestones.size > 1 ? 's' : ''}</span>. <span className="text-white font-medium">Real growth isn't linear — it's the willingness to keep showing up.</span></>
                            : <> Your biggest leap was <span className="text-violet-300 font-medium">{biggest.label} (+{biggestChange})</span>. <span className="text-white font-medium">You are not the same person who started.</span></>
                        }
                    </p>
                </motion.div>

                <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
                    whileHover={{ scale: 1.02 }} onClick={() => navigate('/insights')}
                    className="w-full mt-6 py-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium flex items-center justify-center gap-2 hover:bg-indigo-500/15 transition-all mb-12">
                    View Full Insights <ChevronRight className="w-4 h-4" />
                </motion.button>
            </div>
        </div>
    );
}

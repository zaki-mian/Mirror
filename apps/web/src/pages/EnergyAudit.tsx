import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Battery, BatteryCharging, BatteryLow, Zap, TrendingUp, TrendingDown, Filter, Target } from 'lucide-react';

interface EnergyItem {
    id: string;
    activity: string;
    emoji: string;
    effect: 'drains' | 'energizes' | 'mixed';
    intensity: number;
    insight: string;
    frequency: string;
}

const ENERGY_DATA: EnergyItem[] = [
    { id: 'e1', activity: 'Deep 1-on-1 Conversations', emoji: '💬', effect: 'energizes', intensity: 85, insight: 'Your highest energy source. Vulnerable conversations with one person give you more energy than any activity. This confirms your Seeker archetype — you thrive on depth, not breadth.', frequency: '2-3x per week' },
    { id: 'e2', activity: 'Creating Something New', emoji: '🎨', effect: 'energizes', intensity: 78, insight: 'Starting new projects lights you up. But notice: the energy fades after the initial excitement. You\'re energized by possibility, not completion.', frequency: '4-5x per week' },
    { id: 'e3', activity: 'Physical Exercise', emoji: '🏃', effect: 'energizes', intensity: 72, insight: 'Consistent energy boost, especially after. The resistance before exercise is never proportional to how good you feel after — remember this when procrastinating it.', frequency: '3-4x per week' },
    { id: 'e4', activity: 'Time in Nature', emoji: '🌿', effect: 'energizes', intensity: 68, insight: 'You undervalue this. When you do spend time outdoors, your emotional regulation improves measurably. Yet it\'s the first thing you sacrifice when "busy."', frequency: '1-2x per week' },
    { id: 'e5', activity: 'Social Media Scrolling', emoji: '📱', effect: 'drains', intensity: 74, insight: 'The most energy-depleting activity per minute. Comparison triggers your envy shadow. The dopamine hit masks the depletion until you surface 45 minutes later feeling worse than before.', frequency: 'Daily, 2+ hours' },
    { id: 'e6', activity: 'Large Social Gatherings', emoji: '🎉', effect: 'drains', intensity: 65, insight: 'You enjoy the first 90 minutes, then your social battery crashes. You perform energy you don\'t have, then need 24 hours to recover. This doesn\'t make you antisocial — it makes you an introvert.', frequency: '1-2x per month' },
    { id: 'e7', activity: 'Unresolved Conflict', emoji: '⚡', effect: 'drains', intensity: 88, insight: 'Your biggest energy drain. A single unresolved argument can consume 3+ days of mental bandwidth. Your avoidant tendency means conflicts fester instead of resolve — draining energy indefinitely.', frequency: 'Ongoing background drain' },
    { id: 'e8', activity: 'Helping Others', emoji: '🤝', effect: 'mixed', intensity: 60, insight: 'Energizing when boundaried, draining when unboundaried. You get a dopamine hit from being needed, but your Caregiver archetype risks over-giving until resentment replaces satisfaction.', frequency: '3-4x per week' },
    { id: 'e9', activity: 'Learning Something New', emoji: '📚', effect: 'energizes', intensity: 75, insight: 'Your Sage archetype thrives here. New knowledge makes you feel alive and capable. Watch for using learning as procrastination from applying what you already know.', frequency: '5-6x per week' },
    { id: 'e10', activity: 'Routine Administrative Tasks', emoji: '📋', effect: 'drains', intensity: 55, insight: 'Death by a thousand paper cuts. Each small task seems trivial but the cumulative cognitive load is significant. Batch these to minimize drain.', frequency: 'Daily' },
];

type EffectFilter = 'all' | 'energizes' | 'drains' | 'mixed';

export default function EnergyAudit() {
    const navigate = useNavigate();
    const [filter, setFilter] = useState<EffectFilter>('all');
    const [optimizing, setOptimizing] = useState<Set<string>>(new Set());
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const toggleOptimize = (id: string) => {
        setOptimizing(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
    };

    const energizers = ENERGY_DATA.filter(e => e.effect === 'energizes');
    const drainers = ENERGY_DATA.filter(e => e.effect === 'drains');
    const netEnergy = energizers.reduce((s, e) => s + e.intensity, 0) - drainers.reduce((s, e) => s + e.intensity, 0);

    const displayed = filter === 'all' ? ENERGY_DATA : ENERGY_DATA.filter(e => e.effect === filter);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-yellow-950/10 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Energy Audit</h1>
                        <p className="text-xs text-white/20 mt-0.5">What fills your battery — and what drains it dry</p>
                    </div>
                    <Battery className="w-6 h-6 text-yellow-400/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: Zap, label: 'Activities', value: String(ENERGY_DATA.length), accent: 'text-yellow-400' },
                        { icon: BatteryCharging, label: 'Energizers', value: String(energizers.length), accent: 'text-emerald-400' },
                        { icon: BatteryLow, label: 'Drainers', value: String(drainers.length), accent: 'text-rose-400' },
                        { icon: TrendingUp, label: 'Net Balance', value: `${netEnergy > 0 ? '+' : ''}${netEnergy}`, accent: netEnergy > 0 ? 'text-emerald-400' : 'text-rose-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Energy Balance Chart */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold mb-3">Energy Map</p>
                    <div className="space-y-1.5">
                        {ENERGY_DATA.sort((a, b) => b.intensity - a.intensity).map((item, i) => (
                            <div key={item.id} className="flex items-center gap-2">
                                <span className="text-xs w-5">{item.emoji}</span>
                                <span className="text-[10px] text-white/20 w-28 truncate">{item.activity}</span>
                                <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden">
                                    <motion.div initial={{ width: 0 }} animate={{ width: `${item.intensity}%` }}
                                        transition={{ duration: 0.8, delay: 0.1 + i * 0.06 }}
                                        className="h-full rounded-full"
                                        style={{ backgroundColor: item.effect === 'energizes' ? 'rgba(52,211,153,0.4)' : item.effect === 'drains' ? 'rgba(244,63,94,0.4)' : 'rgba(251,191,36,0.4)' }} />
                                </div>
                                <span className={`text-[9px] w-8 text-right font-medium ${item.effect === 'energizes' ? 'text-emerald-400' : item.effect === 'drains' ? 'text-rose-400' : 'text-amber-400'}`}>
                                    {item.effect === 'energizes' ? '+' : item.effect === 'drains' ? '-' : '±'}{item.intensity}
                                </span>
                            </div>
                        ))}
                    </div>
                    <div className="flex gap-4 mt-3">
                        <span className="text-[9px] text-emerald-400 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-500/40" /> Energizes</span>
                        <span className="text-[9px] text-rose-400 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-500/40" /> Drains</span>
                        <span className="text-[9px] text-amber-400 flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-amber-500/40" /> Mixed</span>
                    </div>
                </motion.div>

                {/* Net Energy */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6 mb-6 text-center">
                    <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] mb-1">Net Energy Balance</p>
                    <p className={`text-4xl font-[200] ${netEnergy > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>{netEnergy > 0 ? '+' : ''}{netEnergy}</p>
                    <p className="text-xs text-white/15 mt-2">{netEnergy > 0 ? 'Your energy sources outweigh your drains — but just barely.' : 'Warning: your drains outweigh your sources.'}</p>
                </motion.div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-2 mb-5">
                    <Filter className="w-3.5 h-3.5 text-white/15 shrink-0" />
                    {([
                        { key: 'all' as EffectFilter, label: 'All' },
                        { key: 'energizes' as EffectFilter, label: 'Energizers' },
                        { key: 'drains' as EffectFilter, label: 'Drainers' },
                        { key: 'mixed' as EffectFilter, label: 'Mixed' },
                    ]).map(f => (
                        <button key={f.key} onClick={() => setFilter(f.key)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.15em] whitespace-nowrap transition-all ${filter === f.key ? 'bg-white/[0.05] text-white' : 'bg-white/[0.02] text-white/20'}`}>
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* Energy Items */}
                <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                        {displayed.map((item, i) => {
                            const expanded = expandedId === item.id;
                            const isOptimizing = optimizing.has(item.id);
                            const borderColor = item.effect === 'energizes' ? 'border-emerald-500/10' : item.effect === 'drains' ? 'border-rose-500/10' : 'border-amber-500/10';
                            const bgColor = item.effect === 'energizes' ? 'bg-emerald-500/[0.02]' : item.effect === 'drains' ? 'bg-rose-500/[0.02]' : 'bg-amber-500/[0.02]';
                            return (
                                <motion.div key={item.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: 0.05 + i * 0.04 }}
                                    className={`rounded-2xl border overflow-hidden ${isOptimizing ? 'border-indigo-500/15 bg-indigo-500/[0.01]' : `${borderColor} ${bgColor}`}`}>
                                    <button onClick={() => setExpandedId(expanded ? null : item.id)}
                                        className="w-full p-5 text-left hover:bg-white/[0.02] transition-colors flex items-center gap-3">
                                        <span className="text-lg">{item.emoji}</span>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                                                <span className="text-sm font-medium text-white">{item.activity}</span>
                                                {isOptimizing && <span className="text-[8px] text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded font-bold uppercase">Optimizing</span>}
                                            </div>
                                            <span className="text-[10px] text-white/20">{item.frequency}</span>
                                        </div>
                                        <div className="flex items-center gap-1 shrink-0">
                                            {item.effect === 'energizes' ? <TrendingUp className="w-3 h-3 text-emerald-400" /> : item.effect === 'drains' ? <TrendingDown className="w-3 h-3 text-rose-400" /> : <Zap className="w-3 h-3 text-amber-400" />}
                                            <span className={`text-sm font-light ${item.effect === 'energizes' ? 'text-emerald-400' : item.effect === 'drains' ? 'text-rose-400' : 'text-amber-400'}`}>
                                                {item.effect === 'energizes' ? '+' : item.effect === 'drains' ? '-' : '±'}{item.intensity}
                                            </span>
                                        </div>
                                    </button>

                                    <AnimatePresence>
                                        {expanded && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                                <div className="px-5 pb-5 border-t border-white/[0.04] pt-4 space-y-3">
                                                    <p className="text-xs text-white/30 leading-relaxed">{item.insight}</p>

                                                    <div className="flex items-center gap-2">
                                                        <div className="flex-1 h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
                                                            <motion.div animate={{ width: `${item.intensity}%` }}
                                                                className="h-full rounded-full"
                                                                style={{ backgroundColor: item.effect === 'energizes' ? 'rgba(52,211,153,0.4)' : item.effect === 'drains' ? 'rgba(244,63,94,0.4)' : 'rgba(251,191,36,0.4)' }} />
                                                        </div>
                                                        <span className="text-[9px] text-white/15">{item.intensity}% impact</span>
                                                    </div>

                                                    <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                                                        onClick={(e) => { e.stopPropagation(); toggleOptimize(item.id); }}
                                                        className={`w-full py-2 rounded-xl border text-[10px] font-medium flex items-center justify-center gap-1.5 transition-all ${isOptimizing ? 'border-indigo-500/20 bg-indigo-500/10 text-indigo-400' : 'border-white/[0.04] bg-white/[0.02] text-white/20 hover:text-white'}`}>
                                                        <Target className="w-3 h-3" />
                                                        {isOptimizing ? 'Optimizing ✓' : 'Mark for Optimization'}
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

                {/* Energy Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <TrendingUp className="w-3.5 h-3.5 text-yellow-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Energy Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        Your biggest drain — <span className="text-rose-300 font-medium">Unresolved Conflict (-88)</span> — outweighs your biggest energizer by just 3 points.
                        {optimizing.size > 0
                            ? <> You're actively optimizing <span className="text-indigo-300 font-medium">{optimizing.size} activit{optimizing.size > 1 ? 'ies' : 'y'}</span>. Small adjustments to energy flow create <span className="text-white font-medium">compounding returns</span> over time.</>
                            : <> The key isn't eliminating drains — it's <span className="text-white font-medium">increasing the ratio</span> of energizers to drainers. Mark items to start optimizing.</>
                        }
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

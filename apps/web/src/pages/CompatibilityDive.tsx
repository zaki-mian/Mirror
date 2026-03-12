import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Zap, AlertTriangle, CheckCircle, Scale, Users, Brain, Shield, Flame, Filter, TrendingUp, Eye } from 'lucide-react';

interface MatchDimension {
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    yourScore: number;
    theirScore: number;
    compatibility: number;
    insight: string;
    type: 'shared' | 'complementary' | 'friction';
}

const MATCH = {
    soul: 'Soul #4721',
    resonance: 94,
    tier: 'GOLD',
    day: 42,
    matchDate: '14 days ago',
};

const DIMENSIONS: MatchDimension[] = [
    { label: 'Honesty', icon: Shield, yourScore: 74, theirScore: 82, compatibility: 92, insight: 'You both value truth, but they practice it more consistently. They could teach you to be braver with honesty; you could teach them that gentleness isn\'t dishonesty.', type: 'shared' },
    { label: 'Vulnerability', icon: Heart, yourScore: 45, theirScore: 78, compatibility: 72, insight: 'A complementary dynamic: they lead with vulnerability, you lead with strength. Together, you could teach each other what scared you individually.', type: 'complementary' },
    { label: 'Communication Style', icon: Brain, yourScore: 82, theirScore: 55, compatibility: 68, insight: 'You over-communicate; they under-communicate. Without awareness, you\'ll feel unheard and they\'ll feel overwhelmed. The solution: structured check-ins.', type: 'friction' },
    { label: 'Emotional Depth', icon: Flame, yourScore: 70, theirScore: 85, compatibility: 88, insight: 'Both of you process emotions deeply, though through different channels. They journal; you internalize. Shared emotional language will amplify connection.', type: 'shared' },
    { label: 'Independence', icon: Zap, yourScore: 88, theirScore: 60, compatibility: 65, insight: 'Your strong independence may feel like emotional distance to them. Their need for togetherness may feel like crowding to you. This is the growth edge.', type: 'friction' },
    { label: 'Growth Orientation', icon: Scale, yourScore: 78, theirScore: 90, compatibility: 95, insight: 'The strongest compatibility dimension. You both fundamentally believe people can change and grow. This shared value will sustain the connection through difficulty.', type: 'shared' },
];

const TYPE_CONFIG = {
    shared: { label: 'Shared Value', color: 'text-emerald-400', bg: 'bg-emerald-500/10', icon: CheckCircle },
    complementary: { label: 'Complementary', color: 'text-indigo-400', bg: 'bg-indigo-500/10', icon: Users },
    friction: { label: 'Friction Point', color: 'text-amber-400', bg: 'bg-amber-500/10', icon: AlertTriangle },
};

export default function CompatibilityDive() {
    const navigate = useNavigate();
    const [filter, setFilter] = useState<string>('all');
    const [reviewed, setReviewed] = useState<Set<string>>(new Set());

    const toggleReviewed = (label: string) => {
        setReviewed(prev => { const n = new Set(prev); n.has(label) ? n.delete(label) : n.add(label); return n; });
    };


    const sharedCount = DIMENSIONS.filter(d => d.type === 'shared').length;
    const frictionCount = DIMENSIONS.filter(d => d.type === 'friction').length;
    const compCount = DIMENSIONS.filter(d => d.type === 'complementary').length;

    const displayed = filter === 'all' ? DIMENSIONS : DIMENSIONS.filter(d => d.type === filter);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-pink-950/12 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/matches')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Compatibility Deep Dive</h1>
                        <p className="text-xs text-white/20 mt-0.5">Beyond the resonance score — why you match</p>
                    </div>
                    <Heart className="w-6 h-6 text-pink-400/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: Heart, label: 'Resonance', value: `${MATCH.resonance}%`, accent: 'text-pink-400' },
                        { icon: CheckCircle, label: 'Shared', value: String(sharedCount), accent: 'text-emerald-400' },
                        { icon: AlertTriangle, label: 'Friction', value: String(frictionCount), accent: 'text-amber-400' },
                        { icon: Eye, label: 'Reviewed', value: `${reviewed.size}/${DIMENSIONS.length}`, accent: 'text-indigo-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Match Header */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-[2rem] border border-pink-500/10 bg-pink-500/[0.02] p-8 mb-6 text-center">
                    <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-500/20 to-purple-500/20 border border-white/[0.05] flex items-center justify-center text-lg text-white font-medium mx-auto mb-4">
                        {MATCH.soul.slice(-4)}
                    </div>
                    <p className="text-lg font-light text-white">{MATCH.soul}</p>
                    <div className="flex items-center justify-center gap-4 mt-2">
                        <span className="text-3xl font-[200] text-pink-300">{MATCH.resonance}%</span>
                    </div>
                    <p className="text-xs text-white/20 mt-2">Matched {MATCH.matchDate} · {MATCH.tier} tier · Day {MATCH.day}</p>
                </motion.div>

                {/* Compatibility Chart */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold mb-3">Compatibility Map</p>
                    <div className="space-y-1.5">
                        {DIMENSIONS.map((dim, i) => (
                            <div key={dim.label} className="flex items-center gap-2">
                                <span className="text-[10px] text-white/20 w-28 truncate">{dim.label}</span>
                                <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden">
                                    <motion.div initial={{ width: 0 }} animate={{ width: `${dim.compatibility}%` }}
                                        transition={{ duration: 0.8, delay: 0.1 + i * 0.08 }}
                                        className="h-full rounded-full"
                                        style={{ backgroundColor: dim.compatibility >= 80 ? 'rgba(52,211,153,0.4)' : dim.compatibility >= 60 ? 'rgba(251,191,36,0.4)' : 'rgba(244,63,94,0.4)' }} />
                                </div>
                                <span className={`text-[9px] w-9 text-right ${dim.compatibility >= 80 ? 'text-emerald-400' : dim.compatibility >= 60 ? 'text-amber-400' : 'text-rose-400'}`}>{dim.compatibility}%</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-2 mb-5">
                    <Filter className="w-3.5 h-3.5 text-white/15 shrink-0" />
                    {[{ key: 'all', label: 'All' }, { key: 'shared', label: 'Shared' }, { key: 'complementary', label: 'Complementary' }, { key: 'friction', label: 'Friction' }].map(f => (
                        <button key={f.key} onClick={() => setFilter(f.key)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.15em] whitespace-nowrap transition-all ${filter === f.key ? 'bg-white/[0.05] text-white' : 'bg-white/[0.02] text-white/20'}`}>
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* Dimension Cards */}
                <div className="space-y-4">
                    <AnimatePresence mode="popLayout">
                        {displayed.map((dim, i) => {
                            const tc = TYPE_CONFIG[dim.type];
                            const TypeIcon = tc.icon;
                            const isReviewed = reviewed.has(dim.label);
                            return (
                                <motion.div key={dim.label} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: 0.05 + i * 0.06 }}
                                    className={`rounded-2xl border p-6 ${isReviewed ? 'border-indigo-500/10 bg-indigo-500/[0.01]' : 'border-white/[0.04] bg-white/[0.015]'}`}>
                                    <div className="flex items-center gap-3 mb-4">
                                        <dim.icon className="w-4 h-4 text-white/20" />
                                        <span className="text-sm font-medium text-white flex-1">{dim.label}</span>
                                        <div className="flex items-center gap-1.5">
                                            <TypeIcon className={`w-3 h-3 ${tc.color}`} />
                                            <span className={`text-[9px] font-bold uppercase tracking-[0.15em] ${tc.color} ${tc.bg} px-2 py-0.5 rounded`}>{tc.label}</span>
                                        </div>
                                        {isReviewed && <span className="text-[8px] text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded font-bold uppercase">Reviewed</span>}
                                    </div>

                                    <div className="grid grid-cols-3 gap-3 mb-4">
                                        <div className="text-center">
                                            <p className="text-xs text-white/20 mb-1">You</p>
                                            <p className="text-lg font-light text-indigo-400">{dim.yourScore}</p>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-xs text-white/20 mb-1">Compatibility</p>
                                            <p className={`text-lg font-light ${dim.compatibility >= 80 ? 'text-emerald-400' : dim.compatibility >= 60 ? 'text-amber-400' : 'text-rose-400'}`}>{dim.compatibility}%</p>
                                        </div>
                                        <div className="text-center">
                                            <p className="text-xs text-white/20 mb-1">Them</p>
                                            <p className="text-lg font-light text-pink-400">{dim.theirScore}</p>
                                        </div>
                                    </div>

                                    <div className="h-2 bg-white/[0.03] rounded-full overflow-hidden mb-3">
                                        <motion.div initial={{ width: 0 }} animate={{ width: `${dim.compatibility}%` }}
                                            transition={{ duration: 1, delay: i * 0.1 }}
                                            className="h-full rounded-full" style={{
                                                backgroundColor: dim.compatibility >= 80 ? 'rgba(52,211,153,0.4)' : dim.compatibility >= 60 ? 'rgba(251,191,36,0.4)' : 'rgba(244,63,94,0.4)'
                                            }} />
                                    </div>

                                    <p className="text-xs text-white/20 leading-relaxed mb-3">{dim.insight}</p>

                                    <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                                        onClick={() => toggleReviewed(dim.label)}
                                        className={`w-full py-2 rounded-xl border text-[10px] font-medium flex items-center justify-center gap-1.5 transition-all ${isReviewed ? 'border-indigo-500/20 bg-indigo-500/10 text-indigo-400' : 'border-white/[0.04] bg-white/[0.02] text-white/20 hover:text-white'}`}>
                                        <Eye className="w-3 h-3" />
                                        {isReviewed ? 'Reviewed ✓' : 'Mark as Reviewed'}
                                    </motion.button>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>

                {/* Compatibility Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <TrendingUp className="w-3.5 h-3.5 text-pink-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Compatibility Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        <span className="text-pink-300 font-medium">{MATCH.resonance}%</span> overall match with <span className="text-emerald-300 font-medium">{sharedCount} shared</span>, <span className="text-indigo-300 font-medium">{compCount} complementary</span>, and <span className="text-amber-300 font-medium">{frictionCount} friction</span> dimensions.
                        {reviewed.size > 0
                            ? <> You've reviewed <span className="text-indigo-300 font-medium">{reviewed.size} dimension{reviewed.size > 1 ? 's' : ''}</span>. <span className="text-white font-medium">The friction points are where the real growth lives.</span></>
                            : <> <span className="text-white font-medium">The most transformative connections exist at the intersection of resonance and friction.</span></>
                        }
                    </p>
                </motion.div>

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
                    className="text-center py-10">
                    <p className="text-white/20 text-sm italic">"The greatest relationships are not where two perfect people come together, but where two imperfect people refuse to give up on each other."</p>
                </motion.div>
            </div>
        </div>
    );
}

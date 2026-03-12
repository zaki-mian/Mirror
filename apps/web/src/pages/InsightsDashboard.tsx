import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BarChart3, TrendingUp, Brain, Shield, Heart, Eye, Scale, Flame, ChevronRight, Target } from 'lucide-react';

// Radar chart as pure SVG
function RadarChart({ values, labels }: { values: number[]; labels: string[] }) {
    const cx = 100, cy = 100, r = 70;
    const n = values.length;

    const getPoint = (idx: number, val: number) => {
        const angle = (Math.PI * 2 * idx) / n - Math.PI / 2;
        const pr = (val / 100) * r;
        return { x: cx + pr * Math.cos(angle), y: cy + pr * Math.sin(angle) };
    };

    const gridLevels = [25, 50, 75, 100];

    return (
        <svg viewBox="0 0 200 200" className="w-full max-w-[280px] mx-auto">
            {/* Grid */}
            {gridLevels.map(lv => {
                const pts = Array.from({ length: n }, (_, i) => getPoint(i, lv));
                return <polygon key={lv} points={pts.map(p => `${p.x},${p.y}`).join(' ')} fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="0.5" />;
            })}
            {/* Axes */}
            {Array.from({ length: n }, (_, i) => {
                const p = getPoint(i, 100);
                return <line key={i} x1={cx} y1={cy} x2={p.x} y2={p.y} stroke="rgba(255,255,255,0.03)" strokeWidth="0.5" />;
            })}
            {/* Data polygon */}
            <motion.polygon
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 1 }}
                points={values.map((v, i) => { const p = getPoint(i, v); return `${p.x},${p.y}`; }).join(' ')}
                fill="rgba(99,102,241,0.15)" stroke="#818cf8" strokeWidth="1.5" strokeLinejoin="round"
            />
            {/* Data points */}
            {values.map((v, i) => { const p = getPoint(i, v); return <circle key={i} cx={p.x} cy={p.y} r="2.5" fill="#818cf8" />; })}
            {/* Labels */}
            {labels.map((label, i) => {
                const p = getPoint(i, 115);
                return <text key={i} x={p.x} y={p.y} textAnchor="middle" dominantBaseline="middle" className="fill-slate-500 text-[6px]">{label}</text>;
            })}
        </svg>
    );
}

export default function InsightsDashboard() {
    const navigate = useNavigate();

    const radarValues = [82, 74, 85, 71, 88, 78, 80, 75];
    const radarLabels = ['Consistency', 'Moral', 'Vulnerability', 'Relational', 'Growth', 'Shadow', 'Emotional', 'Resilience'];

    const timelineData = [
        { month: 'Dec', trust: 45, auth: 38, tools: 5 },
        { month: 'Jan', trust: 58, auth: 52, tools: 18 },
        { month: 'Feb', trust: 78, auth: 72, tools: 42 },
    ];

    const topInsights = [
        { label: 'Strongest Dimension', value: 'Growth Trajectory', score: 88, color: 'text-cyan-400', icon: <TrendingUp className="w-4 h-4" /> },
        { label: 'Most Improved', value: 'Vulnerability Depth', score: '+31%', color: 'text-emerald-400', icon: <Eye className="w-4 h-4" /> },
        { label: 'Needs Attention', value: 'Relational Integrity', score: 71, color: 'text-amber-400', icon: <Heart className="w-4 h-4" /> },
        { label: 'Consistency Score', value: 'Behavioral', score: '82%', color: 'text-indigo-400', icon: <Shield className="w-4 h-4" /> },
    ];

    const deepPatterns = [
        { title: 'Evening Authenticity', body: 'Your reflections between 9-11 PM are 2.3x more honest than morning entries. You drop your guard at night.', type: 'insight' as const },
        { title: 'Trigger Avoidance', body: 'You consistently avoid trigger-related tools on Tuesdays and Thursdays. These may correlate with high-stress work days.', type: 'pattern' as const },
        { title: 'Value-Behavior Gap', body: 'You scored "integrity" in the Moral Compass but your daily behavior aligns with it only 74% of the time. The gap is closing (+8% from 30 days ago).', type: 'gap' as const },
        { title: 'Shadow Breakthrough', body: 'Since engaging with Shadow Work 3 weeks ago, your vulnerability depth score has increased 23%. You\'re integrating repressed material.', type: 'insight' as const },
        { title: 'Connection Pattern', body: 'Your deepest connections (soul-level) all share 3 values with you: authenticity, accountability, and growth. Mirror uses this for matching.', type: 'insight' as const },
    ];

    const milestones = [
        { label: 'Days on Mirror', value: 60, target: 90, color: 'from-indigo-500 to-purple-500' },
        { label: 'Tools Explored', value: 42, target: 67, color: 'from-cyan-500 to-emerald-500' },
        { label: 'Reflections Written', value: 127, target: 200, color: 'from-pink-500 to-rose-500' },
        { label: 'Connections Verified', value: 4, target: 10, color: 'from-amber-500 to-orange-500' },
    ];

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-950/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-15%] right-[-10%] w-[40%] h-[40%] bg-cyan-950/10 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Behavioral Insights</h1>
                        <p className="text-xs text-white/20 mt-0.5">Your complete self-awareness analytics — 60 days of truth</p>
                    </div>
                    <BarChart3 className="w-6 h-6 text-indigo-400/40" />
                </header>

                {/* Top Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6">
                    {topInsights.map((item, i) => (
                        <motion.div key={item.label}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-4"
                        >
                            <div className="flex items-center gap-2 mb-2">
                                <span className={item.color}>{item.icon}</span>
                                <span className="text-[9px] text-white/20 uppercase tracking-wider">{item.label}</span>
                            </div>
                            <p className="text-sm font-medium text-white">{item.value}</p>
                            <p className={`text-lg font-light ${item.color}`}>{item.score}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Radar Chart + Growth Timeline */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                    {/* Radar */}
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6"
                    >
                        <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-4">Value Profile Radar</h3>
                        <RadarChart values={radarValues} labels={radarLabels} />
                        <p className="text-[10px] text-white/15 text-center mt-2">8-axis behavioral fingerprint based on 60 days of data</p>
                    </motion.div>

                    {/* Growth Timeline */}
                    <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6"
                    >
                        <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-4">Growth Over Time</h3>
                        <div className="space-y-4">
                            {timelineData.map((m, i) => (
                                <div key={m.month}>
                                    <div className="flex items-center justify-between mb-1.5">
                                        <span className="text-xs text-white/30 font-mono w-8">{m.month}</span>
                                        <div className="flex items-center gap-3 text-[10px]">
                                            <span className="text-indigo-400">Trust {m.trust}</span>
                                            <span className="text-emerald-400">Auth {m.auth}</span>
                                            <span className="text-white/20">{m.tools} tools</span>
                                        </div>
                                    </div>
                                    <div className="flex gap-1">
                                        <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${m.trust}%` }}
                                                transition={{ duration: 1, delay: 0.3 + i * 0.15 }}
                                                className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-400"
                                            />
                                        </div>
                                        <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                animate={{ width: `${m.auth}%` }}
                                                transition={{ duration: 1, delay: 0.4 + i * 0.15 }}
                                                className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400"
                                            />
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                        <p className="text-[10px] text-white/15 mt-3">Trust score +73%, Authenticity +89% in 90 days</p>
                    </motion.div>
                </div>

                {/* Milestones */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6 mb-6"
                >
                    <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-4">Journey Milestones</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                        {milestones.map(ms => (
                            <div key={ms.label}>
                                <div className="flex items-baseline gap-1 mb-1">
                                    <span className="text-lg font-light text-white">{ms.value}</span>
                                    <span className="text-[10px] text-white/15">/ {ms.target}</span>
                                </div>
                                <div className="h-1.5 bg-white/[0.03] rounded-full overflow-hidden mb-1">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${(ms.value / ms.target) * 100}%` }}
                                        transition={{ duration: 1.2 }}
                                        className={`h-full rounded-full bg-gradient-to-r ${ms.color}`}
                                    />
                                </div>
                                <span className="text-[10px] text-white/20">{ms.label}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Deep Patterns */}
                <div className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6 mb-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Brain className="w-4 h-4 text-indigo-400" />
                        <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">AI-Detected Patterns</h3>
                    </div>
                    <div className="space-y-3">
                        {deepPatterns.map((pattern, i) => (
                            <motion.div key={pattern.title}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + i * 0.06 }}
                                className={`p-4 rounded-xl border ${pattern.type === 'insight' ? 'border-indigo-500/10 bg-indigo-500/[0.02]'
                                    : pattern.type === 'gap' ? 'border-amber-500/10 bg-amber-500/[0.02]'
                                        : 'border-rose-500/10 bg-rose-500/[0.02]'}`}
                            >
                                <div className="flex items-center gap-2 mb-1">
                                    {pattern.type === 'insight' ? <Target className="w-3 h-3 text-indigo-400" />
                                        : pattern.type === 'gap' ? <Scale className="w-3 h-3 text-amber-400" />
                                            : <Flame className="w-3 h-3 text-rose-400" />}
                                    <span className="text-xs font-medium text-white">{pattern.title}</span>
                                </div>
                                <p className="text-[10px] text-white/20 leading-relaxed">{pattern.body}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* CTA Links */}
                <div className="grid grid-cols-2 gap-3">
                    <motion.button whileHover={{ scale: 1.02 }} onClick={() => navigate('/trust-score')}
                        className="py-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium flex items-center justify-center gap-2 hover:bg-indigo-500/15 transition-all duration-500">
                        Trust Score <ChevronRight className="w-4 h-4" />
                    </motion.button>
                    <motion.button whileHover={{ scale: 1.02 }} onClick={() => navigate('/weekly-digest')}
                        className="py-3 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-sm font-medium flex items-center justify-center gap-2 hover:bg-cyan-500/15 transition-all duration-500">
                        Weekly Digest <ChevronRight className="w-4 h-4" />
                    </motion.button>
                </div>
            </div>
        </div>
    );
}

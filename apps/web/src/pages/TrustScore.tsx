import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield, TrendingUp, Clock, Users, Scale, Eye, Fingerprint, ChevronRight } from 'lucide-react';

// Simple sparkline component
function Sparkline({ data, color }: { data: number[]; color: string }) {
    const max = Math.max(...data);
    const min = Math.min(...data);
    const range = max - min || 1;
    const width = 200;
    const height = 40;

    const points = data.map((v, i) => {
        const x = (i / (data.length - 1)) * width;
        const y = height - ((v - min) / range) * height;
        return `${x},${y}`;
    }).join(' ');

    return (
        <svg width={width} height={height} className="overflow-visible">
            <polyline fill="none" stroke={color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" points={points} />
        </svg>
    );
}

export default function TrustScore() {
    const navigate = useNavigate();

    // Simulated trust data (in production, from API)
    const overallTrust = 78;
    const consistencyData = [62, 65, 64, 68, 70, 72, 71, 74, 75, 73, 76, 78, 77, 78];

    const pillars = [
        {
            name: 'Behavioral Consistency',
            score: 82,
            icon: <Fingerprint className="w-4 h-4" />,
            color: 'text-indigo-400',
            bg: 'bg-indigo-500/10',
            barColor: 'from-indigo-500 to-indigo-400',
            description: 'How consistently your actions match your stated values over time',
            detail: 'Measured across 47 daily syncs. Your responses show 82% pattern consistency — the threshold for "reliable identity" is 70%.',
            trend: [60, 65, 68, 72, 75, 78, 80, 82],
        },
        {
            name: 'Moral Alignment',
            score: 74,
            icon: <Scale className="w-4 h-4" />,
            color: 'text-amber-400',
            bg: 'bg-amber-500/10',
            barColor: 'from-amber-500 to-amber-400',
            description: 'Alignment between your moral compass choices and your daily behavior',
            detail: 'Your dilemma responses favor integrity (30%), authenticity (25%), and accountability (20%). Your daily reflections confirm these values in 74% of situations.',
            trend: [55, 58, 62, 65, 68, 70, 72, 74],
        },
        {
            name: 'Vulnerability Depth',
            score: 85,
            icon: <Eye className="w-4 h-4" />,
            color: 'text-emerald-400',
            bg: 'bg-emerald-500/10',
            barColor: 'from-emerald-500 to-emerald-400',
            description: 'How honestly you engage with difficult self-reflection prompts',
            detail: 'Your average response depth is 147 words. You engage with uncomfortable prompts 85% of the time instead of skipping them — placing you in the top 12% of users.',
            trend: [70, 72, 75, 78, 80, 82, 84, 85],
        },
        {
            name: 'Relational Integrity',
            score: 71,
            icon: <Users className="w-4 h-4" />,
            color: 'text-pink-400',
            bg: 'bg-pink-500/10',
            barColor: 'from-pink-500 to-pink-400',
            description: 'How vouched connections rate your trustworthiness',
            detail: '7 connections have verified your profile. Average trust rating from connections: 4.2/5. One connection flagged a discrepancy in July that was later resolved.',
            trend: [50, 55, 58, 62, 65, 68, 70, 71],
        },
        {
            name: 'Growth Trajectory',
            score: 88,
            icon: <TrendingUp className="w-4 h-4" />,
            color: 'text-cyan-400',
            bg: 'bg-cyan-500/10',
            barColor: 'from-cyan-500 to-cyan-400',
            description: 'Rate of positive change in self-awareness metrics over time',
            detail: 'Your authenticity score has improved 23% over 60 days. Pattern recognition accuracy has increased 31%. This trajectory suggests genuine internalization, not performance.',
            trend: [45, 55, 62, 68, 74, 80, 85, 88],
        },
    ];

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-950/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-15%] right-[-10%] w-[40%] h-[40%] bg-purple-950/10 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Trust Score</h1>
                        <p className="text-xs text-white/20 mt-0.5">How Mirror calculates who you really are</p>
                    </div>
                    <Shield className="w-6 h-6 text-indigo-400/40" />
                </header>

                {/* Philosophy */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-indigo-500/10 bg-indigo-500/[0.02] p-6 mb-6">
                    <p className="text-sm text-white/30 leading-relaxed">
                        <span className="text-indigo-300 font-medium">Trust isn't a number — it's a pattern.</span> Mirror doesn't calculate a static score. It tracks the consistency between what you say you value and how you actually behave over weeks and months. This page breaks down exactly how your behavioral trust profile is built.
                    </p>
                </motion.div>

                {/* Overall Score */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-7 mb-6"
                >
                    <div className="flex items-center gap-6">
                        {/* Score Ring */}
                        <div className="relative w-24 h-24 shrink-0">
                            <svg className="w-full h-full -rotate-90" viewBox="0 0 100 100">
                                <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="6" />
                                <motion.circle
                                    cx="50" cy="50" r="42" fill="none"
                                    stroke="url(#trustGradient)" strokeWidth="6" strokeLinecap="round"
                                    strokeDasharray={`${overallTrust * 2.64} ${264 - overallTrust * 2.64}`}
                                    initial={{ strokeDasharray: '0 264' }}
                                    animate={{ strokeDasharray: `${overallTrust * 2.64} ${264 - overallTrust * 2.64}` }}
                                    transition={{ duration: 1.5, ease: 'easeOut' }}
                                />
                                <defs>
                                    <linearGradient id="trustGradient">
                                        <stop offset="0%" stopColor="#6366f1" />
                                        <stop offset="100%" stopColor="#a855f7" />
                                    </linearGradient>
                                </defs>
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-2xl font-light text-white">{overallTrust}</span>
                            </div>
                        </div>
                        <div>
                            <h3 className="text-lg font-light text-white mb-1">Composite Trust</h3>
                            <p className="text-xs text-white/20 leading-relaxed">Weighted average of 5 behavioral pillars, tracked over 47 data points across 60 days</p>
                            <div className="flex items-center gap-2 mt-2">
                                <Clock className="w-3 h-3 text-white/15" />
                                <span className="text-[10px] text-white/15">Updated daily from your behavioral data</span>
                            </div>
                        </div>
                    </div>

                    {/* Consistency sparkline */}
                    <div className="mt-5 pt-4 border-t border-white/[0.04]">
                        <div className="flex items-center justify-between mb-2">
                            <span className="text-[10px] text-white/20 uppercase tracking-wider">60-day trend</span>
                            <span className="text-[10px] text-emerald-400">+16 pts</span>
                        </div>
                        <Sparkline data={consistencyData} color="#818cf8" />
                    </div>
                </motion.div>

                {/* Trust Pillars */}
                <div className="space-y-4">
                    {pillars.map((pillar, i) => (
                        <motion.div
                            key={pillar.name}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 + i * 0.06 }}
                            className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6"
                        >
                            <div className="flex items-start gap-3 mb-3">
                                <div className={`p-2 rounded-xl ${pillar.bg}`}>
                                    <span className={pillar.color}>{pillar.icon}</span>
                                </div>
                                <div className="flex-1">
                                    <div className="flex items-center justify-between">
                                        <h4 className="text-sm font-medium text-white">{pillar.name}</h4>
                                        <span className="text-lg font-light text-white">{pillar.score}</span>
                                    </div>
                                    <p className="text-[10px] text-white/20 mt-0.5">{pillar.description}</p>
                                </div>
                            </div>

                            {/* Progress bar */}
                            <div className="h-1.5 bg-white/[0.03] rounded-full overflow-hidden mb-3">
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: `${pillar.score}%` }}
                                    transition={{ duration: 1.2, delay: 0.2 + i * 0.08 }}
                                    className={`h-full rounded-full bg-gradient-to-r ${pillar.barColor}`}
                                />
                            </div>

                            {/* Detail */}
                            <p className="text-[10px] text-white/20 leading-relaxed">{pillar.detail}</p>

                            {/* Sparkline */}
                            <div className="mt-3 pt-3 border-t border-white/[0.03]">
                                <Sparkline data={pillar.trend} color={pillar.color.replace('text-', '').includes('indigo') ? '#818cf8' : pillar.color.includes('amber') ? '#fbbf24' : pillar.color.includes('emerald') ? '#34d399' : pillar.color.includes('pink') ? '#f472b6' : '#22d3ee'} />
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* How it's used */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-6 rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6"
                >
                    <h3 className="text-sm font-medium text-white mb-3">How Your Trust Score Shapes Matching</h3>
                    <div className="space-y-3">
                        {[
                            { label: 'Same-value matches', desc: 'You\'re matched with people whose moral compass outputs align with yours', icon: '🎯' },
                            { label: 'Complementary strengths', desc: 'Where your vulnerability depth is high but relational integrity is growing, Mirror finds people who excel there', icon: '⚡' },
                            { label: 'Growth-stage pairing', desc: 'You\'re paired with people at a similar growth trajectory — not too far ahead, not behind', icon: '🌱' },
                            { label: 'Consistency filtering', desc: 'Only users above 65% behavioral consistency appear in your matches — ensuring you meet real people', icon: '🛡️' },
                        ].map(item => (
                            <div key={item.label} className="flex items-start gap-3 p-3 rounded-lg bg-white/[0.02] border border-white/[0.03]">
                                <span className="text-sm">{item.icon}</span>
                                <div>
                                    <p className="text-xs font-medium text-white">{item.label}</p>
                                    <p className="text-[10px] text-white/20 mt-0.5">{item.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* CTA */}
                <div className="flex gap-3 mt-6">
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        onClick={() => navigate('/moral-compass')}
                        className="flex-1 py-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium flex items-center justify-center gap-2 hover:bg-indigo-500/15 transition-all duration-500"
                    >
                        Take Moral Compass <ChevronRight className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        onClick={() => navigate('/connection-depth')}
                        className="flex-1 py-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium flex items-center justify-center gap-2 hover:bg-purple-500/15 transition-all duration-500"
                    >
                        Connection Depth <ChevronRight className="w-4 h-4" />
                    </motion.button>
                </div>
            </div>
        </div>
    );
}

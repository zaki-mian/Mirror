import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Crown, Trophy, Medal, TrendingUp, Flame } from 'lucide-react';

interface LeaderboardEntry {
    rank: number;
    name: string;
    score: number;
    tier: string;
    streak: number;
    isYou: boolean;
    vulnerability: number;
    moralAlign: number;
    consistency: number;
}

const MOCK_LEADERBOARD: LeaderboardEntry[] = [
    { rank: 1, name: 'Aria M.', score: 97.2, tier: 'DIAMOND', streak: 88, isYou: false, vulnerability: 96, moralAlign: 94, consistency: 98 },
    { rank: 2, name: 'Kai T.', score: 95.8, tier: 'DIAMOND', streak: 74, isYou: false, vulnerability: 93, moralAlign: 97, consistency: 95 },
    { rank: 3, name: 'Luna S.', score: 94.1, tier: 'DIAMOND', streak: 90, isYou: false, vulnerability: 91, moralAlign: 92, consistency: 97 },
    { rank: 4, name: 'Zain K.', score: 91.7, tier: 'GOLD', streak: 62, isYou: false, vulnerability: 88, moralAlign: 90, consistency: 93 },
    { rank: 5, name: 'Mira P.', score: 89.3, tier: 'GOLD', streak: 55, isYou: false, vulnerability: 90, moralAlign: 86, consistency: 89 },
    { rank: 6, name: 'Ren W.', score: 87.9, tier: 'GOLD', streak: 43, isYou: false, vulnerability: 85, moralAlign: 88, consistency: 90 },
    { rank: 7, name: 'Nova L.', score: 85.2, tier: 'GOLD', streak: 38, isYou: false, vulnerability: 82, moralAlign: 84, consistency: 88 },
    { rank: 8, name: 'Felix C.', score: 78.4, tier: 'SILVER', streak: 12, isYou: true, vulnerability: 85, moralAlign: 74, consistency: 82 },
    { rank: 9, name: 'Sage D.', score: 76.1, tier: 'SILVER', streak: 21, isYou: false, vulnerability: 71, moralAlign: 78, consistency: 80 },
    { rank: 10, name: 'Echo V.', score: 74.5, tier: 'SILVER', streak: 18, isYou: false, vulnerability: 68, moralAlign: 75, consistency: 78 },
];

const TIER_DIST = [
    { tier: 'Diamond', count: 3, pct: 4, color: 'bg-cyan-400' },
    { tier: 'Gold', count: 12, pct: 16, color: 'bg-amber-400' },
    { tier: 'Silver', count: 28, pct: 37, color: 'bg-slate-400' },
    { tier: 'Bronze', count: 32, pct: 43, color: 'bg-orange-400' },
];

export default function Leaderboard() {
    const navigate = useNavigate();
    const [tab, setTab] = useState<'weekly' | 'alltime'>('weekly');

    const getRankIcon = (rank: number) => {
        if (rank === 1) return <Trophy className="w-5 h-5 text-amber-400" />;
        if (rank === 2) return <Medal className="w-5 h-5 text-white/40" />;
        if (rank === 3) return <Medal className="w-5 h-5 text-orange-400" />;
        return <span className="text-sm text-white/20 font-mono w-5 text-center">{rank}</span>;
    };

    const getTierColor = (tier: string) => {
        const map: Record<string, string> = {
            DIAMOND: 'text-cyan-300',
            GOLD: 'text-amber-300',
            SILVER: 'text-white/40',
            BRONZE: 'text-orange-400',
        };
        return map[tier] || 'text-white/30';
    };

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[45%] h-[45%] bg-amber-950/15 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-15%] right-[-10%] w-[40%] h-[40%] bg-indigo-950/10 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                {/* Header */}
                <header className="flex items-center gap-4 mb-8">
                    <motion.button
                        whileHover={{ scale: 1.1, x: -3 }}
                        onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Leaderboard</h1>
                        <p className="text-xs text-white/20 mt-0.5">Top authenticity scores this week</p>
                    </div>
                    <Crown className="w-6 h-6 text-amber-400/40" />
                </header>

                {/* Philosophy */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-amber-500/10 bg-amber-500/[0.02] p-5 mb-8">
                    <p className="text-xs text-white/30 leading-relaxed">
                        <span className="text-amber-300 font-medium">This isn't a popularity contest.</span> Mirror's leaderboard ranks users by <span className="text-white">behavioral authenticity</span> — how consistently their actions match their stated values, how deeply they engage with uncomfortable self-reflection, and how their moral choices align over time. You can't game this.
                    </p>
                </motion.div>

                {/* Tab Toggle */}
                <div className="flex gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.05] mb-8 w-fit">
                    {(['weekly', 'alltime'] as const).map((t) => (
                        <button
                            key={t}
                            onClick={() => setTab(t)}
                            className={`px-5 py-2 rounded-lg text-xs font-medium tracking-wide transition-all ${tab === t ? 'bg-white/[0.05] text-white' : 'text-white/20 hover:text-white/40'
                                }`}
                        >
                            {t === 'weekly' ? 'This Week' : 'All Time'}
                        </button>
                    ))}
                </div>

                {/* Tier Distribution */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-6 mb-8"
                >
                    <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-4">Network Distribution</h3>
                    <div className="flex gap-1 h-3 rounded-full overflow-hidden mb-4">
                        {TIER_DIST.map((t) => (
                            <motion.div
                                key={t.tier}
                                initial={{ width: 0 }}
                                animate={{ width: `${t.pct}%` }}
                                transition={{ duration: 1, delay: 0.3 }}
                                className={`${t.color} rounded-full`}
                            />
                        ))}
                    </div>
                    <div className="flex items-center justify-between text-xs">
                        {TIER_DIST.map((t) => (
                            <div key={t.tier} className="flex items-center gap-1.5">
                                <div className={`w-2 h-2 rounded-full ${t.color}`} />
                                <span className="text-white/20">{t.tier} <span className="text-white/15">{t.pct}%</span></span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Ranking List */}
                <div className="space-y-2">
                    {MOCK_LEADERBOARD.map((entry, i) => (
                        <motion.div
                            key={entry.rank}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.05 * i }}
                            className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${entry.isYou
                                ? 'border-indigo-500/25 bg-indigo-500/[0.06] shadow-[0_0_20px_rgba(99,102,241,0.08)]'
                                : 'border-white/[0.04] bg-white/[0.015] hover:bg-white/[0.03]'
                                }`}
                        >
                            <div className="w-8 flex justify-center">{getRankIcon(entry.rank)}</div>

                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-white/[0.04] flex items-center justify-center text-xs text-white font-medium">
                                {entry.name.split(' ').map(n => n[0]).join('')}
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                    <span className={`text-sm font-medium ${entry.isYou ? 'text-indigo-300' : 'text-white'}`}>
                                        {entry.name}
                                    </span>
                                    {entry.isYou && <span className="text-[9px] bg-indigo-500/20 text-indigo-300 px-1.5 py-0.5 rounded font-bold uppercase">You</span>}
                                </div>
                                <span className={`text-[10px] font-bold uppercase tracking-[0.15em] ${getTierColor(entry.tier)}`}>{entry.tier}</span>
                            </div>

                            <div className="flex items-center gap-1.5 text-amber-400/60">
                                <Flame className="w-3 h-3" />
                                <span className="text-xs font-mono">{entry.streak}</span>
                            </div>

                            <div className="text-right">
                                <div className="text-lg font-light text-white">{entry.score.toFixed(1)}</div>
                                <div className="text-[9px] text-white/20 uppercase tracking-wider">Trust</div>
                            </div>

                            {entry.rank <= 3 && (
                                <TrendingUp className="w-4 h-4 text-emerald-400/50" />
                            )}
                        </motion.div>
                    ))}
                </div>

                {/* Authenticity breakdown legend */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-6 rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6"
                >
                    <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-3">How Trust Scores Are Calculated</h3>
                    <div className="grid grid-cols-3 gap-4">
                        {[
                            { label: 'Vulnerability Depth', desc: 'Honest engagement with uncomfortable prompts', color: 'text-emerald-400' },
                            { label: 'Moral Alignment', desc: 'Choices match stated values over time', color: 'text-amber-400' },
                            { label: 'Behavioral Consistency', desc: 'Actions align with identity across 90 days', color: 'text-indigo-400' },
                        ].map(m => (
                            <div key={m.label}>
                                <p className={`text-xs font-medium ${m.color} mb-0.5`}>{m.label}</p>
                                <p className="text-[10px] text-white/15 leading-relaxed">{m.desc}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

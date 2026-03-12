import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BarChart3, AlertTriangle, TrendingUp, ChevronRight, CheckCircle2, Target, Filter } from 'lucide-react';

interface LifeDomain {
    domain: string;
    emoji: string;
    currentScore: number;
    desiredScore: number;
    oneYearAgo: number;
    insight: string;
    oneAction: string;
}

const DOMAINS: LifeDomain[] = [
    { domain: 'Career & Purpose', emoji: '🎯', currentScore: 6, desiredScore: 9, oneYearAgo: 5, insight: 'You\'re functional but uninspired. You do your work well but there\'s a growing gap between competence and meaning. You\'re building someone else\'s dream more than your own.', oneAction: 'Dedicate 30 minutes daily to work that aligns with YOUR vision, not your employer\'s.' },
    { domain: 'Intimate Relationship', emoji: '❤️', currentScore: 4, desiredScore: 9, oneYearAgo: 6, insight: 'Declining. Either you\'re in a relationship that\'s coasting on autopilot, or you\'re single and using busyness to avoid the vulnerability required to find someone. The gap between current (4) and desired (9) is the largest here — this matters more than you\'re admitting.', oneAction: 'Have one conversation this week where you say something you\'ve been holding back.' },
    { domain: 'Health & Vitality', emoji: '💪', currentScore: 7, desiredScore: 9, oneYearAgo: 6, insight: 'Improving. Your exercise habit is building momentum. But you\'re treating your body as a machine to optimize rather than a home to inhabit. Health isn\'t just metrics — it\'s presence.', oneAction: 'Add one meal per day where you eat without screens, actually tasting the food.' },
    { domain: 'Friendships', emoji: '👥', currentScore: 5, desiredScore: 8, oneYearAgo: 7, insight: 'You\'ve let friendships atrophy while pursuing individual growth. The irony: growth without community becomes isolation. You have acquaintances but fewer deep friendships than two years ago.', oneAction: 'Reach out to one friend you\'ve been meaning to contact. Not "we should catch up" — actually schedule it.' },
    { domain: 'Family', emoji: '🏠', currentScore: 6, desiredScore: 8, oneYearAgo: 5, insight: 'Slowly improving since you started having more honest conversations. The old patterns still surface — especially under stress — but you\'re beginning to see your parents as humans, not just roles.', oneAction: 'Ask one parent a question about their life before you were born. Listen without fixing.' },
    { domain: 'Finances', emoji: '💰', currentScore: 5, desiredScore: 8, oneYearAgo: 4, insight: 'Improving marginally but below your potential. You earn well but spend unconsciously and save inconsistently. Money anxiety is less about income and more about the absence of intentional financial design.', oneAction: 'Set up automatic savings — even small amounts — to separate intention from willpower.' },
    { domain: 'Personal Growth', emoji: '🌱', currentScore: 8, desiredScore: 10, oneYearAgo: 4, insight: 'Your strongest domain — and it\'s not a coincidence you\'re using this app. But watch for a trap: growth can become addictive. You may be growing to avoid living. At some point, you need to stop preparing and start being.', oneAction: 'Take one entire day this week where you don\'t consume any self-improvement content. Just exist.' },
    { domain: 'Fun & Adventure', emoji: '🎭', currentScore: 4, desiredScore: 8, oneYearAgo: 5, insight: 'Declining. You\'ve become so serious about self-improvement that you\'ve forgotten to play. Joy isn\'t a reward for progress — it\'s a requirement for sustainability. You can\'t grow from a place of constant seriousness.', oneAction: 'Do something this week purely for fun — with no productive justification needed.' },
    { domain: 'Spiritual / Inner Life', emoji: '🕊️', currentScore: 6, desiredScore: 9, oneYearAgo: 3, insight: 'Significant growth. You\'ve moved from spiritual apathy to genuine seeking. The breathwork, meditation, and philosophical exploration are building a foundation. But spirituality without integration is just another performance.', oneAction: 'Sit in silence for 10 minutes daily without agenda. Not meditation — just silence.' },
    { domain: 'Physical Environment', emoji: '🏡', currentScore: 5, desiredScore: 7, oneYearAgo: 5, insight: 'Stagnant. Your physical space reflects your inner state — and right now it\'s functional but uninspired. You haven\'t invested in making your living space feel like a sanctuary.', oneAction: 'Change one thing in your room this week that makes it feel more like YOU — not just functional.' },
];

export default function LifeScorecard() {
    const navigate = useNavigate();
    const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
    const [actedOn, setActedOn] = useState<Set<number>>(new Set());
    const [filter, setFilter] = useState<string>('all');

    const toggleActed = (idx: number) => {
        setActedOn(prev => { const n = new Set(prev); n.has(idx) ? n.delete(idx) : n.add(idx); return n; });
    };

    const currentAvg = +(DOMAINS.reduce((s, d) => s + d.currentScore, 0) / DOMAINS.length).toFixed(1);
    const desiredAvg = +(DOMAINS.reduce((s, d) => s + d.desiredScore, 0) / DOMAINS.length).toFixed(1);
    const biggestGap = [...DOMAINS].sort((a, b) => (b.desiredScore - b.currentScore) - (a.desiredScore - a.currentScore))[0];
    const improving = DOMAINS.filter(d => d.currentScore > d.oneYearAgo).length;

    const filtered = filter === 'all' ? DOMAINS : filter === 'gaps' ? DOMAINS.filter(d => d.desiredScore - d.currentScore >= 4) : DOMAINS.filter(d => d.currentScore > d.oneYearAgo);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-sky-950/10 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Life Scorecard</h1>
                        <p className="text-xs text-white/20 mt-0.5">Rate your satisfaction — then face the gap</p>
                    </div>
                    <BarChart3 className="w-6 h-6 text-sky-400/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: BarChart3, label: 'Current Avg', value: String(currentAvg), accent: 'text-sky-400' },
                        { icon: Target, label: 'Desired Avg', value: String(desiredAvg), accent: 'text-indigo-400' },
                        { icon: TrendingUp, label: 'Improving', value: `${improving}/${DOMAINS.length}`, accent: 'text-emerald-400' },
                        { icon: CheckCircle2, label: 'Acted On', value: `${actedOn.size}/${DOMAINS.length}`, accent: 'text-amber-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Score Chart */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold mb-3">Satisfaction Map</p>
                    <div className="space-y-1.5">
                        {DOMAINS.map((d, i) => {
                            const gap = d.desiredScore - d.currentScore;
                            return (
                                <div key={d.domain} className="flex items-center gap-2">
                                    <span className="text-xs w-5">{d.emoji}</span>
                                    <span className="text-[10px] text-white/20 w-24 truncate">{d.domain}</span>
                                    <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden relative">
                                        <motion.div initial={{ width: 0 }} animate={{ width: `${d.currentScore * 10}%` }}
                                            transition={{ duration: 0.8, delay: 0.1 + i * 0.06 }}
                                            className="h-full rounded-full"
                                            style={{ backgroundColor: d.currentScore >= 7 ? 'rgba(52,211,153,0.5)' : d.currentScore >= 5 ? 'rgba(129,140,248,0.5)' : 'rgba(244,63,94,0.5)' }} />
                                        <div className="absolute top-0 h-full border-r-2 border-white/20" style={{ left: `${d.desiredScore * 10}%` }} />
                                    </div>
                                    <span className="text-[9px] text-white/20 w-4 text-right">{d.currentScore}</span>
                                    {gap >= 4 && <AlertTriangle className="w-2.5 h-2.5 text-rose-400 shrink-0" />}
                                </div>
                            );
                        })}
                    </div>
                    <div className="flex gap-4 mt-2">
                        <span className="text-[9px] text-white/20 flex items-center gap-1"><span className="w-2 h-0.5 bg-white/20" /> Desired</span>
                    </div>
                </motion.div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-2 mb-5">
                    <Filter className="w-3.5 h-3.5 text-white/15 shrink-0" />
                    {[{ key: 'all', label: 'All' }, { key: 'gaps', label: 'Big Gaps (≥4)' }, { key: 'improving', label: 'Improving' }].map(f => (
                        <button key={f.key} onClick={() => setFilter(f.key)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.15em] whitespace-nowrap transition-all ${filter === f.key ? 'bg-white/[0.05] text-white' : 'bg-white/[0.02] text-white/20'}`}>
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* Domain Cards */}
                <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((domain, i) => {
                            const gap = domain.desiredScore - domain.currentScore;
                            const trend = domain.currentScore - domain.oneYearAgo;
                            const expanded = expandedIdx === DOMAINS.indexOf(domain);
                            const acted = actedOn.has(DOMAINS.indexOf(domain));
                            return (
                                <motion.div key={domain.domain} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: 0.05 + i * 0.04 }}
                                    className={`rounded-2xl border overflow-hidden ${acted ? 'border-emerald-500/15 bg-emerald-500/[0.01]' : 'border-white/[0.04] bg-white/[0.015]'}`}>
                                    <button onClick={() => setExpandedIdx(expanded ? null : DOMAINS.indexOf(domain))}
                                        className="w-full p-5 flex items-center gap-4 text-left hover:bg-white/[0.02] transition-colors">
                                        <span className="text-xl">{domain.emoji}</span>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                                                <span className="text-sm font-medium text-white">{domain.domain}</span>
                                                {gap >= 4 && <AlertTriangle className="w-3 h-3 text-rose-400" />}
                                                {acted && <span className="text-[8px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-bold uppercase">Acted</span>}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden relative">
                                                    <motion.div initial={{ width: 0 }} animate={{ width: `${domain.currentScore * 10}%` }}
                                                        transition={{ duration: 1, delay: 0.2 + i * 0.05 }}
                                                        className="h-full rounded-full"
                                                        style={{ backgroundColor: domain.currentScore >= 7 ? 'rgba(52,211,153,0.5)' : domain.currentScore >= 5 ? 'rgba(129,140,248,0.5)' : 'rgba(244,63,94,0.5)' }} />
                                                    <div className="absolute top-0 h-full border-r-2 border-white/20" style={{ left: `${domain.desiredScore * 10}%` }} />
                                                </div>
                                                <span className="text-xs font-mono text-white w-6 text-right">{domain.currentScore}</span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-1 shrink-0">
                                            <TrendingUp className={`w-3 h-3 ${trend > 0 ? 'text-emerald-400' : trend < 0 ? 'text-rose-400 rotate-180' : 'text-white/20'}`} />
                                            <span className={`text-xs ${trend > 0 ? 'text-emerald-400' : trend < 0 ? 'text-rose-400' : 'text-white/20'}`}>
                                                {trend > 0 ? '+' : ''}{trend}
                                            </span>
                                        </div>
                                        <ChevronRight className={`w-4 h-4 text-white/15 shrink-0 transition-transform ${expanded ? 'rotate-90' : ''}`} />
                                    </button>

                                    <AnimatePresence>
                                        {expanded && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                                <div className="px-5 pb-5 border-t border-white/[0.04] pt-4 space-y-3">
                                                    <div className="flex items-center gap-4 text-xs text-white/20">
                                                        <span>Current: <span className="text-white font-medium">{domain.currentScore}/10</span></span>
                                                        <span>Desired: <span className="text-indigo-300 font-medium">{domain.desiredScore}/10</span></span>
                                                        <span>Gap: <span className={`font-medium ${gap >= 4 ? 'text-rose-400' : 'text-amber-400'}`}>{gap} points</span></span>
                                                        <span>1yr ago: <span className="text-white/30">{domain.oneYearAgo}</span></span>
                                                    </div>
                                                    <p className="text-xs text-white/30 leading-relaxed">{domain.insight}</p>
                                                    <div className="rounded-xl bg-emerald-500/[0.04] border border-emerald-500/10 p-4">
                                                        <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-[0.2em] mb-1">One Action This Week</p>
                                                        <p className="text-xs text-white/40 leading-relaxed">{domain.oneAction}</p>
                                                    </div>
                                                    <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                                                        onClick={(e) => { e.stopPropagation(); toggleActed(DOMAINS.indexOf(domain)); }}
                                                        className={`w-full py-2 rounded-xl border text-[10px] font-medium flex items-center justify-center gap-1.5 transition-all ${acted ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400' : 'border-white/[0.04] bg-white/[0.02] text-white/20 hover:text-white'}`}>
                                                        <CheckCircle2 className="w-3 h-3" />
                                                        {acted ? 'Action Taken ✓' : 'Mark Action Taken'}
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

                {/* Life Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <TrendingUp className="w-3.5 h-3.5 text-sky-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Life Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        Your biggest gap is <span className="text-rose-300 font-medium">{biggestGap.domain}</span> at {biggestGap.desiredScore - biggestGap.currentScore} points below desired.
                        {improving} of {DOMAINS.length} domains are improving year-over-year.
                        {actedOn.size > 0
                            ? <> You've acted on <span className="text-emerald-300 font-medium">{actedOn.size} domain{actedOn.size > 1 ? 's' : ''}</span>. <span className="text-white font-medium">One action per domain changes everything.</span></>
                            : <> The gap between where you are and where you want to be is <span className="text-white font-medium">not a problem — it's a compass</span>.</>
                        }
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

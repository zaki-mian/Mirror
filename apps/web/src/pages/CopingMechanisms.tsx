import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield, ShieldAlert, ShieldCheck, ArrowRight, AlertTriangle, Filter, TrendingUp, CheckCircle2, Zap } from 'lucide-react';

interface CopingStrategy {
    mechanism: string;
    emoji: string;
    type: 'healthy' | 'unhealthy' | 'mixed';
    frequency: string;
    whatItLooksLike: string;
    whatItProtects: string;
    hiddenCost: string;
    healthierAlternative: string;
}

const STRATEGIES: CopingStrategy[] = [
    { mechanism: 'Intellectualization', emoji: '🧠', type: 'mixed', frequency: 'Daily', whatItLooksLike: 'Analyzing your emotions instead of feeling them. Turning heartbreak into a podcast discussion about attachment theory. Reading about trauma instead of processing yours.', whatItProtects: 'Against the raw intensity of feeling. If you can explain it, you don\'t have to feel it. Understanding becomes a substitute for experiencing.', hiddenCost: 'Emotional bypass. You know everything about your emotions but feel nothing about them. Your insight outpaces your healing by years.', healthierAlternative: 'After analyzing, ask: "And how does that make me FEEL?" Sit with the answer for 60 seconds without explaining it further.' },
    { mechanism: 'Humor / Deflection', emoji: '😂', type: 'mixed', frequency: '4-5x daily', whatItLooksLike: 'Making jokes when conversations get too real. Self-deprecating humor before anyone else can judge you. Turning pain into comedy before it becomes vulnerability.', whatItProtects: 'Against genuine emotional connection and the risk of being seen in pain. If you\'re laughing, no one asks if you\'re hurting.', hiddenCost: 'People love your wit but don\'t know your depth. You\'ve created an entertaining persona that prevents intimacy. The funniest people in the room are often the saddest.', healthierAlternative: 'Next time you deflect with humor, try one sincere sentence instead: "Actually, that really hurt." Watch how the room shifts when authenticity replaces performance.' },
    { mechanism: 'Busyness / Productivity', emoji: '📊', type: 'unhealthy', frequency: 'Constant', whatItLooksLike: 'Filling every moment with activity. Working on weekends. Feeling anxious when idle. Equating rest with laziness. Using to-do lists as emotional regulation.', whatItProtects: 'Against the void. Stillness invites the feelings you\'ve been outrunning. As long as you\'re busy, you don\'t have to confront what you\'re avoiding.', hiddenCost: 'Burnout disguised as ambition. Your body keeps score even when your calendar tells it to ignore the signals. Productivity has become your addiction, and like all addictions, it requires increasing doses.', healthierAlternative: 'Schedule 30 minutes of deliberate stillness daily. No phone, no task, no goal. Just sitting. The discomfort you feel IS the feeling you\'ve been avoiding.' },
    { mechanism: 'People-Pleasing', emoji: '🫠', type: 'unhealthy', frequency: '3-4x daily', whatItLooksLike: 'Saying yes when you mean no. Anticipating needs before they\'re expressed. Monitoring others\' moods and adjusting behavior accordingly. Over-apologizing.', whatItProtects: 'Against rejection and conflict. If everyone is happy, you\'re safe. Your worth feels conditional on others\' approval.', hiddenCost: 'Loss of self. You\'re so attuned to others\' needs that you forgot your own. The resentment compounds silently until it erupts in ways that confuse everyone — including you.', healthierAlternative: 'Practice one "no" per day without explanation. Not cruel, just clear: "I can\'t do that." Notice that the relationship survives — it always does.' },
    { mechanism: 'Physical Exercise', emoji: '🏋️', type: 'healthy', frequency: '3-4x weekly', whatItLooksLike: 'Using movement to process emotions and regulate your nervous system. Running when anxious, lifting when frustrated, yoga when overwhelmed.', whatItProtects: 'Nothing unhealthy — this is genuine regulation. Physical movement processes cortisol, produces endorphins, and down-regulates the sympathetic nervous system.', hiddenCost: 'Minimal — unless exercise becomes the ONLY coping mechanism and replaces emotional processing entirely.', healthierAlternative: 'Continue exercising, but pair it with emotional awareness. After exercise, journal: "What am I feeling now vs. before?" Let the body\'s processing inform the mind\'s understanding.' },
    { mechanism: 'Social Media Numbing', emoji: '📱', type: 'unhealthy', frequency: '2+ hours daily', whatItLooksLike: 'Opening Instagram when you feel lonely. Scrolling TikTok when anxious. Refreshing Twitter when bored. Using others\' lives as a distraction from examining your own.', whatItProtects: 'Against emptiness and difficult emotions. The dopamine micro-hits create just enough stimulation to prevent you from sinking into whatever you\'re actually feeling.', hiddenCost: 'Time you\'ll never get back, plus comparison-driven shame. You trade present-moment awareness for other people\'s curated highlights.', healthierAlternative: 'Before opening any app, pause and ask: "What am I feeling right now?" Name it. Sit with it for 30 seconds. Then decide if you still want to scroll.' },
    { mechanism: 'Journaling & Reflection', emoji: '📝', type: 'healthy', frequency: '3-4x weekly', whatItLooksLike: 'Writing to process, not just to record. Using this app. Sitting with difficult questions. Turning inward instead of outward when something hurts.', whatItProtects: 'Healthy processing that converts raw experience into integrated wisdom. Writing forces slow, sequential thought — the opposite of anxious rumination.', hiddenCost: 'Minimal — unless journaling replaces action. Insight without implementation is just sophisticated procrastination.', healthierAlternative: 'Keep journaling, but add an action line to each entry: "One thing I will DO differently based on this insight." Close the insight-action gap.' },
    { mechanism: 'Withdrawal / Isolation', emoji: '🏝️', type: 'mixed', frequency: '2-3x weekly', whatItLooksLike: 'Canceling plans when overwhelmed. Going dark on messages. Needing long recovery periods after social interaction. Preferring solitude to connection.', whatItProtects: 'Your energy reserves. As an introvert, solitude IS restorative. But there\'s a line between healthy solitude and avoidant isolation — and you cross it.', hiddenCost: 'Friendships atrophy. Your Life Scorecard shows Friendships declining (-2). Every time you cancel, the social muscle weakens.', healthierAlternative: 'Distinguish between "I need solitude" (body feels calm) and "I\'m avoiding" (body feels anxious). The first is healthy; the second is fear in disguise.' },
];

const TYPE_CONFIG = {
    healthy: { label: 'Healthy', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/15', Icon: ShieldCheck },
    unhealthy: { label: 'Unhealthy', color: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/15', Icon: ShieldAlert },
    mixed: { label: 'Mixed', color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/15', Icon: Shield },
};

const FILTER_TABS = ['All', 'Healthy', 'Mixed', 'Unhealthy'] as const;

export default function CopingMechanisms() {
    const navigate = useNavigate();
    const [activeFilter, setActiveFilter] = useState(0);
    const [checkedIds, setCheckedIds] = useState<Set<string>>(new Set());

    const toggleChecked = (mechanism: string) => {
        setCheckedIds(prev => {
            const next = new Set(prev);
            if (next.has(mechanism)) next.delete(mechanism);
            else next.add(mechanism);
            return next;
        });
    };

    const healthyCount = STRATEGIES.filter(s => s.type === 'healthy').length;
    const unhealthyCount = STRATEGIES.filter(s => s.type === 'unhealthy').length;
    const mixedCount = STRATEGIES.filter(s => s.type === 'mixed').length;
    const healthScore = Math.round((healthyCount / STRATEGIES.length) * 100);

    const filtered = activeFilter === 0 ? STRATEGIES
        : STRATEGIES.filter(s => s.type === ['all', 'healthy', 'mixed', 'unhealthy'][activeFilter]);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-teal-950/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-15%] right-[-5%] w-[30%] h-[30%] bg-emerald-950/8 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Coping Mechanisms</h1>
                        <p className="text-xs text-white/20 mt-0.5">Your survival strategies — which ones serve you, which ones trap you</p>
                    </div>
                    <Shield className="w-6 h-6 text-teal-400/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: ShieldCheck, label: 'Healthy', value: String(healthyCount), accent: 'text-emerald-400' },
                        { icon: Shield, label: 'Mixed', value: String(mixedCount), accent: 'text-amber-400' },
                        { icon: ShieldAlert, label: 'Unhealthy', value: String(unhealthyCount), accent: 'text-rose-400' },
                        { icon: TrendingUp, label: 'Health Score', value: `${healthScore}%`, accent: 'text-cyan-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Distribution Bar */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
                    className="mb-6 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] mb-2 font-bold">Coping Profile</p>
                    <div className="flex h-3 rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${(healthyCount / STRATEGIES.length) * 100}%` }} transition={{ duration: 0.8 }}
                            className="bg-emerald-500/50" />
                        <motion.div initial={{ width: 0 }} animate={{ width: `${(mixedCount / STRATEGIES.length) * 100}%` }} transition={{ duration: 0.8, delay: 0.1 }}
                            className="bg-amber-500/50" />
                        <motion.div initial={{ width: 0 }} animate={{ width: `${(unhealthyCount / STRATEGIES.length) * 100}%` }} transition={{ duration: 0.8, delay: 0.2 }}
                            className="bg-rose-500/50" />
                    </div>
                    <div className="flex justify-between mt-2">
                        <span className="text-[9px] text-emerald-400/70">Healthy {Math.round((healthyCount / STRATEGIES.length) * 100)}%</span>
                        <span className="text-[9px] text-amber-400/70">Mixed {Math.round((mixedCount / STRATEGIES.length) * 100)}%</span>
                        <span className="text-[9px] text-rose-400/70">Unhealthy {Math.round((unhealthyCount / STRATEGIES.length) * 100)}%</span>
                    </div>
                </motion.div>

                {/* Warning */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-amber-500/10 bg-amber-500/[0.02] p-4 mb-6 flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
                    <p className="text-xs text-white/30"><span className="text-amber-300 font-medium">{unhealthyCount} unhealthy coping mechanisms detected.</span> These aren't character flaws — they're outdated survival strategies that need upgrading, not shaming.</p>
                </motion.div>

                {/* Filter Tabs */}
                <div className="flex gap-2 mb-6">
                    {FILTER_TABS.map((tab, i) => (
                        <button key={tab} onClick={() => setActiveFilter(i)}
                            className={`shrink-0 px-3 py-1.5 rounded-lg text-[10px] font-medium transition-all flex items-center gap-1.5 ${activeFilter === i
                                ? 'bg-teal-500/15 border border-teal-500/25 text-teal-300'
                                : 'bg-white/[0.02] border border-white/[0.04] text-white/20 hover:text-white hover:bg-white/[0.03]'
                                }`}>
                            {i === 0 && <Filter className="w-2.5 h-2.5" />}
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Strategies */}
                <AnimatePresence mode="wait">
                    <motion.div key={activeFilter} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}
                        className="space-y-4">
                        {filtered.map((strategy, i) => {
                            const config = TYPE_CONFIG[strategy.type];
                            const Icon = config.Icon;
                            const isChecked = checkedIds.has(strategy.mechanism);
                            return (
                                <motion.div key={strategy.mechanism} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + i * 0.05 }}
                                    className={`rounded-2xl border ${config.border} bg-white/[0.015] p-6`}>
                                    <div className="flex items-center gap-3 mb-3">
                                        <span className="text-2xl">{strategy.emoji}</span>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-0.5">
                                                <span className="text-sm font-medium text-white">{strategy.mechanism}</span>
                                                <span className={`text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-0.5 rounded ${config.color} ${config.bg}`}>{config.label}</span>
                                            </div>
                                            <span className="text-[10px] text-white/15">Frequency: {strategy.frequency}</span>
                                        </div>
                                        <Icon className={`w-5 h-5 ${config.color} shrink-0`} />
                                    </div>

                                    <p className="text-xs text-white/30 leading-relaxed mb-3">{strategy.whatItLooksLike}</p>

                                    <div className="grid grid-cols-2 gap-2 mb-3">
                                        <div className="rounded-lg bg-white/[0.02] border border-white/[0.04] p-3">
                                            <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.15em] mb-1">What It Protects</p>
                                            <p className="text-[10px] text-white/20 leading-relaxed">{strategy.whatItProtects}</p>
                                        </div>
                                        <div className="rounded-lg bg-rose-500/[0.03] border border-rose-500/10 p-3">
                                            <p className="text-[9px] font-bold text-rose-400 uppercase tracking-[0.15em] mb-1">Hidden Cost</p>
                                            <p className="text-[10px] text-white/20 leading-relaxed">{strategy.hiddenCost}</p>
                                        </div>
                                    </div>

                                    <div className="rounded-xl bg-emerald-500/[0.04] border border-emerald-500/10 p-3 flex items-start gap-2">
                                        <ArrowRight className="w-3 h-3 text-emerald-400 mt-0.5 shrink-0" />
                                        <div className="flex-1">
                                            <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-[0.15em] mb-0.5">Healthier Alternative</p>
                                            <p className="text-[10px] text-white/30 leading-relaxed">{strategy.healthierAlternative}</p>
                                        </div>
                                    </div>

                                    {/* Action tracking */}
                                    {strategy.type !== 'healthy' && (
                                        <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                                            onClick={() => toggleChecked(strategy.mechanism)}
                                            className={`mt-3 w-full py-2 rounded-xl border text-[10px] font-medium flex items-center justify-center gap-1.5 transition-all ${isChecked
                                                ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400'
                                                : 'border-white/[0.04] bg-white/[0.02] text-white/20 hover:text-white'
                                                }`}>
                                            <CheckCircle2 className="w-3 h-3" />
                                            {isChecked ? 'Practicing Alternative ✓' : 'Mark as Practicing Alternative'}
                                        </motion.button>
                                    )}
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </AnimatePresence>

                {/* Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <Zap className="w-3.5 h-3.5 text-teal-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Coping Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        Your unhealthy coping mechanisms share a common root: <span className="text-teal-300 font-medium">avoidance of stillness</span>.
                        Busyness, social media, and people-pleasing all serve the same function — preventing you from sitting with uncomfortable emotions.
                        The healthier alternatives all point the same direction: <span className="text-teal-300 font-medium">presence</span>.
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

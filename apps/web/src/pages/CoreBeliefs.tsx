import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Anchor, CheckCircle2, XCircle, Lightbulb, Filter, TrendingUp, Eye, Zap, ChevronDown, ChevronUp } from 'lucide-react';

interface CoreBelief {
    belief: string;
    emoji: string;
    domain: string;
    acquired: string;
    conscious: boolean;
    truthPercentage: number;
    howItRuns: string;
    evidence: string;
    counterEvidence: string;
    upgradedBelief: string;
}

const BELIEFS: CoreBelief[] = [
    { belief: '"I have to earn love through performance"', emoji: '🏆', domain: 'Love & Worth', acquired: 'Ages 5-10', conscious: false, truthPercentage: 15, howItRuns: 'You over-prepare, over-deliver, and over-perform in every relationship. You can\'t rest in love because rest means you\'re not earning it.', evidence: 'Your parents praised achievements more than presence. Good grades = attention. The equation was clear: performance = love.', counterEvidence: 'Your closest friends value your company, not your output. The people who truly love you love you LESS when you\'re performing.', upgradedBelief: '"I am loved for who I am, not what I produce. My worth is inherent, not earned."' },
    { belief: '"I need to be strong or people will leave"', emoji: '🏔️', domain: 'Vulnerability', acquired: 'Ages 8-14', conscious: false, truthPercentage: 20, howItRuns: 'You hide weakness systematically. Crying happens alone. Asking for help feels like failure. You present strength even when crumbling.', evidence: 'A childhood experience where showing vulnerability was met with discomfort or dismissal. You learned needing others = burdening others.', counterEvidence: 'Every deep connection you\'ve had was built on mutual vulnerability. Your peak experiences all involve someone seeing your weakness — and staying.', upgradedBelief: '"Vulnerability is the birthplace of connection. Strength includes the courage to need and be needed."' },
    { belief: '"The world is fundamentally unsafe"', emoji: '⚠️', domain: 'Safety & Trust', acquired: 'Ages 0-7', conscious: false, truthPercentage: 30, howItRuns: 'Hyper-vigilance. Scanning for threats. Catastrophizing. Difficulty relaxing. You sleep lightly, trust slowly, and always have an exit plan.', evidence: 'An early environment that was unpredictable. You couldn\'t predict when instability would occur, so your brain decided to always be ready.', counterEvidence: 'Most days are safe. You have resources and resilience you didn\'t have as a child. Your adult self has agency your child self lacked.', upgradedBelief: '"I may not control everything, but I can handle what comes. I am no longer the child who had no options."' },
    { belief: '"My feelings are too much for people"', emoji: '🌊', domain: 'Emotional Expression', acquired: 'Ages 6-12', conscious: true, truthPercentage: 25, howItRuns: 'You edit emotional intensity in real-time. You feel intensely but express moderately. You\'re two people: the one who feels, and the one who curates what\'s shown.', evidence: 'You were told you were "too much," "too sensitive," or "overreacting." The message: your authentic emotional volume is not welcome.', counterEvidence: 'The people who call you "too much" are not your people. Your depth and sensitivity are rare and valuable gifts.', upgradedBelief: '"My emotional depth is a gift, not a burden. The right people won\'t find me too much — they\'ll find me enough."' },
    { belief: '"If I\'m not productive, I\'m worthless"', emoji: '⚡', domain: 'Identity & Purpose', acquired: 'Ages 10-18', conscious: true, truthPercentage: 10, howItRuns: 'You conflate doing with being. Weekends without accomplishment feel wasted. Illness feels like moral failure. Stillness = emptiness = worthlessness.', evidence: 'A society that measures human value in productivity metrics. Possibly a parent whose own worth was tied to their career.', counterEvidence: 'You don\'t measure friends\' worth by productivity. You love sunsets despite their uselessness. Your worth metric only applies to yourself — because it\'s a wound, not truth.', upgradedBelief: '"I am worthy in stillness. I am a human being, not a human doing."' },
    { belief: '"I can figure this out alone"', emoji: '🏴', domain: 'Independence', acquired: 'Ages 7-15', conscious: true, truthPercentage: 35, howItRuns: 'Self-reliance as identity. Refusing help even when drowning. Solving everything alone takes 10x longer but feels "authentic."', evidence: 'Early experiences where available support was unreliable or conditional. You learned: "The only person I can count on is me."', counterEvidence: 'Every major accomplishment involved someone else\'s help. Independence is illusion; interdependence is reality.', upgradedBelief: '"Asking for help is discernment, not weakness. I don\'t have to do everything alone to prove I can."' },
];

const FILTER_TABS = ['All', 'Unconscious', 'Conscious'] as const;

export default function CoreBeliefs() {
    const navigate = useNavigate();
    const [activeFilter, setActiveFilter] = useState(0);
    const [expandedBelief, setExpandedBelief] = useState<string | null>(null);
    const [upgradedIds, setUpgradedIds] = useState<Set<string>>(new Set());

    const avgTruth = Math.round(BELIEFS.reduce((s, b) => s + b.truthPercentage, 0) / BELIEFS.length);
    const unconsciousCount = BELIEFS.filter(b => !b.conscious).length;

    const toggleUpgraded = (belief: string) => {
        setUpgradedIds(prev => { const n = new Set(prev); n.has(belief) ? n.delete(belief) : n.add(belief); return n; });
    };

    const filtered = activeFilter === 0 ? BELIEFS
        : activeFilter === 1 ? BELIEFS.filter(b => !b.conscious)
            : BELIEFS.filter(b => b.conscious);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-orange-950/10 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Core Beliefs</h1>
                        <p className="text-xs text-white/20 mt-0.5">The invisible operating system running beneath every decision</p>
                    </div>
                    <Anchor className="w-6 h-6 text-orange-400/40" />
                </header>

                {/* Stats */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: Anchor, label: 'Total', value: String(BELIEFS.length), accent: 'text-orange-400' },
                        { icon: Eye, label: 'Unconscious', value: String(unconsciousCount), accent: 'text-rose-400' },
                        { icon: TrendingUp, label: 'Avg Truth', value: `${avgTruth}%`, accent: 'text-amber-400' },
                        { icon: Lightbulb, label: 'Upgrading', value: `${upgradedIds.size}/${BELIEFS.length}`, accent: 'text-indigo-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Truth% Overview */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
                    className="mb-6 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] mb-3 font-bold">Belief Truth Levels</p>
                    <div className="space-y-2">
                        {BELIEFS.map((b, i) => (
                            <div key={b.belief} className="flex items-center gap-3">
                                <span className="text-sm w-5 text-center">{b.emoji}</span>
                                <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden">
                                    <motion.div initial={{ width: 0 }} animate={{ width: `${b.truthPercentage}%` }}
                                        transition={{ duration: 0.8, delay: 0.15 + i * 0.05 }}
                                        className="h-full rounded-full bg-gradient-to-r from-rose-500/50 to-orange-500/30" />
                                </div>
                                <span className="text-[10px] text-rose-300 w-8 text-right font-mono">{b.truthPercentage}%</span>
                            </div>
                        ))}
                    </div>
                    <p className="text-[9px] text-white/15 mt-2">Lower % = the belief is less objectively true but feels deeply real</p>
                </motion.div>

                {/* Intro */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-orange-500/10 bg-orange-500/[0.02] p-6 mb-6">
                    <p className="text-sm text-white/30 leading-relaxed">
                        <span className="text-orange-300 font-medium">Core beliefs are your deepest assumptions about yourself, others, and the world.</span> They were installed before you could question them. Most run on autopilot, silently shaping every relationship and reaction.
                    </p>
                </motion.div>

                {/* Filters */}
                <div className="flex gap-2 mb-6">
                    {FILTER_TABS.map((tab, i) => (
                        <button key={tab} onClick={() => setActiveFilter(i)}
                            className={`shrink-0 px-3 py-1.5 rounded-lg text-[10px] font-medium transition-all flex items-center gap-1.5 ${activeFilter === i
                                    ? 'bg-orange-500/15 border border-orange-500/25 text-orange-300'
                                    : 'bg-white/[0.02] border border-white/[0.04] text-white/20 hover:text-white'
                                }`}>
                            {i === 0 && <Filter className="w-2.5 h-2.5" />}
                            {tab}
                        </button>
                    ))}
                </div>

                {/* Beliefs */}
                <AnimatePresence mode="wait">
                    <motion.div key={activeFilter} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="space-y-4">
                        {filtered.map((belief, i) => {
                            const isExpanded = expandedBelief === belief.belief;
                            const isUpgraded = upgradedIds.has(belief.belief);
                            return (
                                <motion.div key={belief.belief} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + i * 0.05 }}
                                    className={`rounded-2xl border overflow-hidden ${isUpgraded ? 'border-indigo-500/15 bg-indigo-500/[0.01]' : 'border-white/[0.04] bg-white/[0.015]'}`}>
                                    <button onClick={() => setExpandedBelief(isExpanded ? null : belief.belief)}
                                        className="w-full p-6 text-left hover:bg-white/[0.01] transition-colors">
                                        <div className="flex items-center gap-3 mb-1">
                                            <span className="text-2xl">{belief.emoji}</span>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="text-sm font-medium text-white">{belief.belief}</h3>
                                                <div className="flex items-center gap-3 mt-1 flex-wrap">
                                                    <span className="text-[9px] text-orange-400/60 font-bold uppercase tracking-[0.1em]">{belief.domain}</span>
                                                    <span className="text-[10px] text-white/15">{belief.acquired}</span>
                                                    <span className={`text-[9px] px-2 py-0.5 rounded ${belief.conscious ? 'text-amber-400 bg-amber-500/10' : 'text-rose-400 bg-rose-500/10'}`}>
                                                        {belief.conscious ? 'Conscious' : 'Unconscious'}
                                                    </span>
                                                    {isUpgraded && <span className="text-[8px] text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded font-bold uppercase">Upgrading</span>}
                                                </div>
                                            </div>
                                            <div className="text-center shrink-0">
                                                <p className="text-xl font-light text-rose-300">{belief.truthPercentage}%</p>
                                                <p className="text-[8px] text-white/15 uppercase">True</p>
                                            </div>
                                            {isExpanded ? <ChevronUp className="w-4 h-4 text-white/15" /> : <ChevronDown className="w-4 h-4 text-white/15" />}
                                        </div>
                                    </button>

                                    <AnimatePresence>
                                        {isExpanded && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                                <div className="px-6 pb-6 border-t border-white/[0.04] pt-4 space-y-3">
                                                    <p className="text-xs text-white/30 leading-relaxed">{belief.howItRuns}</p>

                                                    <div className="grid grid-cols-2 gap-2">
                                                        <div className="rounded-lg bg-white/[0.02] border border-white/[0.04] p-3">
                                                            <div className="flex items-center gap-1.5 mb-1">
                                                                <CheckCircle2 className="w-3 h-3 text-white/20" />
                                                                <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.15em]">Evidence</p>
                                                            </div>
                                                            <p className="text-[10px] text-white/20 leading-relaxed">{belief.evidence}</p>
                                                        </div>
                                                        <div className="rounded-lg bg-emerald-500/[0.03] border border-emerald-500/10 p-3">
                                                            <div className="flex items-center gap-1.5 mb-1">
                                                                <XCircle className="w-3 h-3 text-emerald-400" />
                                                                <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-[0.15em]">Counter-Evidence</p>
                                                            </div>
                                                            <p className="text-[10px] text-white/30 leading-relaxed">{belief.counterEvidence}</p>
                                                        </div>
                                                    </div>

                                                    <div className="rounded-xl bg-indigo-500/[0.04] border border-indigo-500/10 p-4">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <Lightbulb className="w-3 h-3 text-indigo-400" />
                                                            <p className="text-[9px] font-bold text-indigo-400 uppercase tracking-[0.2em]">Upgraded Belief</p>
                                                        </div>
                                                        <p className="text-sm text-indigo-300/80 italic leading-relaxed">{belief.upgradedBelief}</p>
                                                    </div>

                                                    <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                                                        onClick={(e) => { e.stopPropagation(); toggleUpgraded(belief.belief); }}
                                                        className={`w-full py-2.5 rounded-xl border text-[10px] font-medium flex items-center justify-center gap-1.5 transition-all ${isUpgraded
                                                                ? 'border-indigo-500/20 bg-indigo-500/10 text-indigo-400'
                                                                : 'border-white/[0.04] bg-white/[0.02] text-white/20 hover:text-white'
                                                            }`}>
                                                        <Lightbulb className="w-3 h-3" />
                                                        {isUpgraded ? 'Practicing Upgraded Belief ✓' : 'Start Practicing Upgrade'}
                                                    </motion.button>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </AnimatePresence>

                {/* Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <Zap className="w-3.5 h-3.5 text-orange-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Core Belief Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        Your beliefs average only <span className="text-orange-300 font-medium">{avgTruth}% truth</span> — they feel absolute but are mostly childhood programs.
                        The lowest-truth belief (<span className="text-orange-300 font-medium">"productivity = worth" at 10%</span>) is nearly entirely false yet runs your daily life.
                        <span className="text-orange-300 font-medium"> {unconsciousCount} of {BELIEFS.length} beliefs operate unconsciously.</span>
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

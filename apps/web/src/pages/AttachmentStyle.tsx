import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Link2, ChevronRight, AlertTriangle, Shield, Heart, Zap, TrendingUp, Eye, Filter } from 'lucide-react';

interface AttachmentData {
    style: string;
    emoji: string;
    score: number;
    primary: boolean;
    description: string;
    inRelationships: string;
    triggers: string[];
    healingPath: string;
    coreWound: string;
    coreBelief: string;
}

const STYLES: AttachmentData[] = [
    { style: 'Anxious-Preoccupied', emoji: '🌊', score: 68, primary: true, description: 'You crave closeness and fear abandonment. You\'re hyper-attuned to your partner\'s emotional state and interpret withdrawal as rejection. Your nervous system interprets distance as danger.', inRelationships: 'You text first. You analyse response times. You replay conversations looking for signs of disinterest. When things are good, you worry about when they\'ll go bad. You give more than you receive because you believe love must be earned.', triggers: ['Delayed text responses', 'Cancelled plans without detailed explanation', 'Partner spending time with others', 'Sensing any emotional withdrawal'], healingPath: 'Practice self-soothing when triggered. Build evidence that you can survive temporary separations. The goal isn\'t to stop needing connection — it\'s to need it without desperation.', coreWound: 'Inconsistent caregiving — love was present but unpredictable', coreBelief: '"I\'m not enough to keep someone\'s attention without effort"' },
    { style: 'Dismissive-Avoidant', emoji: '🏔️', score: 45, primary: false, description: 'You value independence above all and feel suffocated by emotional demands. You learned early that relying on others leads to disappointment, so you became self-sufficient to a fault.', inRelationships: 'You pull away when things get "too close." You\'re uncomfortable with emotional conversations. You value freedom and space, sometimes using work or hobbies as escape routes from intimacy.', triggers: ['Partners wanting to talk about "the relationship"', 'Expectations of daily communication', 'Being asked how you feel', 'Feeling like someone needs you too much'], healingPath: 'Practice staying present when the urge to withdraw arises. Name the discomfort. The goal isn\'t to become dependent — it\'s to allow interdependence without perceiving it as threat.', coreWound: 'Emotional neglect — caregivers were present but emotionally unavailable', coreBelief: '"I can only rely on myself — depending on others is weakness"' },
    { style: 'Fearful-Avoidant', emoji: '🌪️', score: 32, primary: false, description: 'The most complex style. You simultaneously crave and fear intimacy. You approach, then retreat. You want love desperately but believe it will inevitably hurt you.', inRelationships: 'Push-pull dynamics. Intense beginnings followed by sabotage. You test loyalty while also making it hard for people to get close. Hot and cold behavior confuses everyone, including yourself.', triggers: ['Moments of genuine vulnerability', 'When someone\'s love feels "too easy"', 'After sharing something deeply personal', 'When past trauma echoes in current relationships'], healingPath: 'This style often requires professional support. The pattern comes from trauma, not personality. Healing means building tolerance for emotional safety — learning that not all closeness leads to pain.', coreWound: 'Traumatic caregiving — the source of love was also the source of fear', coreBelief: '"I want love but I don\'t trust it — whoever gets close enough to love me gets close enough to destroy me"' },
    { style: 'Secure', emoji: '🌳', score: 38, primary: false, description: 'Comfortable with both intimacy and independence. You communicate needs directly without drama. You trust that relationships can survive conflict. This is the earned goal of attachment healing.', inRelationships: 'You can express needs without anxiety. You give space without panic. You handle conflict as information, not threat. You trust your own worth independent of the relationship\'s status.', triggers: ['Secure attachment is more resilient to triggers', 'You can be destabilised by extreme situations but return to baseline quickly'], healingPath: 'Continue deepening your capacity for intimacy. Model secure attachment for others. Remember that secure doesn\'t mean perfect — it means flexible.', coreWound: 'Minimal — consistent caregiving that was "good enough"', coreBelief: '"I am worthy of love and capable of giving it"' },
];

export default function AttachmentStylePage() {
    const navigate = useNavigate();
    const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
    const [healingStarted, setHealingStarted] = useState<Set<number>>(new Set());
    const [filter, setFilter] = useState<string>('all');

    const toggleHealing = (idx: number) => {
        setHealingStarted(prev => { const n = new Set(prev); n.has(idx) ? n.delete(idx) : n.add(idx); return n; });
    };

    const primary = STYLES.find(s => s.primary)!;
    const secureScore = STYLES.find(s => s.style === 'Secure')!.score;


    const filteredStyles = filter === 'all' ? STYLES : filter === 'primary' ? STYLES.filter(s => s.primary) : STYLES.filter(s => !s.primary);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-teal-950/10 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Attachment Style</h1>
                        <p className="text-xs text-white/20 mt-0.5">How childhood wired your love — and how to rewire it</p>
                    </div>
                    <Link2 className="w-6 h-6 text-teal-400/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: Link2, label: 'Primary', value: 'Anxious', accent: 'text-teal-400' },
                        { icon: Heart, label: 'Dominant %', value: `${primary.score}%`, accent: 'text-rose-400' },
                        { icon: Shield, label: 'Secure %', value: `${secureScore}%`, accent: 'text-emerald-400' },
                        { icon: Eye, label: 'Healing', value: `${healingStarted.size}/${STYLES.length}`, accent: 'text-indigo-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Attachment Spectrum Chart */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold mb-3">Attachment Spectrum</p>
                    <div className="space-y-1.5">
                        {STYLES.map((s, i) => (
                            <div key={s.style} className="flex items-center gap-2">
                                <span className="text-xs w-5">{s.emoji}</span>
                                <span className="text-[10px] text-white/20 w-28 truncate">{s.style}</span>
                                <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden">
                                    <motion.div initial={{ width: 0 }} animate={{ width: `${s.score}%` }}
                                        transition={{ duration: 0.8, delay: 0.1 + i * 0.1 }}
                                        className="h-full rounded-full"
                                        style={{ backgroundColor: s.primary ? 'rgba(45,212,191,0.5)' : s.style === 'Secure' ? 'rgba(52,211,153,0.5)' : 'rgba(148,163,184,0.3)' }} />
                                </div>
                                <span className="text-[9px] text-white/20 w-9 text-right">{s.score}%</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Primary Style Hero */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-[2rem] border border-teal-500/15 bg-teal-500/[0.02] p-8 mb-6">
                    <div className="text-center mb-6">
                        <span className="text-5xl block mb-3">{primary.emoji}</span>
                        <p className="text-[10px] text-teal-400 font-bold uppercase tracking-[0.2em] mb-1">Your Primary Attachment Style</p>
                        <h2 className="text-2xl font-light text-white mb-3">{primary.style}</h2>
                        <p className="text-sm text-white/30 leading-relaxed max-w-md mx-auto">{primary.description}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-3 max-w-md mx-auto">
                        <div className="rounded-xl bg-rose-500/[0.04] border border-rose-500/10 p-4">
                            <p className="text-[9px] font-bold text-rose-400 uppercase tracking-[0.2em] mb-1">Core Wound</p>
                            <p className="text-xs text-white/30">{primary.coreWound}</p>
                        </div>
                        <div className="rounded-xl bg-amber-500/[0.04] border border-amber-500/10 p-4">
                            <p className="text-[9px] font-bold text-amber-400 uppercase tracking-[0.2em] mb-1">Core Belief</p>
                            <p className="text-xs text-white/30 italic">{primary.coreBelief}</p>
                        </div>
                    </div>
                </motion.div>

                {/* In Relationships */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6 mb-5">
                    <div className="flex items-center gap-2 mb-3">
                        <Heart className="w-4 h-4 text-pink-400" />
                        <p className="text-xs font-bold text-white/30 uppercase tracking-[0.2em]">How This Shows Up in Relationships</p>
                    </div>
                    <p className="text-sm text-white/40 leading-relaxed">{primary.inRelationships}</p>
                </motion.div>

                {/* Triggers */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
                    className="rounded-2xl border border-rose-500/10 bg-rose-500/[0.02] p-6 mb-5">
                    <div className="flex items-center gap-2 mb-3">
                        <Zap className="w-4 h-4 text-rose-400" />
                        <p className="text-xs font-bold text-rose-400 uppercase tracking-[0.2em]">Your Attachment Triggers</p>
                    </div>
                    {primary.triggers.map((t, i) => (
                        <p key={i} className="text-xs text-white/30 flex items-start gap-2 mb-2">
                            <AlertTriangle className="w-3 h-3 text-rose-400/40 shrink-0 mt-0.5" />{t}
                        </p>
                    ))}
                </motion.div>

                {/* Healing */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                    className="rounded-2xl border border-emerald-500/10 bg-emerald-500/[0.02] p-6 mb-6">
                    <div className="flex items-center gap-2 mb-3">
                        <Shield className="w-4 h-4 text-emerald-400" />
                        <p className="text-xs font-bold text-emerald-400 uppercase tracking-[0.2em]">Path to Earned Security</p>
                    </div>
                    <p className="text-sm text-white/40 leading-relaxed">{primary.healingPath}</p>
                </motion.div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-2 mb-4">
                    <Filter className="w-3.5 h-3.5 text-white/15 shrink-0" />
                    {[{ key: 'all', label: 'All Styles' }, { key: 'primary', label: 'Primary' }, { key: 'secondary', label: 'Secondary' }].map(f => (
                        <button key={f.key} onClick={() => setFilter(f.key)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.15em] whitespace-nowrap transition-all ${filter === f.key ? 'bg-white/[0.05] text-white' : 'bg-white/[0.02] text-white/20'}`}>
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* All Styles */}
                <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-4 px-1">Your Attachment Spectrum</h3>
                <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                        {filteredStyles.map((style, i) => {
                            const expanded = expandedIdx === STYLES.indexOf(style);
                            const healing = healingStarted.has(STYLES.indexOf(style));
                            return (
                                <motion.div key={style.style} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: 0.05 + i * 0.05 }}
                                    className={`rounded-2xl border overflow-hidden ${style.primary ? 'border-teal-500/15 bg-teal-500/[0.02]' : healing ? 'border-emerald-500/15 bg-emerald-500/[0.01]' : 'border-white/[0.04] bg-white/[0.015]'}`}>
                                    <button onClick={() => setExpandedIdx(expanded ? null : STYLES.indexOf(style))}
                                        className="w-full p-5 flex items-center gap-4 text-left hover:bg-white/[0.02] transition-colors">
                                        <span className="text-xl">{style.emoji}</span>
                                        <div className="flex-1 min-w-0">
                                            <span className="text-sm font-medium text-white">{style.style}</span>
                                            <div className="h-1.5 bg-white/[0.03] rounded-full overflow-hidden mt-1.5 w-24">
                                                <motion.div initial={{ width: 0 }} animate={{ width: `${style.score}%` }}
                                                    transition={{ duration: 1 }} className="h-full rounded-full bg-teal-400/40" />
                                            </div>
                                        </div>
                                        <span className="text-lg font-light text-white">{style.score}%</span>
                                        <ChevronRight className={`w-4 h-4 text-white/15 shrink-0 transition-transform ${expanded ? 'rotate-90' : ''}`} />
                                    </button>
                                    <AnimatePresence>
                                        {expanded && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                                <div className="px-5 pb-5 border-t border-white/[0.04] pt-4 space-y-3">
                                                    <p className="text-sm text-white/40 leading-relaxed">{style.description}</p>
                                                    <div className="rounded-lg bg-white/[0.02] p-3">
                                                        <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.15em] mb-1">Core Belief</p>
                                                        <p className="text-xs text-white/30 italic">{style.coreBelief}</p>
                                                    </div>
                                                    <div className="rounded-lg bg-emerald-500/[0.04] border border-emerald-500/10 p-3">
                                                        <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-[0.15em] mb-1">Healing Path</p>
                                                        <p className="text-xs text-white/30">{style.healingPath}</p>
                                                    </div>
                                                    <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                                                        onClick={(e) => { e.stopPropagation(); toggleHealing(STYLES.indexOf(style)); }}
                                                        className={`w-full py-2 rounded-xl border text-[10px] font-medium flex items-center justify-center gap-1.5 transition-all ${healing ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400' : 'border-white/[0.04] bg-white/[0.02] text-white/20 hover:text-white'}`}>
                                                        <Shield className="w-3 h-3" />
                                                        {healing ? 'Healing Begun ✓' : 'Begin Healing Work'}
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

                {/* Attachment Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <TrendingUp className="w-3.5 h-3.5 text-teal-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Attachment Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        Your dominant style is <span className="text-teal-300 font-medium">Anxious-Preoccupied ({primary.score}%)</span> with
                        a <span className="text-emerald-300 font-medium">{secureScore}% secure</span> baseline.
                        {healingStarted.size > 0
                            ? <> You've begun healing work on <span className="text-emerald-300 font-medium">{healingStarted.size} style{healingStarted.size > 1 ? 's' : ''}</span>. <span className="text-white font-medium">Earned security</span> is built through conscious practice, not time.</>
                            : <> Attachment styles aren't fixed — they're <span className="text-white font-medium">learned patterns that can be rewritten</span> through conscious relationship practice.</>
                        }
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

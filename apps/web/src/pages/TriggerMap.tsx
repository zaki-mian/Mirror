import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Zap, ChevronRight, AlertTriangle, Brain, Heart, ArrowRight, Target, CheckCircle2, TrendingUp } from 'lucide-react';

interface Trigger {
    id: string;
    trigger: string;
    emoji: string;
    intensity: number;
    category: string;
    surfaceEmotion: string;
    deeperEmotion: string;
    bodyResponse: string;
    automaticBehavior: string;
    coreWound: string;
    consciousResponse: string;
}

const TRIGGERS: Trigger[] = [
    { id: 'dismissed', trigger: 'Being Dismissed or Ignored', emoji: '🫥', intensity: 89, category: 'Relational', surfaceEmotion: 'Anger / Irritation', deeperEmotion: 'Not being significant enough to warrant attention. The fear that you\'re invisible, forgettable, or unimportant.', bodyResponse: 'Heat in chest, clenched jaw, racing thoughts. Urge to either escalate or withdraw.', automaticBehavior: 'You go cold. You withdraw first. You mentally compose cutting remarks you\'ll never say.', coreWound: 'Childhood experience of being overlooked — possibly in a larger family, or with a parent who was distracted, depressed, or absent.', consciousResponse: 'Say: "I feel overlooked right now and it\'s bringing up old pain." This names the wound without weaponizing it.' },
    { id: 'controlled', trigger: 'Feeling Controlled', emoji: '🔒', intensity: 82, category: 'Autonomy', surfaceEmotion: 'Rage / Defiance', deeperEmotion: 'Terror of losing agency. The fear that without autonomy, you don\'t exist as a separate self.', bodyResponse: 'Shoulders tense, jaw tight, hands clench. The body prepares for physical escape.', automaticBehavior: 'Passive resistance. You agree verbally but internally rebel. You "forget" deadlines or do the opposite.', coreWound: 'An environment where your choices were overridden by authority. A controlling parent or rigid system.', consciousResponse: 'Communicate: "I need autonomy in how I approach this." Boundaries around autonomy are legitimate.' },
    { id: 'criticized', trigger: 'Receiving Criticism', emoji: '📝', intensity: 76, category: 'Self-Worth', surfaceEmotion: 'Shame / Defensiveness', deeperEmotion: 'Criticism doesn\'t feel like feedback — it feels like proof of inadequacy.', bodyResponse: 'Face flushes, stomach drops, vision narrows. Fight-or-flight activates.', automaticBehavior: 'Three patterns: (1) Immediate counter-argument, (2) Over-apologizing, (3) Silent withdrawal then rumination.', coreWound: 'Conditional approval in childhood. Love = performance. Mistakes were character indictments.', consciousResponse: 'Pause 10 seconds. Breathe. Then ask: "Can you tell me more?" This short-circuits the defensive spiral.' },
    { id: 'excluded', trigger: 'Being Excluded from Plans', emoji: '🚪', intensity: 72, category: 'Belonging', surfaceEmotion: 'Hurt / Resentment', deeperEmotion: 'The primal wound of not belonging. Social rejection activates the same pathways as physical pain.', bodyResponse: 'Chest tightness, hollow stomach, urge to check phone compulsively.', automaticBehavior: 'Pretend not to care. Inventory the relationship for rejection signs. Begin mentally pulling away.', coreWound: 'Early experiences of being on the outside — a friendship group or family where you were conditionally included.', consciousResponse: 'Ask yourself: "Was this intentional exclusion, or am I reading rejection into normal behavior?"' },
    { id: 'interrupted', trigger: 'Being Interrupted', emoji: '🤚', intensity: 68, category: 'Voice', surfaceEmotion: 'Frustration / Silencing', deeperEmotion: 'My words don\'t matter. I\'m not important enough to finish a sentence.', bodyResponse: 'Throat constricts. Voice either raises to compete or drops to silence.', automaticBehavior: 'You stop talking and go quiet. Internally furious, externally unbothered.', coreWound: 'A family where the loudest voice won. Your contributions were talked over or corrected.', consciousResponse: 'Calmly say: "I wasn\'t finished." Three words. The right to finish your thought is a boundary.' },
    { id: 'uncertain', trigger: 'Ambiguity or Uncertainty', emoji: '🌫️', intensity: 65, category: 'Safety', surfaceEmotion: 'Anxiety / Restlessness', deeperEmotion: 'Without certainty, there\'s no safety. "Anything" your brain interprets as "something bad."', bodyResponse: 'Chest tightens, breathing becomes shallow, stomach churns.', automaticBehavior: 'Compulsive information-seeking. Planning for every possible outcome. Paralysis disguised as preparation.', coreWound: 'An unpredictable early environment where stability wasn\'t guaranteed.', consciousResponse: 'Say: "I don\'t need to know the answer right now. Uncertainty is not danger — it\'s information I don\'t have yet."' },
];

const CATEGORIES = Array.from(new Set(TRIGGERS.map(t => t.category)));

export default function TriggerMap() {
    const navigate = useNavigate();
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [processedIds, setProcessedIds] = useState<Set<string>>(new Set());
    const [filter, setFilter] = useState<string>('all');

    const toggleProcessed = (id: string) => {
        setProcessedIds(p => { const n = new Set(p); n.has(id) ? n.delete(id) : n.add(id); return n; });
    };

    const avgIntensity = Math.round(TRIGGERS.reduce((s, t) => s + t.intensity, 0) / TRIGGERS.length);
    const highTriggers = TRIGGERS.filter(t => t.intensity >= 75).length;
    const filtered = filter === 'all' ? TRIGGERS : TRIGGERS.filter(t => t.category === filter);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-red-950/10 rounded-full blur-[160px]" />
            </div>
            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Trigger Map</h1>
                        <p className="text-xs text-white/20 mt-0.5">The stimulus → wound → reaction chain decoded</p>
                    </div>
                    <Zap className="w-6 h-6 text-red-400/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: Zap, label: 'Triggers', value: String(TRIGGERS.length), accent: 'text-red-400' },
                        { icon: AlertTriangle, label: 'High', value: String(highTriggers), accent: 'text-rose-400' },
                        { icon: Target, label: 'Avg Power', value: `${avgIntensity}%`, accent: 'text-amber-400' },
                        { icon: CheckCircle2, label: 'Processed', value: `${processedIds.size}/${TRIGGERS.length}`, accent: 'text-emerald-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Intensity Chart */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold mb-3">Trigger Intensity</p>
                    <div className="space-y-1.5">
                        {TRIGGERS.map((t, i) => (
                            <div key={t.id} className="flex items-center gap-2">
                                <span className="text-xs w-5">{t.emoji}</span>
                                <span className="text-[10px] text-white/20 w-24 truncate">{t.trigger}</span>
                                <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden">
                                    <motion.div initial={{ width: 0 }} animate={{ width: `${t.intensity}%` }}
                                        transition={{ duration: 0.8, delay: 0.1 + i * 0.08 }}
                                        className="h-full rounded-full"
                                        style={{ backgroundColor: t.intensity >= 80 ? 'rgba(244,63,94,0.5)' : t.intensity >= 65 ? 'rgba(251,191,36,0.4)' : 'rgba(148,163,184,0.3)' }} />
                                </div>
                                <span className="text-[9px] text-white/20 w-7 text-right">{t.intensity}%</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Intro */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-red-500/10 bg-red-500/[0.02] p-5 mb-5">
                    <p className="text-sm text-white/30 leading-relaxed">
                        <span className="text-red-300 font-medium">A trigger is never about the present moment.</span> It's a portal to an old wound. Understanding the chain — trigger → surface → deeper → core wound — is how you stop reacting and start responding.
                    </p>
                </motion.div>

                {/* Category Filter */}
                <div className="flex gap-2 mb-5 overflow-x-auto">
                    {[{ key: 'all', label: 'All' }, ...CATEGORIES.map(c => ({ key: c, label: c }))].map(f => (
                        <button key={f.key} onClick={() => setFilter(f.key)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.15em] whitespace-nowrap transition-all ${filter === f.key ? 'bg-white/[0.05] text-white' : 'bg-white/[0.02] text-white/20'}`}>
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* Trigger Cards */}
                <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((trigger, i) => {
                            const expanded = expandedId === trigger.id;
                            const processed = processedIds.has(trigger.id);
                            return (
                                <motion.div key={trigger.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: 0.05 + i * 0.04 }}
                                    className={`rounded-2xl border overflow-hidden ${processed ? 'border-emerald-500/15 bg-emerald-500/[0.01]' : 'border-white/[0.04] bg-white/[0.015]'}`}>
                                    <button onClick={() => setExpandedId(expanded ? null : trigger.id)}
                                        className="w-full p-5 text-left hover:bg-white/[0.02] transition-colors flex items-center gap-4">
                                        <span className="text-2xl">{trigger.emoji}</span>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                                                <span className="text-sm font-medium text-white">{trigger.trigger}</span>
                                                <span className={`text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-0.5 rounded ${trigger.intensity >= 80 ? 'text-rose-400 bg-rose-500/10' : 'text-amber-400 bg-amber-500/10'}`}>{trigger.intensity}%</span>
                                                {processed && <span className="text-[8px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-bold uppercase">Processed</span>}
                                            </div>
                                            <span className="text-[10px] text-white/15">{trigger.category} — {trigger.surfaceEmotion}</span>
                                        </div>
                                        <ChevronRight className={`w-5 h-5 text-white/15 shrink-0 transition-transform ${expanded ? 'rotate-90' : ''}`} />
                                    </button>
                                    <AnimatePresence>
                                        {expanded && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                                <div className="px-5 pb-5 border-t border-white/[0.04] pt-5 space-y-3">
                                                    <div className="flex items-center gap-2 mb-2 flex-wrap">
                                                        <span className="text-[9px] px-2 py-1 rounded bg-rose-500/10 text-rose-300">{trigger.surfaceEmotion}</span>
                                                        <ArrowRight className="w-3 h-3 text-white/15" />
                                                        <span className="text-[9px] px-2 py-1 rounded bg-amber-500/10 text-amber-300">Deeper wound</span>
                                                        <ArrowRight className="w-3 h-3 text-white/15" />
                                                        <span className="text-[9px] px-2 py-1 rounded bg-indigo-500/10 text-indigo-300">Core wound</span>
                                                    </div>
                                                    <div className="rounded-xl bg-amber-500/[0.04] border border-amber-500/10 p-4">
                                                        <div className="flex items-center gap-2 mb-1"><Heart className="w-3 h-3 text-amber-400" /><p className="text-[9px] font-bold text-amber-400 uppercase tracking-[0.2em]">What You're Really Feeling</p></div>
                                                        <p className="text-xs text-white/30 leading-relaxed">{trigger.deeperEmotion}</p>
                                                    </div>
                                                    <div className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-4">
                                                        <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.15em] mb-1">Body Response</p>
                                                        <p className="text-[10px] text-white/30 leading-relaxed">{trigger.bodyResponse}</p>
                                                    </div>
                                                    <div className="rounded-xl bg-rose-500/[0.04] border border-rose-500/10 p-4">
                                                        <div className="flex items-center gap-2 mb-1"><AlertTriangle className="w-3 h-3 text-rose-400" /><p className="text-[9px] font-bold text-rose-400 uppercase tracking-[0.2em]">Automatic Behavior</p></div>
                                                        <p className="text-xs text-white/30 leading-relaxed">{trigger.automaticBehavior}</p>
                                                    </div>
                                                    <div className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-4">
                                                        <div className="flex items-center gap-2 mb-1"><Brain className="w-3 h-3 text-white/30" /><p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.2em]">Core Wound Origin</p></div>
                                                        <p className="text-[10px] text-white/30 leading-relaxed">{trigger.coreWound}</p>
                                                    </div>
                                                    <div className="rounded-xl bg-emerald-500/[0.04] border border-emerald-500/10 p-4">
                                                        <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-[0.2em] mb-1">Conscious Response (Instead)</p>
                                                        <p className="text-sm text-emerald-300/80 italic leading-relaxed">{trigger.consciousResponse}</p>
                                                    </div>
                                                    <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                                                        onClick={(e) => { e.stopPropagation(); toggleProcessed(trigger.id); }}
                                                        className={`w-full py-2 rounded-xl border text-[10px] font-medium flex items-center justify-center gap-1.5 transition-all ${processed ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400' : 'border-white/[0.04] bg-white/[0.02] text-white/20 hover:text-white'}`}>
                                                        <CheckCircle2 className="w-3 h-3" />{processed ? 'Processed ✓' : 'Mark as Processed'}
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

                {/* Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <TrendingUp className="w-3.5 h-3.5 text-red-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Trigger Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        Your top trigger — <span className="text-rose-300 font-medium">Being Dismissed (89%)</span> — is Relational.
                        Most of your triggers share a common theme: <span className="text-white font-medium">fear of not mattering</span>.
                        The person triggering you is not the person who caused the wound — they're just holding the same-shaped key.
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

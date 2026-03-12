import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, Target, ChevronRight, Shield, Zap, Eye, TrendingUp, CheckCircle2, Filter } from 'lucide-react';

interface SabotagePattern {
    id: string;
    name: string;
    emoji: string;
    frequency: number;
    description: string;
    howItWorks: string;
    triggers: string[];
    evidence: string[];
    antidote: string;
}

const PATTERNS: SabotagePattern[] = [
    { id: 'procrastination', name: 'Strategic Procrastination', emoji: '⏰', frequency: 82, description: 'You delay important tasks — not from laziness, but from perfectionism. If you never finish, it can never be judged. Unfinished = safe.', howItWorks: 'Your brain creates urgency around unimportant tasks to justify avoiding the meaningful ones. You\'re "busy" but not productive on what matters. This protects you from the vulnerability of putting your real work into the world.', triggers: ['When a project matters deeply to you personally', 'When the outcome will be visible to people whose opinion you value', 'When success would force you into a new identity you haven\'t rehearsed'], evidence: ['You consistently start projects with enthusiasm and stall at 80% completion', 'Your "important tasks" list has remained unchanged for weeks while "urgent" items get done daily'], antidote: 'Set a "done is better than perfect" rule: ship at 80%. The gap between 80% and 100% is where self-sabotage lives.' },
    { id: 'overcommitting', name: 'Overcommitting', emoji: '🤹', frequency: 71, description: 'You say yes to everything to avoid saying no. This keeps you perpetually overwhelmed, which becomes the excuse for never having time for what truly matters.', howItWorks: 'Busyness is a socially acceptable form of avoidance. If you\'re "too busy" for deep self-work, relationships, or creative projects, no one — including you — can blame you for not pursuing them.', triggers: ['Fear of disappointing others', 'When quiet time would force self-reflection', 'When saying no would require explaining your real priorities'], evidence: ['Your calendar has no empty blocks for 3+ weeks', 'You\'ve cancelled personal commitments to honor professional ones 4 times this month'], antidote: 'Before saying yes, ask: "If I had to cancel something I already committed to, what would I cancel?" If the answer is "this new thing" — don\'t add it.' },
    { id: 'comfort-eating', name: 'Emotional Numbing', emoji: '🫠', frequency: 58, description: 'When uncomfortable emotions arise, you reach for numbness: scrolling, eating, drinking, shopping. Anything to avoid sitting with the feeling.', howItWorks: 'Your nervous system interprets emotional discomfort as physical danger. Numbing behaviors activate the dopamine system, providing instant relief. But the unprocessed emotion doesn\'t disappear — it goes underground and drives behavior you don\'t understand.', triggers: ['After conflict or rejection', 'When alone with no distractions', 'When you notice envy, shame, or inadequacy'], evidence: ['Screen time spikes on days with difficult conversations', 'You\'ve described "needing to decompress" after emotional situations but "decompressing" means numbing, not processing'], antidote: 'When you reach for the phone/snack/drink, pause 90 seconds. Name the emotion. Write it down. The urge to numb often dissolves once the feeling is acknowledged.' },
    { id: 'self-deprecation', name: 'Preemptive Self-Deprecation', emoji: '🎭', frequency: 64, description: 'You criticize yourself before anyone else can. By being the first to point out your flaws, you maintain the illusion of control. If you said it first, it can\'t hurt you.', howItWorks: 'Self-deprecating humor is a defense mechanism disguised as humility. It disarms potential critics by beating them to the punch. But repeated self-criticism becomes self-belief — you start to believe the jokes.', triggers: ['Before presenting work or ideas', 'When receiving compliments (you deflect immediately)', 'In new social situations where you feel evaluated'], evidence: ['Your reflections contain 3x more self-critical language than self-compassionate language', 'You\'ve described compliments as "making you uncomfortable" — this is a sign of deep unworthiness belief'], antidote: 'Next time you receive a compliment, say only "Thank you." No qualifier, no deflection. Sit with the discomfort. That discomfort is the wound healing.' },
    { id: 'relationship-testing', name: 'Relationship Testing', emoji: '💔', frequency: 47, description: 'You unconsciously test relationships to see if they\'ll survive. You create small conflicts, withdraw affection, or provoke reactions to see if the other person will stay.', howItWorks: 'Attachment anxiety drives this pattern. You believe love is conditional and temporary, so you test it constantly. If they stay through the test, you feel briefly secure. If they don\'t, you feel validated: "See? I knew they\'d leave."', triggers: ['When a relationship starts feeling "too good"', 'After moments of deep vulnerability', 'When you feel dependent on someone\'s affection'], evidence: ['Your relationship patterns show cycles of closeness followed by manufactured distance', 'You\'ve described feeling "relieved" after arguments — because the tension of waiting for the other shoe to drop is gone'], antidote: 'When you feel the urge to test, name it aloud to the other person: "I\'m feeling anxious and I want to push you away. I don\'t actually want that. Can you stay?"' },
];

export default function SelfSabotage() {
    const navigate = useNavigate();
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [interrupted, setInterrupted] = useState<Set<string>>(new Set());
    const [filter, setFilter] = useState<string>('all');

    const toggleInterrupted = (id: string) => {
        setInterrupted(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
    };

    const highFreq = PATTERNS.filter(p => p.frequency >= 65).length;
    const avgFreq = Math.round(PATTERNS.reduce((s, p) => s + p.frequency, 0) / PATTERNS.length);

    const filtered = filter === 'all' ? PATTERNS : filter === 'high' ? PATTERNS.filter(p => p.frequency >= 65) : PATTERNS.filter(p => p.frequency < 65);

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
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Self-Sabotage Patterns</h1>
                        <p className="text-xs text-white/20 mt-0.5">The invisible ways you undermine yourself</p>
                    </div>
                    <Target className="w-6 h-6 text-orange-400/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: Target, label: 'Patterns', value: String(PATTERNS.length), accent: 'text-orange-400' },
                        { icon: AlertTriangle, label: 'High Freq', value: String(highFreq), accent: 'text-rose-400' },
                        { icon: Zap, label: 'Avg Power', value: `${avgFreq}%`, accent: 'text-amber-400' },
                        { icon: CheckCircle2, label: 'Interrupted', value: `${interrupted.size}/${PATTERNS.length}`, accent: 'text-emerald-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Pattern Frequency Chart */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold mb-3">Pattern Frequency</p>
                    <div className="space-y-1.5">
                        {PATTERNS.map((p, i) => (
                            <div key={p.id} className="flex items-center gap-2">
                                <span className="text-xs w-5">{p.emoji}</span>
                                <span className="text-[10px] text-white/20 w-32 truncate">{p.name}</span>
                                <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden">
                                    <motion.div initial={{ width: 0 }} animate={{ width: `${p.frequency}%` }}
                                        transition={{ duration: 0.8, delay: 0.1 + i * 0.08 }}
                                        className="h-full rounded-full"
                                        style={{ backgroundColor: p.frequency >= 70 ? 'rgba(244,63,94,0.5)' : p.frequency >= 55 ? 'rgba(251,191,36,0.4)' : 'rgba(148,163,184,0.3)' }} />
                                </div>
                                <span className="text-[9px] text-white/20 w-9 text-right">{p.frequency}%</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Intro */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-orange-500/10 bg-orange-500/[0.02] p-5 mb-5">
                    <p className="text-sm text-white/30 leading-relaxed">
                        <span className="text-orange-300 font-medium">Self-sabotage isn't stupidity — it's protection.</span> Every pattern below once served a purpose: it kept you safe from rejection, failure, or vulnerability. The problem is that these strategies now prevent the very things you want most.
                    </p>
                </motion.div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-2 mb-5">
                    <Filter className="w-3.5 h-3.5 text-white/15 shrink-0" />
                    {[{ key: 'all', label: 'All' }, { key: 'high', label: 'High (≥65%)' }, { key: 'moderate', label: 'Moderate (<65%)' }].map(f => (
                        <button key={f.key} onClick={() => setFilter(f.key)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.15em] whitespace-nowrap transition-all ${filter === f.key ? 'bg-white/[0.05] text-white' : 'bg-white/[0.02] text-white/20'}`}>
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* Pattern Cards */}
                <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((pattern, i) => {
                            const expanded = expandedId === pattern.id;
                            const isInterrupted = interrupted.has(pattern.id);
                            return (
                                <motion.div key={pattern.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: 0.05 + i * 0.04 }}
                                    className={`rounded-2xl border overflow-hidden ${isInterrupted ? 'border-emerald-500/15 bg-emerald-500/[0.01]' : 'border-white/[0.04] bg-white/[0.015]'}`}>
                                    <button onClick={() => setExpandedId(expanded ? null : pattern.id)}
                                        className="w-full p-5 text-left hover:bg-white/[0.02] transition-colors flex items-center gap-4">
                                        <span className="text-2xl">{pattern.emoji}</span>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                                                <span className="text-sm font-medium text-white">{pattern.name}</span>
                                                <span className={`text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-0.5 rounded ${pattern.frequency >= 70 ? 'text-rose-400 bg-rose-500/10' : pattern.frequency >= 50 ? 'text-amber-400 bg-amber-500/10' : 'text-white/30 bg-white/[0.03]'}`}>
                                                    {pattern.frequency}% active
                                                </span>
                                                {isInterrupted && <span className="text-[8px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-bold uppercase">Interrupted</span>}
                                            </div>
                                            <p className="text-xs text-white/20 truncate">{pattern.description.slice(0, 100)}...</p>
                                        </div>
                                        <ChevronRight className={`w-5 h-5 text-white/15 shrink-0 transition-transform ${expanded ? 'rotate-90' : ''}`} />
                                    </button>

                                    <AnimatePresence>
                                        {expanded && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                                <div className="px-5 pb-5 border-t border-white/[0.04] pt-5 space-y-3">
                                                    <p className="text-sm text-white/40 leading-relaxed">{pattern.description}</p>

                                                    <div className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-4">
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <Zap className="w-3 h-3 text-amber-400" />
                                                            <p className="text-[9px] font-bold text-amber-400 uppercase tracking-[0.2em]">How It Works</p>
                                                        </div>
                                                        <p className="text-xs text-white/30 leading-relaxed">{pattern.howItWorks}</p>
                                                    </div>

                                                    <div className="rounded-xl bg-rose-500/[0.04] border border-rose-500/10 p-4">
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <AlertTriangle className="w-3 h-3 text-rose-400" />
                                                            <p className="text-[9px] font-bold text-rose-400 uppercase tracking-[0.2em]">Triggers</p>
                                                        </div>
                                                        {pattern.triggers.map((t, ti) => (
                                                            <p key={ti} className="text-xs text-white/30 flex items-start gap-1.5 mb-1">
                                                                <span className="w-1 h-1 rounded-full bg-rose-400/40 shrink-0 mt-1.5" />{t}
                                                            </p>
                                                        ))}
                                                    </div>

                                                    <div className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-4">
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <Eye className="w-3 h-3 text-white/30" />
                                                            <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.2em]">Evidence from Your Data</p>
                                                        </div>
                                                        {pattern.evidence.map((e, ei) => (
                                                            <p key={ei} className="text-xs text-white/20 flex items-start gap-1.5 mb-1">
                                                                <span className="w-1 h-1 rounded-full bg-white/10 shrink-0 mt-1.5" />{e}
                                                            </p>
                                                        ))}
                                                    </div>

                                                    <div className="rounded-xl bg-emerald-500/[0.04] border border-emerald-500/10 p-4">
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <Shield className="w-3 h-3 text-emerald-400" />
                                                            <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-[0.2em]">Antidote</p>
                                                        </div>
                                                        <p className="text-xs text-white/30 leading-relaxed">{pattern.antidote}</p>
                                                    </div>

                                                    <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                                                        onClick={(e) => { e.stopPropagation(); toggleInterrupted(pattern.id); }}
                                                        className={`w-full py-2 rounded-xl border text-[10px] font-medium flex items-center justify-center gap-1.5 transition-all ${isInterrupted ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400' : 'border-white/[0.04] bg-white/[0.02] text-white/20 hover:text-white'}`}>
                                                        <CheckCircle2 className="w-3 h-3" />
                                                        {isInterrupted ? 'Pattern Interrupted ✓' : 'Mark as Interrupted'}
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

                {/* Sabotage Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <TrendingUp className="w-3.5 h-3.5 text-orange-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Sabotage Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        Your strongest pattern — <span className="text-rose-300 font-medium">Strategic Procrastination ({PATTERNS[0].frequency}%)</span> — is rooted in perfectionism, not laziness.
                        Average pattern activity: <span className="text-white font-medium">{avgFreq}%</span>.
                        {interrupted.size > 0
                            ? <> You've interrupted <span className="text-emerald-300 font-medium">{interrupted.size} pattern{interrupted.size > 1 ? 's' : ''}</span>. Each interruption creates a new neural pathway — you're literally rewiring your brain.</>
                            : <> The first step to breaking a pattern is <span className="text-white font-medium">naming it while it's happening</span>. Awareness is the interrupt.</>
                        }
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

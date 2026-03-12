import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Moon, Eye, Flame, ChevronRight, Pen, Send, AlertTriangle, Filter, TrendingUp, Shield } from 'lucide-react';

interface ShadowTrait {
    id: string;
    name: string;
    description: string;
    trigger: string;
    integration: string;
    intensity: number;
    emoji: string;
    category: 'emotional' | 'behavioral' | 'relational';
}

const SHADOW_TRAITS: ShadowTrait[] = [
    { id: 'anger', name: 'Repressed Anger', description: 'You present as calm and composed, but resentment builds silently. You\'ve learned that anger is "bad," so you suppress it. But suppressed anger doesn\'t disappear — it leaks as passive-aggression, sarcasm, or sudden emotional outbursts.', trigger: 'When someone dismisses your effort, or when you feel unheard. The fury you feel is disproportionate to the event — that\'s the shadow speaking.', integration: 'Practice saying "I\'m angry about this" without justification. Anger isn\'t violence — it\'s information about your boundaries.', intensity: 72, emoji: '🌋', category: 'emotional' },
    { id: 'envy', name: 'Hidden Envy', description: 'You admire certain people intensely — their success, their confidence, their ease. But look closer: that admiration has teeth. Envy is a compass pointing to your unlived life.', trigger: 'Seeing someone accomplish what you secretly want but won\'t admit to yourself. You rationalize: "I didn\'t want that anyway."', integration: 'Name what you envy without shame. Write: "I envy ___ because I want ___ for myself." The naming dissolves the shadow.', intensity: 58, emoji: '🪞', category: 'emotional' },
    { id: 'people-pleasing', name: 'Compulsive People-Pleasing', description: 'You say yes when you mean no. You smile when you\'re hurting. You call it "being kind," but it\'s actually fear of rejection wearing a mask of generosity.', trigger: 'Any request where saying no might disappoint someone. The anxiety of potential disapproval is more real to you than your own exhaustion.', integration: 'Practice one honest "no" per week. Notice: the world doesn\'t end. People respect boundaries more than compliance.', intensity: 81, emoji: '🎭', category: 'relational' },
    { id: 'control', name: 'Need for Control', description: 'You plan obsessively. You have backup plans for backup plans. You call it "being responsible," but underneath is a deep terror of chaos — of things happening that you can\'t predict.', trigger: 'Uncertainty. Cancelled plans. Someone doing things "wrong" (meaning: differently from you). The tightness in your chest is your shadow.', integration: 'Deliberately leave one thing unplanned each day. Let someone else decide. Chaos isn\'t dangerous — your resistance to it is.', intensity: 67, emoji: '🕸️', category: 'behavioral' },
    { id: 'perfectionism', name: 'Toxic Perfectionism', description: 'You don\'t finish things because they\'re never good enough. You\'d rather not try than risk imperfection. This isn\'t high standards — it\'s fear of being seen as ordinary.', trigger: 'Any situation where your work will be judged. You procrastinate not from laziness, but from terror of mediocrity.', integration: 'Submit something intentionally imperfect. Write a bad draft. Send the email with a typo. Watch nothing terrible happen.', intensity: 74, emoji: '💎', category: 'behavioral' },
];

export default function ShadowWork() {
    const navigate = useNavigate();
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [journalOpen, setJournalOpen] = useState<string | null>(null);
    const [journalText, setJournalText] = useState('');
    const [saved, setSaved] = useState(false);
    const [filter, setFilter] = useState<string>('all');
    const [integrated, setIntegrated] = useState<Set<string>>(new Set());

    const handleSave = () => {
        if (!journalText.trim()) return;
        setSaved(true);
        setTimeout(() => setSaved(false), 2000);
    };

    const toggleIntegrated = (id: string) => {
        setIntegrated(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
    };

    const avgIntensity = Math.round(SHADOW_TRAITS.reduce((s, t) => s + t.intensity, 0) / SHADOW_TRAITS.length);
    const highIntensity = SHADOW_TRAITS.filter(t => t.intensity >= 70).length;

    const displayed = filter === 'all' ? SHADOW_TRAITS : filter === 'high' ? SHADOW_TRAITS.filter(t => t.intensity >= 70) : SHADOW_TRAITS.filter(t => t.category === filter);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-950/20 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-15%] right-[-10%] w-[40%] h-[40%] bg-rose-950/10 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Shadow Work</h1>
                        <p className="text-xs text-white/20 mt-0.5">Meeting the parts of yourself you've hidden</p>
                    </div>
                    <Moon className="w-6 h-6 text-purple-400/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: Moon, label: 'Shadows', value: String(SHADOW_TRAITS.length), accent: 'text-purple-400' },
                        { icon: AlertTriangle, label: 'High (≥70%)', value: String(highIntensity), accent: 'text-rose-400' },
                        { icon: TrendingUp, label: 'Avg Intensity', value: `${avgIntensity}%`, accent: 'text-amber-400' },
                        { icon: Shield, label: 'Integrated', value: `${integrated.size}/${SHADOW_TRAITS.length}`, accent: 'text-emerald-400' },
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
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold mb-3">Shadow Intensity</p>
                    <div className="space-y-1.5">
                        {SHADOW_TRAITS.map((t, i) => (
                            <div key={t.id} className="flex items-center gap-2">
                                <span className="text-xs w-5">{t.emoji}</span>
                                <span className="text-[10px] text-white/20 w-32 truncate">{t.name}</span>
                                <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden">
                                    <motion.div initial={{ width: 0 }} animate={{ width: `${t.intensity}%` }}
                                        transition={{ duration: 0.8, delay: 0.1 + i * 0.08 }}
                                        className="h-full rounded-full"
                                        style={{ backgroundColor: t.intensity >= 70 ? 'rgba(244,63,94,0.45)' : t.intensity >= 50 ? 'rgba(251,191,36,0.4)' : 'rgba(148,163,184,0.3)' }} />
                                </div>
                                <span className={`text-[9px] w-9 text-right ${t.intensity >= 70 ? 'text-rose-400' : 'text-amber-400/70'}`}>{t.intensity}%</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Jungian Intro */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-purple-500/10 bg-purple-500/[0.02] p-6 mb-6">
                    <p className="text-sm text-white/30 leading-relaxed">
                        <span className="text-purple-300 font-medium">Carl Jung called it "the shadow"</span> — the parts of yourself you reject, deny, or hide from conscious awareness.
                        Everyone has one. The traits below were detected from your reflection patterns. They are not flaws —
                        <span className="text-white font-medium"> they are unintegrated strengths</span> waiting to be reclaimed.
                    </p>
                    <p className="text-xs text-white/15 mt-3 italic">"One does not become enlightened by imagining figures of light, but by making the darkness conscious."</p>
                </motion.div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-2 mb-5 flex-wrap">
                    <Filter className="w-3.5 h-3.5 text-white/15 shrink-0" />
                    {[{ key: 'all', label: 'All' }, { key: 'high', label: 'High (≥70%)' }, { key: 'emotional', label: 'Emotional' }, { key: 'behavioral', label: 'Behavioral' }, { key: 'relational', label: 'Relational' }].map(f => (
                        <button key={f.key} onClick={() => setFilter(f.key)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.15em] whitespace-nowrap transition-all ${filter === f.key ? 'bg-white/[0.05] text-white' : 'bg-white/[0.02] text-white/20'}`}>
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* Shadow Traits */}
                <div className="space-y-4">
                    <AnimatePresence mode="popLayout">
                        {displayed.map((trait, i) => {
                            const expanded = expandedId === trait.id;
                            const journaling = journalOpen === trait.id;
                            const isIntegrated = integrated.has(trait.id);
                            return (
                                <motion.div key={trait.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: 0.05 + i * 0.06 }}
                                    className={`rounded-2xl border overflow-hidden ${isIntegrated ? 'border-emerald-500/15 bg-emerald-500/[0.01]' : 'border-white/[0.04] bg-white/[0.015]'}`}>
                                    <button onClick={() => { setExpandedId(expanded ? null : trait.id); setJournalOpen(null); }}
                                        className="w-full p-6 flex items-start gap-4 text-left hover:bg-white/[0.02] transition-colors">
                                        <span className="text-2xl mt-0.5">{trait.emoji}</span>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                                                <h3 className="text-base font-medium text-white">{trait.name}</h3>
                                                <span className={`text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-0.5 rounded ${trait.intensity >= 70 ? 'text-rose-400 bg-rose-500/10' : 'text-amber-400 bg-amber-500/10'}`}>{trait.intensity}% detected</span>
                                                <span className="text-[8px] text-white/15 bg-white/[0.03] px-1.5 py-0.5 rounded capitalize">{trait.category}</span>
                                                {isIntegrated && <span className="text-[8px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-bold uppercase">Integrated</span>}
                                            </div>
                                            <p className="text-xs text-white/20 line-clamp-2">{trait.description.slice(0, 120)}...</p>
                                        </div>
                                        <ChevronRight className={`w-5 h-5 text-white/15 transition-transform shrink-0 mt-1 ${expanded ? 'rotate-90' : ''}`} />
                                    </button>

                                    <AnimatePresence>
                                        {expanded && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                                <div className="px-6 pb-6 border-t border-white/[0.04] pt-5 space-y-5">
                                                    <p className="text-sm text-white/40 leading-relaxed">{trait.description}</p>

                                                    <div className="rounded-xl bg-amber-500/[0.04] border border-amber-500/10 p-4">
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                                                            <span className="text-[10px] font-bold text-amber-400 uppercase tracking-[0.2em]">Trigger Pattern</span>
                                                        </div>
                                                        <p className="text-xs text-white/30 leading-relaxed">{trait.trigger}</p>
                                                    </div>

                                                    <div className="rounded-xl bg-emerald-500/[0.04] border border-emerald-500/10 p-4">
                                                        <div className="flex items-center gap-2 mb-2">
                                                            <Flame className="w-3.5 h-3.5 text-emerald-400" />
                                                            <span className="text-[10px] font-bold text-emerald-400 uppercase tracking-[0.2em]">Integration Exercise</span>
                                                        </div>
                                                        <p className="text-xs text-white/30 leading-relaxed">{trait.integration}</p>
                                                    </div>

                                                    <div className="flex gap-3">
                                                        <button onClick={() => { setJournalOpen(journaling ? null : trait.id); setJournalText(''); setSaved(false); }}
                                                            className="flex items-center gap-2 text-xs text-indigo-400 hover:text-indigo-300 transition-colors">
                                                            <Pen className="w-3 h-3" /> {journaling ? 'Close Journal' : 'Write about this shadow'}
                                                        </button>
                                                        <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                                                            onClick={(e) => { e.stopPropagation(); toggleIntegrated(trait.id); }}
                                                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-[10px] font-medium transition-all ${isIntegrated ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400' : 'border-white/[0.04] bg-white/[0.02] text-white/20 hover:text-white'}`}>
                                                            <Shield className="w-3 h-3" />
                                                            {isIntegrated ? 'Integrated ✓' : 'Mark Integrated'}
                                                        </motion.button>
                                                    </div>

                                                    <AnimatePresence>
                                                        {journaling && (
                                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                                                exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                                                <textarea value={journalText} onChange={(e) => { setJournalText(e.target.value); setSaved(false); }}
                                                                    placeholder="Speak to your shadow honestly..."
                                                                    className="w-full bg-white/[0.02] border border-white/[0.04] rounded-xl p-4 text-white text-sm min-h-[100px] resize-none focus:outline-none focus:ring-1 focus:ring-purple-500/20 placeholder:text-white/15 transition-all duration-500" />
                                                                <div className="flex justify-end mt-2">
                                                                    <button onClick={handleSave} disabled={!journalText.trim()}
                                                                        className={`px-4 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all disabled:opacity-30 ${saved ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-white/[0.04] text-white border border-white/[0.05]'}`}>
                                                                        <Send className="w-3 h-3" /> {saved ? 'Saved ✓' : 'Save'}
                                                                    </button>
                                                                </div>
                                                            </motion.div>
                                                        )}
                                                    </AnimatePresence>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>

                {/* Shadow Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <TrendingUp className="w-3.5 h-3.5 text-purple-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Shadow Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        You have <span className="text-rose-300 font-medium">{highIntensity} high-intensity</span> shadows with an average detection of <span className="text-amber-300 font-medium">{avgIntensity}%</span>.
                        {integrated.size > 0
                            ? <> You've begun integrating <span className="text-emerald-300 font-medium">{integrated.size} shadow{integrated.size > 1 ? 's' : ''}</span>. <span className="text-white font-medium">Integration doesn't mean the shadow disappears — it means you can see it without being controlled by it.</span></>
                            : <> <span className="text-white font-medium">The shadow isn't the enemy — it's the teacher you've been refusing to meet.</span></>
                        }
                    </p>
                </motion.div>

                {/* Footer */}
                <div className="text-center py-10">
                    <Eye className="w-5 h-5 text-white/10 mx-auto mb-3" />
                    <p className="text-white/15 text-xs italic">"Everyone carries a shadow, and the less it is embodied in the individual's conscious life, the blacker and denser it is."</p>
                    <p className="text-white/10 text-[10px] mt-1">— Carl Jung, Psychology and Religion</p>
                </div>
            </div>
        </div>
    );
}

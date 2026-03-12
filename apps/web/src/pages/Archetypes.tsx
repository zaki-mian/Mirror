import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Crown, Shield, Star, ChevronRight, Sparkles, TrendingUp, Eye, Filter } from 'lucide-react';

interface Archetype {
    name: string;
    emoji: string;
    mythFigure: string;
    coreDrive: string;
    fear: string;
    gift: string;
    shadow: string;
    description: string;
    score: number;
    primary: boolean;
}

const ARCHETYPES: Archetype[] = [
    { name: 'The Seeker', emoji: '🧭', mythFigure: 'Odysseus', coreDrive: 'Freedom and self-discovery', fear: 'Being trapped or conforming', gift: 'Authenticity and ambition', shadow: 'Chronic dissatisfaction — always searching, never arriving', description: 'You are driven by an insatiable hunger to understand yourself and the world. You reject easy answers and comfortable numbness. Your journey IS the destination — but your shadow keeps you from ever feeling "home."', score: 87, primary: true },
    { name: 'The Caregiver', emoji: '🤲', mythFigure: 'Demeter', coreDrive: 'Protecting and nurturing others', fear: 'Selfishness and ingratitude', gift: 'Compassion and generosity', shadow: 'Martyrdom — giving until you\'re empty, then resenting those you gave to', description: 'You find meaning in service. Your instinct is to prioritize others\' needs — sometimes at the expense of your own boundaries. Your gift becomes your prison when giving replaces being.', score: 72, primary: false },
    { name: 'The Creator', emoji: '🎨', mythFigure: 'Hephaestus', coreDrive: 'Building something of lasting value', fear: 'Mediocrity and insignificance', gift: 'Imagination and vision', shadow: 'Perfectionism that paralyzes output — nothing is ever good enough', description: 'You see the world not as it is, but as it could be. This makes you a visionary — and also sometimes disconnected from reality. Your creations are extensions of your soul.', score: 65, primary: false },
    { name: 'The Sage', emoji: '📚', mythFigure: 'Athena', coreDrive: 'Understanding truth', fear: 'Being deceived or ignorant', gift: 'Wisdom and intelligence', shadow: 'Intellectualizing emotions to avoid feeling them', description: 'Knowledge is your security blanket. You believe that if you can understand something, you can control it. But life resists comprehension — and your shadow is the arrogance of thinking you\'ve figured it out.', score: 78, primary: false },
    { name: 'The Rebel', emoji: '🔥', mythFigure: 'Prometheus', coreDrive: 'Revolution and transformation', fear: 'Powerlessness and irrelevance', gift: 'Radical honesty and courage', shadow: 'Destruction without construction — tearing things down with nothing to replace them', description: 'You see broken systems and feel compelled to challenge them. Your energy is magnetic but exhausting. Your shadow: sometimes you rebel not because the system is wrong, but because submission feels like death.', score: 58, primary: false },
    { name: 'The Lover', emoji: '❤️', mythFigure: 'Aphrodite', coreDrive: 'Intimacy and experience', fear: 'Being unloved or unwanted', gift: 'Passion and commitment', shadow: 'Losing yourself in others — your identity fused with your relationships', description: 'You feel everything deeply. Connection isn\'t a want — it\'s a need. Your gift is the depth of your love; your shadow is the fear that without love, you don\'t exist.', score: 70, primary: false },
];

export default function ArchetypesPage() {
    const navigate = useNavigate();
    const [expandedIdx, setExpandedIdx] = useState<number | null>(null);
    const [shadowAcked, setShadowAcked] = useState<Set<number>>(new Set());
    const [filter, setFilter] = useState<string>('all');

    const toggleShadow = (idx: number) => {
        setShadowAcked(prev => { const n = new Set(prev); n.has(idx) ? n.delete(idx) : n.add(idx); return n; });
    };

    const primary = ARCHETYPES.find(a => a.primary)!;
    const sorted = [...ARCHETYPES].sort((a, b) => b.score - a.score);
    const avgScore = Math.round(ARCHETYPES.reduce((s, a) => s + a.score, 0) / ARCHETYPES.length);
    const dominant = sorted[0];

    const displayed = filter === 'all' ? sorted : filter === 'strong' ? sorted.filter(a => a.score >= 70) : sorted.filter(a => a.score < 70);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-amber-950/12 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Soul Archetypes</h1>
                        <p className="text-xs text-white/20 mt-0.5">The mythological patterns living through you</p>
                    </div>
                    <Crown className="w-6 h-6 text-amber-400/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: Crown, label: 'Archetypes', value: String(ARCHETYPES.length), accent: 'text-amber-400' },
                        { icon: Star, label: 'Dominant', value: `${dominant.score}%`, accent: 'text-indigo-400' },
                        { icon: TrendingUp, label: 'Avg Score', value: `${avgScore}%`, accent: 'text-white/40' },
                        { icon: Eye, label: 'Shadows', value: `${shadowAcked.size}/${ARCHETYPES.length}`, accent: 'text-rose-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Archetype Spectrum Chart */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold mb-3">Archetype Strength</p>
                    <div className="space-y-1.5">
                        {sorted.map((a, i) => (
                            <div key={a.name} className="flex items-center gap-2">
                                <span className="text-xs w-5">{a.emoji}</span>
                                <span className="text-[10px] text-white/20 w-24 truncate">{a.name}</span>
                                <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden">
                                    <motion.div initial={{ width: 0 }} animate={{ width: `${a.score}%` }}
                                        transition={{ duration: 0.8, delay: 0.1 + i * 0.08 }}
                                        className="h-full rounded-full"
                                        style={{ backgroundColor: a.primary ? 'rgba(251,191,36,0.5)' : a.score >= 70 ? 'rgba(129,140,248,0.4)' : 'rgba(148,163,184,0.3)' }} />
                                </div>
                                <span className="text-[9px] text-white/20 w-9 text-right">{a.score}%</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Primary Archetype Hero */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-[2rem] border border-amber-500/15 bg-amber-500/[0.02] p-8 mb-6 text-center">
                    <span className="text-5xl block mb-4">{primary.emoji}</span>
                    <p className="text-xs text-amber-400 font-bold uppercase tracking-[0.2em] mb-1">Your Primary Archetype</p>
                    <h2 className="text-2xl font-light text-white mb-2">{primary.name}</h2>
                    <p className="text-xs text-white/15 mb-4">Mythological parallel: <span className="text-amber-300">{primary.mythFigure}</span></p>
                    <p className="text-sm text-white/30 leading-relaxed max-w-lg mx-auto">{primary.description}</p>

                    <div className="grid grid-cols-2 gap-3 mt-6 max-w-md mx-auto">
                        <div className="rounded-xl bg-emerald-500/[0.04] border border-emerald-500/10 p-3">
                            <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-[0.2em] mb-1">Gift</p>
                            <p className="text-xs text-white/30">{primary.gift}</p>
                        </div>
                        <div className="rounded-xl bg-rose-500/[0.04] border border-rose-500/10 p-3">
                            <p className="text-[9px] font-bold text-rose-400 uppercase tracking-[0.2em] mb-1">Shadow</p>
                            <p className="text-xs text-white/30">{primary.shadow}</p>
                        </div>
                        <div className="rounded-xl bg-indigo-500/[0.04] border border-indigo-500/10 p-3">
                            <p className="text-[9px] font-bold text-indigo-400 uppercase tracking-[0.2em] mb-1">Core Drive</p>
                            <p className="text-xs text-white/30">{primary.coreDrive}</p>
                        </div>
                        <div className="rounded-xl bg-amber-500/[0.04] border border-amber-500/10 p-3">
                            <p className="text-[9px] font-bold text-amber-400 uppercase tracking-[0.2em] mb-1">Deepest Fear</p>
                            <p className="text-xs text-white/30">{primary.fear}</p>
                        </div>
                    </div>
                </motion.div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-2 mb-4">
                    <Filter className="w-3.5 h-3.5 text-white/15 shrink-0" />
                    {[{ key: 'all', label: 'All' }, { key: 'strong', label: 'Strong (≥70%)' }, { key: 'latent', label: 'Latent (<70%)' }].map(f => (
                        <button key={f.key} onClick={() => setFilter(f.key)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.15em] whitespace-nowrap transition-all ${filter === f.key ? 'bg-white/[0.05] text-white' : 'bg-white/[0.02] text-white/20'}`}>
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* All Archetypes */}
                <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-4 px-1 flex items-center gap-2">
                    <Sparkles className="w-3.5 h-3.5" /> Your Archetype Spectrum
                </h3>
                <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                        {displayed.map((arch, i) => {
                            const realIdx = ARCHETYPES.indexOf(arch);
                            const expanded = expandedIdx === realIdx;
                            const shadowDone = shadowAcked.has(realIdx);
                            return (
                                <motion.div key={arch.name} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: 0.05 + i * 0.05 }}
                                    className={`rounded-2xl border overflow-hidden ${arch.primary ? 'border-amber-500/15 bg-amber-500/[0.02]' : shadowDone ? 'border-rose-500/10 bg-rose-500/[0.01]' : 'border-white/[0.04] bg-white/[0.015]'}`}>
                                    <button onClick={() => setExpandedIdx(expanded ? null : realIdx)}
                                        className="w-full p-5 flex items-center gap-4 text-left hover:bg-white/[0.02] transition-colors">
                                        <span className="text-2xl">{arch.emoji}</span>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-0.5">
                                                <span className="text-sm font-medium text-white">{arch.name}</span>
                                                {arch.primary && <Star className="w-3 h-3 text-amber-400" />}
                                                {shadowDone && <span className="text-[8px] text-rose-400 bg-rose-500/10 px-1.5 py-0.5 rounded font-bold uppercase">Shadow Seen</span>}
                                            </div>
                                            <p className="text-xs text-white/20">{arch.coreDrive}</p>
                                        </div>
                                        <div className="w-16 text-right">
                                            <span className="text-lg font-light text-white">{arch.score}%</span>
                                        </div>
                                        <ChevronRight className={`w-4 h-4 text-white/15 shrink-0 transition-transform ${expanded ? 'rotate-90' : ''}`} />
                                    </button>
                                    <AnimatePresence>
                                        {expanded && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                                <div className="px-5 pb-5 border-t border-white/[0.04] pt-4 space-y-3">
                                                    <p className="text-sm text-white/40 leading-relaxed">{arch.description}</p>
                                                    <div className="grid grid-cols-2 gap-2">
                                                        <div className="rounded-lg bg-white/[0.02] p-3">
                                                            <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.15em] mb-0.5">Myth</p>
                                                            <p className="text-xs text-white/30">{arch.mythFigure}</p>
                                                        </div>
                                                        <div className="rounded-lg bg-white/[0.02] p-3">
                                                            <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.15em] mb-0.5">Fear</p>
                                                            <p className="text-xs text-white/30">{arch.fear}</p>
                                                        </div>
                                                    </div>
                                                    <div className="rounded-xl bg-rose-500/[0.04] border border-rose-500/10 p-3">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <Shield className="w-3 h-3 text-rose-400" />
                                                            <p className="text-[9px] font-bold text-rose-400 uppercase tracking-[0.15em]">Shadow Side</p>
                                                        </div>
                                                        <p className="text-xs text-white/30">{arch.shadow}</p>
                                                    </div>
                                                    <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                                                        onClick={(e) => { e.stopPropagation(); toggleShadow(realIdx); }}
                                                        className={`w-full py-2 rounded-xl border text-[10px] font-medium flex items-center justify-center gap-1.5 transition-all ${shadowDone ? 'border-rose-500/20 bg-rose-500/10 text-rose-400' : 'border-white/[0.04] bg-white/[0.02] text-white/20 hover:text-white'}`}>
                                                        <Eye className="w-3 h-3" />
                                                        {shadowDone ? 'Shadow Acknowledged ✓' : 'Acknowledge Shadow'}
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

                {/* Archetype Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <TrendingUp className="w-3.5 h-3.5 text-amber-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Archetype Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        Your dominant archetype is <span className="text-amber-300 font-medium">{dominant.name} ({dominant.score}%)</span>, channeling the spirit of <span className="text-white font-medium">{dominant.mythFigure}</span>.
                        {shadowAcked.size > 0
                            ? <> You've confronted <span className="text-rose-300 font-medium">{shadowAcked.size} shadow{shadowAcked.size > 1 ? 's' : ''}</span>. <span className="text-white font-medium">Integration — not elimination — is the goal.</span> Your shadow is your gift, inverted.</>
                            : <> Every archetype has a shadow. <span className="text-white font-medium">The gift and the shadow are two sides of the same coin.</span></>
                        }
                    </p>
                </motion.div>

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                    className="text-center py-10">
                    <p className="text-white/20 text-sm italic">"The meeting with oneself is, at first, the meeting with one's own shadow."</p>
                    <p className="text-white/10 text-xs mt-1">— Carl Jung, Archetypes and the Collective Unconscious</p>
                </motion.div>
            </div>
        </div>
    );
}

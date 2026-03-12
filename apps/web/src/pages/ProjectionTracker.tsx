import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Glasses, ChevronRight, Eye, AlertTriangle, Shield, TrendingUp, CheckCircle2, Zap } from 'lucide-react';

interface Projection {
    id: string;
    label: string;
    emoji: string;
    frequency: number;
    whatYouSee: string;
    whatYouProject: string;
    theOwnedTruth: string;
    evidence: string;
    integration: string;
}

const PROJECTIONS: Projection[] = [
    { id: 'judgment', label: 'Judging Others\' Laziness', emoji: '😒', frequency: 78, whatYouSee: 'People who "waste time," aren\'t ambitious enough, or seem to coast through life without urgency.', whatYouProject: 'Your own exhaustion with constant productivity. You judge their laziness because you secretly want permission to rest — but your inner Perfectionist won\'t allow it.', theOwnedTruth: 'You\'re not angry at their laziness. You\'re envious of it. They\'ve given themselves permission you won\'t give yourself.', evidence: 'Your strongest reactions to "lazy" people correlate with your most exhausted periods. The judgment intensifies when you\'re running on fumes.', integration: 'Next time you judge someone for resting, ask: "What would happen if I rested too?" The answer reveals what the projection is protecting you from.' },
    { id: 'attention', label: 'Criticizing Attention-Seeking', emoji: '🎪', frequency: 65, whatYouSee: 'People who post excessively on social media, monopolize conversations, or seem desperate for validation.', whatYouProject: 'Your own unmet need for recognition. You learned that wanting attention was "needy," so you suppressed it. Now you criticize it in others.', theOwnedTruth: 'You want to be seen too. But asking for attention conflicts with your self-sufficient identity. So you perform not needing it while secretly craving it.', evidence: 'You spend significant time curating your own social media posts despite claiming not to care. The "I don\'t need attention" narrative is itself a form of attention management.', integration: 'Allow yourself to want recognition explicitly. Say: "I did something I\'m proud of and I want you to see it." Notice how the judgment of others softens when you stop judging this need in yourself.' },
    { id: 'emotional', label: 'Discomfort with Others\' Emotions', emoji: '😬', frequency: 72, whatYouSee: 'People who cry openly, express anger freely, or display "excessive" emotion in public.', whatYouProject: 'Your own emotional suppression. Their freedom with feelings threatens the emotional control you\'ve built your identity around.', theOwnedTruth: 'You don\'t think they\'re weak — you think if you expressed that freely, YOU would be weak. Their openness mirrors the permission you\'ve denied yourself.', evidence: 'Your discomfort is proportional to the emotion displayed. You\'re fine with others\' happiness but flinch at their sadness or anger — the exact emotions you suppress most.', integration: 'Practice expressing ONE emotion per day without filtering it. Anger, sadness, joy — let it exist in its raw form. The discomfort with others\' emotions will decrease as your own emotional range expands.' },
    { id: 'selfishness', label: 'Accusing Others of Selfishness', emoji: '🪞', frequency: 58, whatYouSee: 'People who set firm boundaries, say no, prioritize themselves, or refuse to sacrifice for others.', whatYouProject: 'Your own guilt about having needs. Your Caregiver archetype has labeled self-prioritization as selfish — so when others do it healthily, it activates your shame.', theOwnedTruth: 'What you\'re calling "selfish" in them is actually healthy boundary-setting — the exact skill your Boundary Map shows you lack.', evidence: 'The people you label "selfish" often have the healthiest boundaries in your life. Your resentment of their boundaries mirrors your own inability to set them.', integration: 'Replace "they\'re selfish" with "they\'re modeling something I haven\'t learned yet." Their boundary-setting is a classroom, not a crime.' },
    { id: 'inauthenticity', label: 'Spotting "Fake" People', emoji: '🎭', frequency: 62, whatYouSee: 'People who seem performative, inauthentic, or like they\'re "wearing a mask" in social situations.', whatYouProject: 'Your own social performance. You\'re hyper-aware of inauthenticity in others because you\'re hyper-aware of it in yourself.', theOwnedTruth: 'Your ability to detect masks is a superpower — but it\'s powered by your intimate knowledge of your own masks. You know what performance looks like because you do it too.', evidence: 'Your Truth Mirror score shows a 23% gap between public and private self. The detection of others\' performance is actually projection of your own.', integration: 'Instead of spotting others\' masks, ask: "What mask am I wearing right now?" Projection dissolves when awareness turns inward.' },
];

export default function ProjectionTracker() {
    const navigate = useNavigate();
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [integratedIds, setIntegratedIds] = useState<Set<string>>(new Set());

    const avgFrequency = Math.round(PROJECTIONS.reduce((s, p) => s + p.frequency, 0) / PROJECTIONS.length);
    const highFreq = PROJECTIONS.filter(p => p.frequency >= 70).length;
    const integratedCount = integratedIds.size;

    const toggleIntegrated = (id: string) => {
        setIntegratedIds(prev => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-fuchsia-950/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-15%] left-[-5%] w-[30%] h-[30%] bg-purple-950/8 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Projection Tracker</h1>
                        <p className="text-xs text-white/20 mt-0.5">What you judge in others reveals what you hide from yourself</p>
                    </div>
                    <Glasses className="w-6 h-6 text-fuchsia-400/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: Eye, label: 'Tracked', value: String(PROJECTIONS.length), accent: 'text-fuchsia-400' },
                        { icon: AlertTriangle, label: 'High Freq', value: String(highFreq), accent: 'text-rose-400' },
                        { icon: TrendingUp, label: 'Avg Freq', value: `${avgFrequency}%`, accent: 'text-amber-400' },
                        { icon: CheckCircle2, label: 'Integrated', value: `${integratedCount}/${PROJECTIONS.length}`, accent: 'text-emerald-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Frequency Chart */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                    className="mb-6 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] mb-3 font-bold">Projection Frequency Chart</p>
                    <div className="space-y-2">
                        {PROJECTIONS.map((proj, i) => (
                            <div key={proj.id} className="flex items-center gap-3">
                                <span className="text-sm w-5 text-center">{proj.emoji}</span>
                                <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${proj.frequency}%` }}
                                        transition={{ duration: 0.8, delay: 0.15 + i * 0.05 }}
                                        className={`h-full rounded-full ${proj.frequency >= 70
                                            ? 'bg-gradient-to-r from-fuchsia-500/60 to-rose-500/40'
                                            : 'bg-gradient-to-r from-white/20 to-white/10'
                                            }`}
                                    />
                                </div>
                                <span className="text-[10px] text-white/20 w-8 text-right font-mono">{proj.frequency}%</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Quote */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-fuchsia-500/10 bg-fuchsia-500/[0.02] p-6 mb-6">
                    <p className="text-sm text-white/30 leading-relaxed">
                        <span className="text-fuchsia-300 font-medium">Carl Jung: "Everything that irritates us about others can lead us to an understanding of ourselves."</span> Projection is seeing your own disowned qualities in other people — then judging them for it.
                    </p>
                </motion.div>

                {/* Projections */}
                <div className="space-y-4">
                    {PROJECTIONS.map((proj, i) => {
                        const expanded = expandedId === proj.id;
                        const integrated = integratedIds.has(proj.id);
                        return (
                            <motion.div key={proj.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + i * 0.05 }}
                                className={`rounded-2xl border overflow-hidden transition-colors ${integrated ? 'border-emerald-500/15 bg-emerald-500/[0.01]' : 'border-white/[0.04] bg-white/[0.015]'}`}>
                                <button onClick={() => setExpandedId(expanded ? null : proj.id)}
                                    className="w-full p-6 text-left hover:bg-white/[0.02] transition-colors flex items-center gap-4">
                                    <span className="text-2xl">{proj.emoji}</span>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-0.5">
                                            <span className="text-sm font-medium text-white">{proj.label}</span>
                                            <span className={`text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-0.5 rounded ${proj.frequency >= 70 ? 'text-fuchsia-400 bg-fuchsia-500/10' : 'text-white/30 bg-white/[0.03]'}`}>
                                                {proj.frequency}%
                                            </span>
                                            {integrated && (
                                                <span className="text-[8px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-bold uppercase tracking-wider">
                                                    Integrated
                                                </span>
                                            )}
                                        </div>
                                    </div>
                                    <ChevronRight className={`w-5 h-5 text-white/15 shrink-0 transition-transform ${expanded ? 'rotate-90' : ''}`} />
                                </button>
                                <AnimatePresence>
                                    {expanded && (
                                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                            <div className="px-6 pb-6 border-t border-white/[0.04] pt-5 space-y-3">
                                                <div className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-4">
                                                    <div className="flex items-center gap-2 mb-1"><Eye className="w-3 h-3 text-white/30" /><p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.2em]">What You See</p></div>
                                                    <p className="text-xs text-white/30 leading-relaxed">{proj.whatYouSee}</p>
                                                </div>
                                                <div className="rounded-xl bg-fuchsia-500/[0.04] border border-fuchsia-500/10 p-4">
                                                    <div className="flex items-center gap-2 mb-1"><AlertTriangle className="w-3 h-3 text-fuchsia-400" /><p className="text-[9px] font-bold text-fuchsia-400 uppercase tracking-[0.2em]">What You're Actually Projecting</p></div>
                                                    <p className="text-xs text-white/30 leading-relaxed">{proj.whatYouProject}</p>
                                                </div>
                                                <div className="rounded-xl bg-amber-500/[0.04] border border-amber-500/10 p-4">
                                                    <p className="text-[9px] font-bold text-amber-400 uppercase tracking-[0.2em] mb-1">The Owned Truth</p>
                                                    <p className="text-sm text-white/40 leading-relaxed italic">{proj.theOwnedTruth}</p>
                                                </div>
                                                <div className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-4">
                                                    <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.15em] mb-1">Evidence</p>
                                                    <p className="text-[10px] text-white/20 leading-relaxed">{proj.evidence}</p>
                                                </div>
                                                <div className="rounded-xl bg-emerald-500/[0.04] border border-emerald-500/10 p-4">
                                                    <div className="flex items-center gap-2 mb-1"><Shield className="w-3 h-3 text-emerald-400" /><p className="text-[9px] font-bold text-emerald-400 uppercase tracking-[0.2em]">Integration Practice</p></div>
                                                    <p className="text-xs text-white/30 leading-relaxed">{proj.integration}</p>
                                                </div>
                                                {/* Integration toggle */}
                                                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.95 }}
                                                    onClick={(e) => { e.stopPropagation(); toggleIntegrated(proj.id); }}
                                                    className={`w-full py-2.5 rounded-xl border text-xs font-medium flex items-center justify-center gap-2 transition-all ${integrated
                                                        ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400'
                                                        : 'border-white/[0.04] bg-white/[0.02] text-white/30 hover:text-white'
                                                        }`}>
                                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                                    {integrated ? 'Integration In Progress ✓' : 'Mark as Working On Integration'}
                                                </motion.button>
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Awareness Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <Zap className="w-3.5 h-3.5 text-fuchsia-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Projection Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        Your highest-frequency projections (<span className="text-fuchsia-300 font-medium">Laziness: 78%</span>, <span className="text-fuchsia-300 font-medium">Emotions: 72%</span>) both relate to
                        <span className="text-fuchsia-300 font-medium"> permission</span> — giving yourself permission to rest and permission to feel.
                        This aligns with your Core Belief: "I must earn love through performance."
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

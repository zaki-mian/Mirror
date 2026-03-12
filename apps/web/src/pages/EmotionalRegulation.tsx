import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Waves, ChevronRight, Clock, Zap, CheckCircle2, Shield, Brain, Users, Eye } from 'lucide-react';

interface RegulationSkill {
    id: string;
    name: string;
    emoji: string;
    category: 'distress-tolerance' | 'emotion-regulation' | 'interpersonal' | 'mindfulness';
    timeNeeded: string;
    bestFor: string[];
    steps: string[];
    whyItWorks: string;
}

const SKILLS: RegulationSkill[] = [
    { id: 'tipp', name: 'TIPP Protocol', emoji: '🧊', category: 'distress-tolerance', timeNeeded: '5-10 min', bestFor: ['Panic attacks', 'Overwhelming anger', 'Acute emotional flooding'], steps: ['Temperature: Splash cold water on face or hold ice cubes — activates dive reflex', 'Intense exercise: 20 jumping jacks or sprint up stairs — burns off adrenaline', 'Paced breathing: Inhale 4 counts, exhale 8 counts — activates parasympathetic system', 'Paired muscle relaxation: Tense each muscle group for 5 seconds, then release'], whyItWorks: 'TIPP changes your body chemistry in under 5 minutes. The cold activates the vagus nerve, exercise metabolizes stress hormones, slow breathing switches from sympathetic to parasympathetic.' },
    { id: 'rain', name: 'RAIN Meditation', emoji: '🌧️', category: 'mindfulness', timeNeeded: '10-15 min', bestFor: ['Shame spirals', 'Self-judgment', 'Emotional avoidance'], steps: ['Recognize: Name what you\'re feeling — "I notice shame arising"', 'Allow: Let it exist without pushing it away — "This is here right now"', 'Investigate: Where do you feel it in your body? What triggered it?', 'Non-identification: "I am not this feeling. I am the one noticing it"'], whyItWorks: 'RAIN creates space between you and your emotion. Instead of "I AM angry," it becomes "I NOTICE anger." This shift from identification to observation is the difference between being overwhelmed and being aware.' },
    { id: 'opposite', name: 'Opposite Action', emoji: '🔄', category: 'emotion-regulation', timeNeeded: '15-30 min', bestFor: ['Depression withdrawal', 'Anxiety avoidance', 'Anger escalation'], steps: ['Identify the emotion and what it\'s urging you to do', 'Ask: "Is this urge justified by the facts?"', 'If unjustified: Do the exact opposite of what the emotion demands', 'Commit fully — half-opposite doesn\'t work'], whyItWorks: 'Emotions carry action urges: fear says run, anger says attack, sadness says withdraw. Acting opposite literally rewires the emotional response. This is exposure therapy in a nutshell.' },
    { id: 'dear', name: 'DEAR MAN Script', emoji: '📋', category: 'interpersonal', timeNeeded: '5 min prep', bestFor: ['Asking for what you need', 'Setting boundaries', 'Difficult conversations'], steps: ['Describe: State the facts objectively — no interpretations', 'Express: Share how you feel using "I" statements', 'Assert: State clearly what you need or want', 'Reinforce: Explain why this benefits both of you', 'Stay Mindful: Don\'t get sidetracked. Repeat your assertion if needed', 'Appear confident: Posture and eye contact matter', 'Negotiate: Be willing to give to get — flexibility isn\'t weakness'], whyItWorks: 'Most interpersonal failures happen because people either can\'t articulate what they need, or articulate it poorly. DEAR MAN structures communication so needs are clear and delivery is respectful.' },
    { id: 'window', name: 'Window of Tolerance Check', emoji: '📊', category: 'mindfulness', timeNeeded: '2 min', bestFor: ['Real-time emotional tracking', 'Preventing overwhelm', 'Knowing when to pause'], steps: ['Ask: "Am I currently within my window of tolerance?"', 'Above window (hyperarousal): Racing thoughts, anxiety → Use grounding', 'Below window (hypoarousal): Numbness, disconnection → Use activation', 'Inside window: You have access to logic AND emotion — stay here'], whyItWorks: 'Dan Siegel\'s Window of Tolerance model shows we can only process when in our optimal zone. Too activated = panic. Too deactivated = shutdown. Recognizing WHERE you are determines WHAT skill to use.' },
    { id: 'self-soothe', name: 'Five Senses Self-Soothing', emoji: '🕯️', category: 'distress-tolerance', timeNeeded: '10-20 min', bestFor: ['After a triggering event', 'Nighttime anxiety', 'Emotional exhaustion'], steps: ['Sight: Light a candle, look at nature, watch something beautiful', 'Sound: Listen to calming music, nature sounds, or white noise', 'Smell: Use essential oils, light incense, or breathe fresh air', 'Taste: Make tea slowly, eat chocolate mindfully, sip warm broth', 'Touch: Wrap in a soft blanket, take a warm shower, hold something comforting'], whyItWorks: 'Sensory input bypasses the cognitive system entirely. When your thinking brain is overwhelmed, your sensory brain can still be soothed. This isn\'t avoidance — it\'s stabilization.' },
];

const CATEGORY_CONFIG = {
    'distress-tolerance': { label: 'Distress Tolerance', color: 'text-rose-400', bg: 'bg-rose-500/10', icon: Shield },
    'emotion-regulation': { label: 'Emotion Regulation', color: 'text-indigo-400', bg: 'bg-indigo-500/10', icon: Brain },
    'interpersonal': { label: 'Interpersonal', color: 'text-cyan-400', bg: 'bg-cyan-500/10', icon: Users },
    'mindfulness': { label: 'Mindfulness', color: 'text-emerald-400', bg: 'bg-emerald-500/10', icon: Eye },
};

type FilterKey = 'all' | 'distress-tolerance' | 'emotion-regulation' | 'interpersonal' | 'mindfulness';

export default function EmotionalRegulation() {
    const navigate = useNavigate();
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [filter, setFilter] = useState<FilterKey>('all');
    const [practicedIds, setPracticedIds] = useState<Set<string>>(new Set());

    const togglePracticed = (id: string) => {
        setPracticedIds(prev => { const n = new Set(prev); n.has(id) ? n.delete(id) : n.add(id); return n; });
    };

    const filteredSkills = filter === 'all' ? SKILLS : SKILLS.filter(s => s.category === filter);
    const catCounts = Object.keys(CATEGORY_CONFIG).reduce((acc, k) => {
        acc[k] = SKILLS.filter(s => s.category === k).length; return acc;
    }, {} as Record<string, number>);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-950/10 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Regulation Toolkit</h1>
                        <p className="text-xs text-white/20 mt-0.5">Evidence-based skills for when emotions become unmanageable</p>
                    </div>
                    <Waves className="w-6 h-6 text-indigo-400/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: Brain, label: 'Skills', value: String(SKILLS.length), accent: 'text-indigo-400' },
                        { icon: Shield, label: 'Categories', value: String(Object.keys(CATEGORY_CONFIG).length), accent: 'text-rose-400' },
                        { icon: CheckCircle2, label: 'Practiced', value: String(practicedIds.size), accent: 'text-emerald-400' },
                        { icon: Zap, label: 'Mastery', value: `${Math.round((practicedIds.size / SKILLS.length) * 100)}%`, accent: 'text-amber-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* DBT Intro */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-indigo-500/10 bg-indigo-500/[0.02] p-6 mb-5">
                    <p className="text-sm text-white/30 leading-relaxed">
                        <span className="text-indigo-300 font-medium">From Dialectical Behavior Therapy (DBT).</span> Neurologically validated techniques for changing your body's emotional response in real time.
                    </p>
                </motion.div>

                {/* Category Distribution */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
                    className="mb-5 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold mb-3">Skill Distribution</p>
                    <div className="flex gap-1 h-3 rounded-full overflow-hidden">
                        {Object.entries(CATEGORY_CONFIG).map(([key, cfg]) => (
                            <motion.div key={key} initial={{ width: 0 }} animate={{ width: `${(catCounts[key] / SKILLS.length) * 100}%` }}
                                transition={{ duration: 0.8, delay: 0.2 }}
                                className={`h-full ${cfg.bg}`} />
                        ))}
                    </div>
                    <div className="flex gap-4 mt-2">
                        {Object.entries(CATEGORY_CONFIG).map(([key, cfg]) => (
                            <span key={key} className={`text-[9px] ${cfg.color}`}>{cfg.label} {catCounts[key]}</span>
                        ))}
                    </div>
                </motion.div>

                {/* Filter Tabs */}
                <div className="flex gap-2 flex-wrap mb-5">
                    {[{ key: 'all' as FilterKey, label: 'All' }, ...Object.entries(CATEGORY_CONFIG).map(([k, v]) => ({ key: k as FilterKey, label: v.label }))].map(f => (
                        <button key={f.key} onClick={() => setFilter(f.key)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-medium transition-all ${filter === f.key ? 'bg-white/[0.1] text-white border border-white/[0.1]' : 'bg-white/[0.02] text-white/20 border border-white/[0.04]'}`}>
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* Skills */}
                <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                        {filteredSkills.map((skill, i) => {
                            const expanded = expandedId === skill.id;
                            const config = CATEGORY_CONFIG[skill.category];
                            const isPracticed = practicedIds.has(skill.id);
                            return (
                                <motion.div key={skill.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: 0.05 + i * 0.03 }}
                                    className={`rounded-2xl border overflow-hidden ${isPracticed ? 'border-emerald-500/15 bg-emerald-500/[0.01]' : 'border-white/[0.04] bg-white/[0.015]'}`}>
                                    <button onClick={() => setExpandedId(expanded ? null : skill.id)}
                                        className="w-full p-5 text-left hover:bg-white/[0.02] transition-colors flex items-center gap-4">
                                        <span className="text-2xl">{skill.emoji}</span>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                                                <span className="text-sm font-medium text-white">{skill.name}</span>
                                                <span className={`text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-0.5 rounded ${config.color} ${config.bg}`}>{config.label}</span>
                                                {isPracticed && <span className="text-[8px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-bold uppercase">Practiced</span>}
                                            </div>
                                            <div className="flex items-center gap-2">
                                                <Clock className="w-2.5 h-2.5 text-white/15" />
                                                <span className="text-[10px] text-white/15">{skill.timeNeeded}</span>
                                            </div>
                                        </div>
                                        <ChevronRight className={`w-5 h-5 text-white/15 shrink-0 transition-transform ${expanded ? 'rotate-90' : ''}`} />
                                    </button>
                                    {expanded && (
                                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} className="overflow-hidden">
                                            <div className="px-5 pb-5 border-t border-white/[0.04] pt-4 space-y-3">
                                                <div className="flex flex-wrap gap-1.5">
                                                    {skill.bestFor.map(b => (
                                                        <span key={b} className="text-[9px] px-2 py-0.5 rounded bg-white/[0.03] text-white/30">{b}</span>
                                                    ))}
                                                </div>
                                                <div className="space-y-2">
                                                    {skill.steps.map((step, si) => (
                                                        <div key={si} className="flex items-start gap-3 rounded-lg bg-white/[0.02] border border-white/[0.04] p-3">
                                                            <span className="text-[10px] font-bold text-indigo-400 bg-indigo-500/10 w-5 h-5 rounded-full flex items-center justify-center shrink-0">{si + 1}</span>
                                                            <p className="text-xs text-white/30 leading-relaxed">{step}</p>
                                                        </div>
                                                    ))}
                                                </div>
                                                <div className="rounded-xl bg-emerald-500/[0.04] border border-emerald-500/10 p-4">
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <Zap className="w-3 h-3 text-emerald-400" />
                                                        <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-[0.2em]">Why It Works</p>
                                                    </div>
                                                    <p className="text-xs text-white/30 leading-relaxed">{skill.whyItWorks}</p>
                                                </div>

                                                <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                                                    onClick={(e) => { e.stopPropagation(); togglePracticed(skill.id); }}
                                                    className={`w-full py-2 rounded-xl border text-[10px] font-medium flex items-center justify-center gap-1.5 transition-all ${isPracticed
                                                            ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400'
                                                            : 'border-white/[0.04] bg-white/[0.02] text-white/20 hover:text-white'
                                                        }`}>
                                                    <CheckCircle2 className="w-3 h-3" />
                                                    {isPracticed ? 'Practiced ✓' : 'Mark as Practiced'}
                                                </motion.button>
                                            </div>
                                        </motion.div>
                                    )}
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>

                {/* Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <Zap className="w-3.5 h-3.5 text-indigo-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Regulation Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        The most effective regulators don't suppress emotions — they <span className="text-indigo-300 font-medium">sequence their response</span>.
                        Start with body-based skills (TIPP, grounding) to stabilize, then cognitive skills (RAIN, Opposite Action) to process.
                        Trying to think your way out of a flooded nervous system never works.
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

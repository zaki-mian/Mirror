import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, MessageSquare, Volume2, VolumeX, ChevronRight, Shield, Zap, Heart, TrendingUp, AlertTriangle, Filter } from 'lucide-react';

interface CriticVoice {
    id: string;
    name: string;
    emoji: string;
    frequency: number;
    saysThings: string[];
    origin: string;
    trigger: string;
    truth: string;
    compassionateReframe: string;
}

const VOICES: CriticVoice[] = [
    { id: 'perfectionist', name: 'The Perfectionist', emoji: '📐', frequency: 85, saysThings: ['"That\'s not good enough."', '"If you can\'t do it perfectly, don\'t do it at all."', '"Everyone else would have done this better."', '"You missed a detail — they\'ll notice."'], origin: 'A parent or teacher who praised results, not effort. You learned that your value was conditional on performance. "Good" was never good enough — only "perfect" earned love.', trigger: 'Activates when you\'re about to share work, make a decision publicly, or finish a project. Loudest at the 80% completion mark — exactly where you procrastinate.', truth: 'Perfectionism isn\'t about high standards — it\'s about fear. It\'s not striving for excellence; it\'s armor against shame. "If I\'m perfect, I can avoid criticism."', compassionateReframe: '"This is good enough. Done is better than perfect. My worth is not measured by my output."' },
    { id: 'comparer', name: 'The Comparer', emoji: '⚖️', frequency: 72, saysThings: ['"Look how far ahead they are."', '"You should be further along by now."', '"They make it look so easy."', '"You\'re falling behind."'], origin: 'Growing up in an environment where siblings, classmates, or peers were used as benchmarks. Your progress was always measured against someone else\'s.', trigger: 'Social media browsing, hearing about others\' accomplishments, attending reunions or professional events. Peak activity: Sunday evenings and Monday mornings.', truth: 'Comparison is the thief of joy because it uses someone else\'s highlight reel as your measuring stick. You\'re comparing your internal experience to their external presentation.', compassionateReframe: '"Their journey is not my journey. My timeline is valid. I don\'t need to be where they are to be where I need to be."' },
    { id: 'impostor', name: 'The Impostor', emoji: '🎭', frequency: 68, saysThings: ['"You don\'t really know what you\'re doing."', '"They\'re going to find out you\'re faking it."', '"You got lucky — it wasn\'t skill."', '"You don\'t deserve to be here."'], origin: 'Being praised for intelligence rather than effort. You internalized that your success was accidental, not earned. Or: being the first in your family to achieve something, creating survivor\'s guilt.', trigger: 'New roles, compliments from authority figures, being asked for your expert opinion, speaking in front of groups.', truth: 'Impostor syndrome is actually evidence of competence — incompetent people rarely question their own competence (Dunning-Kruger effect). Your self-doubt is a sign of self-awareness, not inadequacy.', compassionateReframe: '"I am here because I earned it. Feeling uncertain doesn\'t mean I\'m a fraud — it means I\'m growing."' },
    { id: 'shame', name: 'The Shame Narrator', emoji: '🫣', frequency: 61, saysThings: ['"You\'re too much."', '"You\'re not enough."', '"What\'s wrong with you?"', '"If they really knew you..."'], origin: 'Early experiences where your authentic self was met with rejection, embarrassment, or silence. You learned that who you ARE (not what you DO) is fundamentally flawed.', trigger: 'Moments of vulnerability, after sharing something personal, when someone pulls away, when you feel judged or misunderstood.', truth: 'Shame convinces you that you are the problem. Guilt says "I did something bad." Shame says "I AM bad." The first is useful information. The second is a lie.', compassionateReframe: '"I am human. Having flaws doesn\'t make me flawed. I can acknowledge mistakes without becoming them."' },
    { id: 'catastrophizer', name: 'The Catastrophizer', emoji: '🌋', frequency: 54, saysThings: ['"This is going to be a disaster."', '"What if everything falls apart?"', '"You can\'t handle this."', '"It\'s only a matter of time before..."'], origin: 'An unpredictable childhood where bad things happened without warning. Your brain learned to always expect the worst as a form of emotional preparation — if you pre-feel the disaster, the actual disaster hurts less.', trigger: 'Uncertainty, waiting for news, the day before important events, transitions between life phases.', truth: 'Catastrophizing is your brain trying to protect you by rehearsing worst-case scenarios. It believes that if you suffer the pain in advance, you\'ll be ready. But you\'re just suffering twice.', compassionateReframe: '"I am safe right now. I have survived every difficult thing so far. I can handle what comes."' },
];

export default function InnerCritic() {
    const navigate = useNavigate();
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [muted, setMuted] = useState<Set<string>>(new Set());
    const [filter, setFilter] = useState<string>('all');

    const toggleMute = (id: string) => {
        setMuted(prev => { const n = new Set(prev); if (n.has(id)) n.delete(id); else n.add(id); return n; });
    };

    const highFreq = VOICES.filter(v => v.frequency >= 70).length;
    const avgFreq = Math.round(VOICES.reduce((s, v) => s + v.frequency, 0) / VOICES.length);
    const awarenessScore = Math.round((muted.size / VOICES.length) * 100);

    const filtered = filter === 'all' ? VOICES : filter === 'high' ? VOICES.filter(v => v.frequency >= 70) : VOICES.filter(v => v.frequency < 70);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-white/[0.03]/10 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Inner Critic</h1>
                        <p className="text-xs text-white/20 mt-0.5">The voices in your head — profiled, understood, and answered</p>
                    </div>
                    <MessageSquare className="w-6 h-6 text-white/30/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: MessageSquare, label: 'Voices', value: String(VOICES.length), accent: 'text-white/30' },
                        { icon: AlertTriangle, label: 'High Freq', value: String(highFreq), accent: 'text-rose-400' },
                        { icon: VolumeX, label: 'Muted', value: `${muted.size}/${VOICES.length}`, accent: 'text-emerald-400' },
                        { icon: TrendingUp, label: 'Awareness', value: `${awarenessScore}%`, accent: 'text-indigo-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Voice Frequency Chart */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold mb-3">Voice Activity</p>
                    <div className="space-y-1.5">
                        {VOICES.map((v, i) => (
                            <div key={v.id} className="flex items-center gap-2">
                                <span className="text-xs w-5">{v.emoji}</span>
                                <span className="text-[10px] text-white/20 w-28 truncate">{v.name}</span>
                                <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden">
                                    <motion.div initial={{ width: 0 }} animate={{ width: `${v.frequency}%` }}
                                        transition={{ duration: 0.8, delay: 0.1 + i * 0.08 }}
                                        className="h-full rounded-full"
                                        style={{ backgroundColor: v.frequency >= 70 ? 'rgba(244,63,94,0.5)' : v.frequency >= 55 ? 'rgba(251,191,36,0.4)' : 'rgba(148,163,184,0.3)' }} />
                                </div>
                                <span className="text-[9px] text-white/20 w-9 text-right">{v.frequency}%</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Intro */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.02] p-6 mb-5">
                    <p className="text-sm text-white/30 leading-relaxed">
                        <span className="text-white font-medium">Your inner critic isn't your enemy — it's a bodyguard who never got the memo that you're safe now.</span> Every critical voice below was once a survival strategy. Understanding its origin doesn't silence it — but it takes away its authority.
                    </p>
                </motion.div>

                {/* Mute Progress */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-5 p-3 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold">Mute Progress</p>
                        <span className="text-[10px] text-emerald-400">{muted.size} of {VOICES.length} voices muted</span>
                    </div>
                    <div className="h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
                        <motion.div animate={{ width: `${awarenessScore}%` }} transition={{ duration: 0.6 }}
                            className="h-full rounded-full bg-gradient-to-r from-emerald-500/40 to-indigo-500/40" />
                    </div>
                </motion.div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-2 mb-5">
                    <Filter className="w-3.5 h-3.5 text-white/15 shrink-0" />
                    {[{ key: 'all', label: 'All' }, { key: 'high', label: 'High (≥70%)' }, { key: 'moderate', label: 'Moderate (<70%)' }].map(f => (
                        <button key={f.key} onClick={() => setFilter(f.key)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.15em] whitespace-nowrap transition-all ${filter === f.key ? 'bg-white/[0.05] text-white' : 'bg-white/[0.02] text-white/20'}`}>
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* Voice Cards */}
                <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((voice, i) => {
                            const expanded = expandedId === voice.id;
                            const isMuted = muted.has(voice.id);
                            return (
                                <motion.div key={voice.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: 0.05 + i * 0.04 }}
                                    className={`rounded-2xl border overflow-hidden ${isMuted ? 'border-emerald-500/10 bg-emerald-500/[0.01] opacity-60' : 'border-white/[0.04] bg-white/[0.015]'}`}>
                                    <div className="p-5 flex items-center gap-4">
                                        <span className="text-2xl">{voice.emoji}</span>
                                        <button onClick={() => setExpandedId(expanded ? null : voice.id)} className="flex-1 min-w-0 text-left">
                                            <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                                                <span className={`text-sm font-medium ${isMuted ? 'text-white/20 line-through' : 'text-white'}`}>{voice.name}</span>
                                                <span className={`text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-0.5 rounded ${voice.frequency >= 70 ? 'text-rose-400 bg-rose-500/10' : 'text-amber-400 bg-amber-500/10'}`}>
                                                    {voice.frequency}% active
                                                </span>
                                                {isMuted && <span className="text-[8px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-bold uppercase">Muted</span>}
                                            </div>
                                            <p className="text-[10px] text-white/15 italic truncate">{voice.saysThings[0]}</p>
                                        </button>
                                        <button onClick={() => toggleMute(voice.id)}
                                            className="p-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.05] transition-colors shrink-0">
                                            {isMuted ? <VolumeX className="w-4 h-4 text-emerald-400" /> : <Volume2 className="w-4 h-4 text-white/20" />}
                                        </button>
                                        <ChevronRight className={`w-4 h-4 text-white/15 shrink-0 transition-transform cursor-pointer ${expanded ? 'rotate-90' : ''}`}
                                            onClick={() => setExpandedId(expanded ? null : voice.id)} />
                                    </div>

                                    <AnimatePresence>
                                        {expanded && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                                <div className="px-5 pb-5 border-t border-white/[0.04] pt-5 space-y-3">
                                                    {/* What it says */}
                                                    <div className="space-y-1.5">
                                                        {voice.saysThings.map((line, li) => (
                                                            <div key={li} className="rounded-lg bg-rose-500/[0.04] border border-rose-500/10 p-3">
                                                                <p className="text-xs text-rose-300/80 italic">{line}</p>
                                                            </div>
                                                        ))}
                                                    </div>

                                                    <div className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-4">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <Zap className="w-3 h-3 text-amber-400" />
                                                            <p className="text-[9px] font-bold text-amber-400 uppercase tracking-[0.2em]">Origin Story</p>
                                                        </div>
                                                        <p className="text-xs text-white/30 leading-relaxed">{voice.origin}</p>
                                                    </div>

                                                    <div className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-4">
                                                        <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.2em] mb-1">Trigger Pattern</p>
                                                        <p className="text-xs text-white/30 leading-relaxed">{voice.trigger}</p>
                                                    </div>

                                                    <div className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-4">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <Shield className="w-3 h-3 text-indigo-400" />
                                                            <p className="text-[9px] font-bold text-indigo-400 uppercase tracking-[0.2em]">The Real Truth</p>
                                                        </div>
                                                        <p className="text-xs text-white/30 leading-relaxed">{voice.truth}</p>
                                                    </div>

                                                    <div className="rounded-xl bg-emerald-500/[0.04] border border-emerald-500/10 p-4">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <Heart className="w-3 h-3 text-emerald-400" />
                                                            <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-[0.2em]">Compassionate Reframe</p>
                                                        </div>
                                                        <p className="text-sm text-emerald-300/80 italic leading-relaxed">{voice.compassionateReframe}</p>
                                                    </div>

                                                    <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                                                        onClick={(e) => { e.stopPropagation(); toggleMute(voice.id); }}
                                                        className={`w-full py-2 rounded-xl border text-[10px] font-medium flex items-center justify-center gap-1.5 transition-all ${isMuted ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400' : 'border-white/[0.04] bg-white/[0.02] text-white/20 hover:text-white'}`}>
                                                        {isMuted ? <VolumeX className="w-3 h-3" /> : <Volume2 className="w-3 h-3" />}
                                                        {isMuted ? 'Unmute This Voice' : 'Mute This Voice'}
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

                {/* Awareness Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <TrendingUp className="w-3.5 h-3.5 text-indigo-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Awareness Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        Your loudest voice — <span className="text-rose-300 font-medium">The Perfectionist ({VOICES[0].frequency}%)</span> — is rooted in conditional approval.
                        Average voice activity sits at <span className="text-white font-medium">{avgFreq}%</span>.
                        {muted.size > 0
                            ? <> You've muted <span className="text-emerald-300 font-medium">{muted.size} voice{muted.size > 1 ? 's' : ''}</span> — awareness is the first step to freedom.</>
                            : <> Muting a voice doesn't silence it. It tells your brain: <span className="text-white font-medium">"I hear you, but you're not in charge."</span></>
                        }
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

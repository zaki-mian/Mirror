import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Search, Zap, Heart, ChevronDown } from 'lucide-react';

interface Emotion {
    word: string;
    emoji: string;
    family: string;
    intensity: 'subtle' | 'moderate' | 'intense';
    definition: string;
    whenYouFeel: string;
    commonlyMislabeled: string;
    example: string;
}

const EMOTIONS: Emotion[] = [
    { word: 'Saudade', emoji: '🌊', family: 'Longing', intensity: 'intense', definition: 'A deep, melancholic longing for something or someone you\'ve lost or never had — tinged with the bittersweet beauty of knowing it existed.', whenYouFeel: 'Listening to a song from a period of your life you can\'t return to.', commonlyMislabeled: 'Often called "sadness" or "nostalgia" — but it\'s deeper. It\'s honoring that the past was beautiful AND gone.', example: 'That ache when you remember how close you and your childhood best friend were.' },
    { word: 'Ennui', emoji: '😶', family: 'Emptiness', intensity: 'moderate', definition: 'A listless dissatisfaction arising from a lack of meaning, not a lack of activity.', whenYouFeel: 'Sunday afternoons when nothing is wrong but nothing feels right.', commonlyMislabeled: 'Often confused with laziness or depression. Ennui signals your activities don\'t align with your deeper values.', example: 'Having a perfectly fine weekend yet feeling a vague discomfort you can\'t name.' },
    { word: 'Hiraeth', emoji: '🏔️', family: 'Longing', intensity: 'intense', definition: 'Homesickness for a home you can\'t return to, or one that never existed.', whenYouFeel: 'Traveling and feeling a sudden belonging to a place you\'ve never been.', commonlyMislabeled: 'Often called "wanderlust" — but it\'s wanting to go HOME, to a home that may not exist yet.', example: 'Standing in a foreign city and feeling like you\'ve been there before.' },
    { word: 'Ambivalence', emoji: '⚖️', family: 'Conflict', intensity: 'moderate', definition: 'Holding two contradictory feelings simultaneously — genuinely feeling both things at once.', whenYouFeel: 'Loving someone AND wanting to leave. Being excited AND terrified.', commonlyMislabeled: 'Often called "indecisiveness" — but ambivalence is wanting two incompatible things equally.', example: 'Feeling genuinely happy for a friend\'s success while simultaneously feeling envy.' },
    { word: 'Limerence', emoji: '💫', family: 'Desire', intensity: 'intense', definition: 'An involuntary state of intense romantic fixation characterized by intrusive thoughts and euphoria.', whenYouFeel: 'The early stages of infatuation where you can\'t stop thinking about someone.', commonlyMislabeled: 'Almost always called "love" — but limerence is neurochemically closer to addiction.', example: 'Reading a text from them five times, analyzing every word.' },
    { word: 'Anemoia', emoji: '📷', family: 'Nostalgia', intensity: 'subtle', definition: 'Nostalgia for a time you\'ve never experienced.', whenYouFeel: 'Watching films from the 1970s and aching to have been there.', commonlyMislabeled: 'Often dismissed as "romanticizing the past." But it\'s a real emotional experience.', example: 'Feeling genuine melancholy looking at vintage photographs of strangers.' },
    { word: 'Kairosclerosis', emoji: '⏳', family: 'Time', intensity: 'moderate', definition: 'The awareness that you\'re living through a moment you\'ll eventually look back on fondly — and the sadness of knowing you can\'t fully appreciate it now.', whenYouFeel: 'Watching your friends laugh and realizing this moment is passing.', commonlyMislabeled: 'Often described as "bittersweet" — but it\'s specifically about the present becoming the past while you watch.', example: 'Being at a gathering and feeling your eyes sting because you can feel the clock ticking.' },
    { word: 'Acedia', emoji: '🫥', family: 'Emptiness', intensity: 'moderate', definition: 'A spiritual listlessness — not depression, but a flatness of soul.', whenYouFeel: 'When nothing is wrong but nothing ignites you.', commonlyMislabeled: 'Almost always diagnosed as depression — but acedia is functional depression. The lights are on but you\'re not home.', example: 'Completing a full day of productive work then lying in bed feeling absolutely nothing.' },
    { word: 'Exulansis', emoji: '🤐', family: 'Isolation', intensity: 'intense', definition: 'The tendency to give up trying to explain an experience because others can\'t understand it.', whenYouFeel: 'After a profound experience that you try to share but the words fail.', commonlyMislabeled: 'Often called "feeling misunderstood" — but it\'s that language itself is inadequate.', example: 'Having a life-changing insight and watching someone nod politely while clearly not getting it.' },
    { word: 'Chrysalism', emoji: '🌧️', family: 'Safety', intensity: 'subtle', definition: 'The amniotic tranquility of being indoors during a thunderstorm.', whenYouFeel: 'Rain on windows while you\'re under a blanket.', commonlyMislabeled: 'Often just called "cozy" — but chrysalism is pleasure derived from contrast: safety BECAUSE the outside is threatening.', example: 'Sitting by a window during a violent storm with tea, feeling deep primal satisfaction.' },
];

const FAMILIES = Array.from(new Set(EMOTIONS.map(e => e.family)));
const INTENSITY_CONFIG = {
    subtle: { color: 'text-white/30', bg: 'bg-white/[0.03]' },
    moderate: { color: 'text-amber-400', bg: 'bg-amber-500/10' },
    intense: { color: 'text-rose-400', bg: 'bg-rose-500/10' },
};

export default function EmotionalVocabulary() {
    const navigate = useNavigate();
    const [filter, setFilter] = useState<string>('all');
    const [searchTerm, setSearchTerm] = useState('');
    const [expandedWord, setExpandedWord] = useState<string | null>(null);
    const [learnedIds, setLearnedIds] = useState<Set<string>>(new Set());

    const toggleLearned = (w: string) => {
        setLearnedIds(p => { const n = new Set(p); n.has(w) ? n.delete(w) : n.add(w); return n; });
    };

    const filtered = EMOTIONS.filter(e => {
        const matchesFamily = filter === 'all' || e.family === filter;
        const matchesSearch = !searchTerm || e.word.toLowerCase().includes(searchTerm.toLowerCase()) || e.definition.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesFamily && matchesSearch;
    });

    const intensityCounts = { subtle: EMOTIONS.filter(e => e.intensity === 'subtle').length, moderate: EMOTIONS.filter(e => e.intensity === 'moderate').length, intense: EMOTIONS.filter(e => e.intensity === 'intense').length };

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-950/10 rounded-full blur-[160px]" />
            </div>
            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Emotional Vocabulary</h1>
                        <p className="text-xs text-white/20 mt-0.5">Words for feelings you have but couldn't name</p>
                    </div>
                    <BookOpen className="w-6 h-6 text-purple-400/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: BookOpen, label: 'Words', value: String(EMOTIONS.length), accent: 'text-purple-400' },
                        { icon: Zap, label: 'Families', value: String(FAMILIES.length), accent: 'text-cyan-400' },
                        { icon: Heart, label: 'Learned', value: String(learnedIds.size), accent: 'text-rose-400' },
                        { icon: BookOpen, label: 'Mastery', value: `${Math.round((learnedIds.size / EMOTIONS.length) * 100)}%`, accent: 'text-emerald-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Intensity Distribution */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-5 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold mb-3">Intensity Spread</p>
                    <div className="flex gap-1 h-3 rounded-full overflow-hidden">
                        {(['subtle', 'moderate', 'intense'] as const).map((k, i) => (
                            <motion.div key={k} initial={{ width: 0 }} animate={{ width: `${(intensityCounts[k] / EMOTIONS.length) * 100}%` }}
                                transition={{ duration: 0.8, delay: i * 0.1 }}
                                className={`h-full ${k === 'subtle' ? 'bg-slate-500/20' : k === 'moderate' ? 'bg-amber-500/30' : 'bg-rose-500/30'}`} />
                        ))}
                    </div>
                    <div className="flex gap-4 mt-2">
                        <span className="text-[9px] text-white/30">Subtle {intensityCounts.subtle}</span>
                        <span className="text-[9px] text-amber-400">Moderate {intensityCounts.moderate}</span>
                        <span className="text-[9px] text-rose-400">Intense {intensityCounts.intense}</span>
                    </div>
                </motion.div>

                {/* Intro */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-purple-500/10 bg-purple-500/[0.02] p-6 mb-5">
                    <p className="text-sm text-white/30 leading-relaxed">
                        <span className="text-purple-300 font-medium">You can't process what you can't name.</span> Most people use ~12 emotion words. Emotional granularity — making fine-grained distinctions — is one of the strongest predictors of mental health.
                    </p>
                </motion.div>

                {/* Search */}
                <div className="relative mb-4">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/15" />
                    <input value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} placeholder="Search emotions..."
                        className="w-full bg-white/[0.02] border border-white/[0.04] rounded-xl pl-10 pr-4 py-2.5 text-white text-sm focus:outline-none focus:ring-1 focus:ring-purple-500/20 placeholder:text-white/10" />
                </div>

                {/* Family filter */}
                <div className="flex gap-2 mb-5 overflow-x-auto">
                    {[{ key: 'all', label: 'All' }, ...FAMILIES.map(f => ({ key: f, label: f }))].map(f => (
                        <button key={f.key} onClick={() => setFilter(f.key)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.15em] whitespace-nowrap transition-all ${filter === f.key ? 'bg-white/[0.05] text-white' : 'bg-white/[0.02] text-white/20'}`}>
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* Emotion Cards */}
                <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((emotion, i) => {
                            const ic = INTENSITY_CONFIG[emotion.intensity];
                            const isExp = expandedWord === emotion.word;
                            const isLearned = learnedIds.has(emotion.word);
                            return (
                                <motion.div key={emotion.word} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: i * 0.03 }}
                                    className={`rounded-2xl border overflow-hidden ${isLearned ? 'border-emerald-500/15 bg-emerald-500/[0.01]' : 'border-white/[0.04] bg-white/[0.015]'}`}>
                                    <button onClick={() => setExpandedWord(isExp ? null : emotion.word)}
                                        className="w-full p-5 text-left hover:bg-white/[0.02] transition-colors">
                                        <div className="flex items-center gap-3">
                                            <span className="text-2xl">{emotion.emoji}</span>
                                            <div className="flex-1">
                                                <div className="flex items-center gap-2 flex-wrap">
                                                    <h3 className="text-base font-medium text-white">{emotion.word}</h3>
                                                    <span className={`text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-0.5 rounded ${ic.color} ${ic.bg}`}>{emotion.intensity}</span>
                                                    <span className="text-[10px] text-purple-400/60">{emotion.family}</span>
                                                    {isLearned && <span className="text-[8px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-bold uppercase">Learned</span>}
                                                </div>
                                            </div>
                                            <ChevronDown className={`w-4 h-4 text-white/15 shrink-0 transition-transform ${isExp ? 'rotate-180' : ''}`} />
                                        </div>
                                    </button>
                                    <AnimatePresence>
                                        {isExp && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                                <div className="px-5 pb-5 border-t border-white/[0.04] pt-4 space-y-3">
                                                    <p className="text-sm text-white/40 leading-relaxed">{emotion.definition}</p>
                                                    <div className="rounded-lg bg-white/[0.02] border border-white/[0.04] p-3">
                                                        <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.15em] mb-1">When You Feel It</p>
                                                        <p className="text-[10px] text-white/30 leading-relaxed">{emotion.whenYouFeel}</p>
                                                    </div>
                                                    <div className="rounded-lg bg-amber-500/[0.04] border border-amber-500/10 p-3">
                                                        <p className="text-[9px] font-bold text-amber-400 uppercase tracking-[0.15em] mb-1">Commonly Mislabeled As</p>
                                                        <p className="text-[10px] text-white/30 leading-relaxed">{emotion.commonlyMislabeled}</p>
                                                    </div>
                                                    <div className="rounded-lg bg-white/[0.02] border border-white/[0.04] p-3">
                                                        <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.15em] mb-1">Real Example</p>
                                                        <p className="text-[10px] text-white/30 italic leading-relaxed">{emotion.example}</p>
                                                    </div>
                                                    <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                                                        onClick={(e) => { e.stopPropagation(); toggleLearned(emotion.word); }}
                                                        className={`w-full py-2 rounded-xl border text-[10px] font-medium flex items-center justify-center gap-1.5 transition-all ${isLearned ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400' : 'border-white/[0.04] bg-white/[0.02] text-white/20 hover:text-white'
                                                            }`}>
                                                        <Heart className="w-3 h-3" />{isLearned ? 'Learned ✓' : 'Mark as Learned'}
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
                        <Zap className="w-3.5 h-3.5 text-purple-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Vocabulary Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        Your emotional vocabulary determines your emotional resolution. Like pixels on a screen — the more words you have,
                        the <span className="text-purple-300 font-medium">sharper the picture</span> of your inner world.
                        Name it to tame it.
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sparkles, Clock, MapPin, Zap, Star, Heart, TrendingUp, Filter, Bookmark, ChevronDown, ChevronUp, Plus } from 'lucide-react';

interface PeakExperience {
    id: string;
    title: string;
    emoji: string;
    category: string;
    when: string;
    where: string;
    duration: string;
    description: string;
    whatMadeItPeak: string;
    bodyFelt: string;
    lesson: string;
    intensity: number;
}

const EXPERIENCES: PeakExperience[] = [
    { id: '1', title: 'The Night Everything Clicked', emoji: '🌌', category: 'Creative Flow', when: '3 months ago', where: 'Home, 2 AM', duration: '4 hours', intensity: 98, description: 'I started writing at 10 PM and looked up at 2 AM. Four hours had passed like minutes. The words came without effort — I wasn\'t writing, I was channeling. Every sentence felt inevitable.', whatMadeItPeak: 'Complete ego dissolution. The boundary between "me" and "the work" disappeared. There was no self-consciousness, no inner critic, no awareness of time. Just pure creation flowing through me.', bodyFelt: 'Tingling in my hands. Warmth in my chest. Complete absence of tension. My breathing was deep and automatic. I felt physically lighter.', lesson: 'Flow happens when skill meets challenge at exactly the right level. Too easy = boredom. Too hard = anxiety. That night, I found the sweet spot. The lesson: stop forcing and start following.' },
    { id: '2', title: 'Holding Space for Someone\'s Tears', emoji: '🤲', category: 'Deep Connection', when: '6 weeks ago', where: 'Coffee shop', duration: '45 minutes', intensity: 92, description: 'A friend trusted me enough to cry in public. They told me something they\'d never told anyone. I didn\'t fix it. I didn\'t offer advice. I just held space. And in that holding, something sacred happened.', whatMadeItPeak: 'The moment when witnessing someone\'s pain becomes an honor instead of a burden. I felt their trust as a physical sensation — like my heart expanding to contain their experience alongside mine.', bodyFelt: 'Warmth radiating from my chest. My eyes were wet but I wasn\'t sad — it was a different kind of tears. Everything slowed down. The coffee shop noise faded.', lesson: 'Presence is the greatest gift. Not advice. Not fixing. Not relating it back to yourself. Just being there, fully, without an agenda. This is love in its simplest form.' },
    { id: '3', title: 'The Run That Became Meditation', emoji: '🏃', category: 'Physical Transcendence', when: '2 months ago', where: 'Trail near the river', duration: '1 hour', intensity: 87, description: 'Around mile 3, something shifted. The effort stopped feeling like effort. My body was moving but "I" wasn\'t running — running was happening through me. The pain transformed into energy.', whatMadeItPeak: 'The runner\'s high merged with a meditative state. My thoughts stopped narrating and became pure awareness. I was aware of everything — the trees, my heartbeat, the wind — without labeling any of it. Pure sensory experience.', bodyFelt: 'Euphoria that felt earned, not artificial. Every muscle felt alive but not strained. My vision felt sharper. After stopping, a deep calm settled that lasted for hours.', lesson: 'The body knows something the mind doesn\'t: that discomfort is the doorway to transcendence. Every time I push through the "I want to stop" wall, something extraordinary is waiting on the other side.' },
    { id: '4', title: 'Saying the Unsayable Truth', emoji: '⚡', category: 'Radical Honesty', when: '1 month ago', where: 'Living room', duration: '20 minutes', intensity: 95, description: 'I told someone I loved something I\'d been hiding for years. The words left my body and I couldn\'t take them back. The 30 seconds between speaking and their response were the longest of my life.', whatMadeItPeak: 'The moment truth exits your mouth, reality reorganizes. I felt the relief of alignment — my insides finally matched my outsides. Regardless of the response, the act of truth-telling was its own liberation.', bodyFelt: 'Shaking hands. Racing heart. Then — after — a stillness I\'ve never felt before. Like putting down a weight I\'d been carrying so long I forgot it was there. My whole body exhaled.', lesson: 'The fear of truth is always worse than the truth itself. Every moment of radical honesty has been followed by a flood of aliveness. Fear and aliveness live in the same place.' },
    { id: '5', title: 'The Silence That Spoke', emoji: '🌅', category: 'Existential Awe', when: '3 weeks ago', where: 'Rooftop at sunset', duration: '12 minutes', intensity: 90, description: 'I was watching the sunset and for about 12 minutes, all mental noise stopped. No thoughts about the past or future. No self-narrative. Just raw perception of light changing color against sky.', whatMadeItPeak: 'Brief ego death. The sense of being a separate "self" watching the sunset dissolved. There was just "sunset-experiencing" with no experiencer. Terrifying and beautiful simultaneously.', bodyFelt: 'Goosebumps. Hair standing on end. A feeling of expansion — like my boundaries dissolved and I was the same substance as the air and the light. Time lost all meaning.', lesson: 'These moments can\'t be forced but they can be invited. They come when I stop performing, stop narrating, stop trying to extract meaning — and just let reality be what it is.' },
];

const CATEGORIES = ['All', 'Creative Flow', 'Deep Connection', 'Physical Transcendence', 'Radical Honesty', 'Existential Awe'] as const;

export default function PeakExperiences() {
    const navigate = useNavigate();
    const [activeFilter, setActiveFilter] = useState(0);
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [savedIds, setSavedIds] = useState<Set<string>>(new Set());

    const filtered = activeFilter === 0 ? EXPERIENCES : EXPERIENCES.filter(e => e.category === CATEGORIES[activeFilter]);
    const avgIntensity = Math.round(EXPERIENCES.reduce((s, e) => s + e.intensity, 0) / EXPERIENCES.length);
    const topCategory = EXPERIENCES.reduce<Record<string, number>>((acc, e) => { acc[e.category] = (acc[e.category] || 0) + 1; return acc; }, {});
    const dominantCategory = Object.entries(topCategory).sort((a, b) => b[1] - a[1])[0]?.[0] || '';

    const toggleSaved = (id: string) => {
        setSavedIds(prev => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-amber-950/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-15%] left-[-10%] w-[35%] h-[35%] bg-orange-950/8 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Peak Experiences</h1>
                        <p className="text-xs text-white/20 mt-0.5">The moments when you were most alive — cataloged and decoded</p>
                    </div>
                    <motion.div animate={{ scale: [1, 1.1, 1], rotate: [0, 5, -5, 0] }} transition={{ duration: 4, repeat: Infinity }}>
                        <Sparkles className="w-6 h-6 text-amber-400/40" />
                    </motion.div>
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: Star, label: 'Recorded', value: String(EXPERIENCES.length), accent: 'text-amber-400' },
                        { icon: Zap, label: 'Avg Intensity', value: `${avgIntensity}%`, accent: 'text-orange-400' },
                        { icon: Heart, label: 'Saved', value: String(savedIds.size), accent: 'text-pink-400' },
                        { icon: TrendingUp, label: 'Most Common', value: dominantCategory.split(' ')[0], accent: 'text-emerald-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Intro */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-amber-500/10 bg-amber-500/[0.02] p-6 mb-6">
                    <p className="text-sm text-white/30 leading-relaxed">
                        <span className="text-amber-300 font-medium">Abraham Maslow called them "peak experiences"</span> — moments of highest clarity, deepest connection, or purest aliveness. They're rare. But studying them reveals what your soul is actually hungry for.
                    </p>
                </motion.div>

                {/* Filter Tabs */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
                    className="flex gap-2 mb-6 overflow-x-auto pb-1">
                    {CATEGORIES.map((cat, i) => (
                        <button key={cat} onClick={() => setActiveFilter(i)}
                            className={`shrink-0 px-3 py-1.5 rounded-lg text-[10px] font-medium transition-all flex items-center gap-1.5 ${activeFilter === i
                                    ? 'bg-amber-500/15 border border-amber-500/25 text-amber-300'
                                    : 'bg-white/[0.02] border border-white/[0.04] text-white/20 hover:text-white hover:bg-white/[0.03]'
                                }`}>
                            {i === 0 && <Filter className="w-2.5 h-2.5" />}
                            {cat}
                        </button>
                    ))}
                </motion.div>

                {/* Intensity Overview */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 }}
                    className="flex items-end gap-1.5 h-12 mb-6 p-3 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    {EXPERIENCES.map(exp => (
                        <motion.div key={exp.id}
                            initial={{ height: 0 }}
                            animate={{ height: `${exp.intensity}%` }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="flex-1 rounded-t-sm bg-gradient-to-t from-amber-500/40 to-amber-400/10 relative group cursor-pointer"
                            title={`${exp.title} — ${exp.intensity}%`}
                        >
                            <div className="absolute -top-5 left-1/2 -translate-x-1/2 hidden group-hover:block text-[8px] text-amber-300 whitespace-nowrap bg-black/80 px-1.5 py-0.5 rounded">
                                {exp.intensity}%
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* Experiences */}
                <AnimatePresence mode="wait">
                    <motion.div key={activeFilter} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}
                        className="space-y-4">
                        {filtered.map((exp, i) => {
                            const isExpanded = expandedId === exp.id;
                            const isSaved = savedIds.has(exp.id);
                            return (
                                <motion.div key={exp.id} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + i * 0.06 }}
                                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] overflow-hidden">

                                    {/* Header row — always visible */}
                                    <button onClick={() => setExpandedId(isExpanded ? null : exp.id)}
                                        className="w-full p-6 pb-4 text-left hover:bg-white/[0.01] transition-colors">
                                        <div className="flex items-center gap-3 mb-3">
                                            <span className="text-2xl">{exp.emoji}</span>
                                            <div className="flex-1 min-w-0">
                                                <h3 className="text-sm font-medium text-white">{exp.title}</h3>
                                                <div className="flex items-center gap-3 mt-1 flex-wrap">
                                                    <span className="text-[9px] px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 font-bold uppercase tracking-[0.1em]">{exp.category}</span>
                                                    <span className="text-[10px] text-white/15 flex items-center gap-1"><Clock className="w-2.5 h-2.5" /> {exp.duration}</span>
                                                    <span className="text-[10px] text-white/15 flex items-center gap-1"><MapPin className="w-2.5 h-2.5" /> {exp.where}</span>
                                                    <span className="text-[10px] text-white/15">{exp.when}</span>
                                                </div>
                                            </div>
                                            <div className="text-center shrink-0">
                                                <p className="text-xl font-light text-amber-300">{exp.intensity}%</p>
                                                <p className="text-[7px] text-white/15 uppercase tracking-wider">Intensity</p>
                                            </div>
                                            {isExpanded ? <ChevronUp className="w-4 h-4 text-white/15" /> : <ChevronDown className="w-4 h-4 text-white/15" />}
                                        </div>
                                        {/* Intensity bar */}
                                        <div className="h-1 bg-white/[0.03] rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: `${exp.intensity}%` }}
                                                transition={{ duration: 0.8 }}
                                                className="h-full rounded-full bg-gradient-to-r from-amber-500/50 to-orange-400/30" />
                                        </div>
                                    </button>

                                    {/* Expandable content */}
                                    <AnimatePresence>
                                        {isExpanded && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                                <div className="px-6 pb-6 space-y-3 border-t border-white/[0.04] pt-4">
                                                    <p className="text-sm text-white/40 leading-relaxed">{exp.description}</p>
                                                    <div className="rounded-xl bg-amber-500/[0.04] border border-amber-500/10 p-4">
                                                        <div className="flex items-center gap-2 mb-1">
                                                            <Zap className="w-3 h-3 text-amber-400" />
                                                            <p className="text-[9px] font-bold text-amber-400 uppercase tracking-[0.2em]">What Made It Peak</p>
                                                        </div>
                                                        <p className="text-xs text-white/30 leading-relaxed">{exp.whatMadeItPeak}</p>
                                                    </div>
                                                    <div className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-4">
                                                        <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.15em] mb-1">Body Experience</p>
                                                        <p className="text-xs text-white/30 leading-relaxed">{exp.bodyFelt}</p>
                                                    </div>
                                                    <div className="rounded-xl bg-emerald-500/[0.04] border border-emerald-500/10 p-4">
                                                        <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-[0.2em] mb-1">Lesson Extracted</p>
                                                        <p className="text-xs text-white/30 leading-relaxed">{exp.lesson}</p>
                                                    </div>
                                                    {/* Actions */}
                                                    <div className="flex items-center gap-2 pt-2">
                                                        <motion.button whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
                                                            onClick={(e) => { e.stopPropagation(); toggleSaved(exp.id); }}
                                                            className={`px-3 py-1.5 rounded-lg text-[10px] font-medium flex items-center gap-1.5 transition-all ${isSaved ? 'bg-pink-500/15 border border-pink-500/20 text-pink-400' : 'bg-white/[0.03] border border-white/[0.04] text-white/20 hover:text-pink-400'
                                                                }`}>
                                                            <Bookmark className={`w-3 h-3 ${isSaved ? 'fill-current' : ''}`} />
                                                            {isSaved ? 'Saved' : 'Save'}
                                                        </motion.button>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </AnimatePresence>

                {/* Add New */}
                <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                    whileHover={{ scale: 1.02 }}
                    className="w-full mt-6 py-4 rounded-2xl border border-dashed border-amber-500/20 bg-amber-500/[0.02] text-sm text-amber-400/60 flex items-center justify-center gap-2 hover:bg-amber-500/[0.05] hover:text-amber-300 transition-all duration-500">
                    <Plus className="w-4 h-4" /> Record New Peak Experience
                </motion.button>

                {/* Pattern Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Pattern Analysis</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        Your peak experiences cluster around <span className="text-amber-300 font-medium">vulnerability and connection</span>.
                        4 out of 5 involve some form of ego dissolution — moments where the boundary between self and experience dissolves.
                        Your soul longs for <span className="text-amber-300 font-medium">flow states</span> and <span className="text-amber-300 font-medium">radical truth-telling</span>.
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

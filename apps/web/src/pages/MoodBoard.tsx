import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Plus, Sparkles, Calendar, TrendingUp, ChevronRight, X } from 'lucide-react';

interface MoodEntry {
    id: string;
    mood: string;
    emoji: string;
    intensity: number; // 1-10
    note: string;
    tags: string[];
    timestamp: Date;
    gradient: string;
}

const MOOD_OPTIONS = [
    { mood: 'Euphoric', emoji: '✨', gradient: 'from-amber-400 via-yellow-300 to-orange-400', color: 'text-amber-300', bg: 'bg-amber-500/10', border: 'border-amber-500/20' },
    { mood: 'Peaceful', emoji: '🌊', gradient: 'from-cyan-400 via-teal-300 to-blue-400', color: 'text-cyan-300', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20' },
    { mood: 'Energized', emoji: '⚡', gradient: 'from-violet-400 via-fuchsia-400 to-pink-400', color: 'text-violet-300', bg: 'bg-violet-500/10', border: 'border-violet-500/20' },
    { mood: 'Contemplative', emoji: '🌙', gradient: 'from-indigo-400 via-blue-400 to-slate-400', color: 'text-indigo-300', bg: 'bg-indigo-500/10', border: 'border-indigo-500/20' },
    { mood: 'Grateful', emoji: '🙏', gradient: 'from-emerald-400 via-green-300 to-teal-400', color: 'text-emerald-300', bg: 'bg-emerald-500/10', border: 'border-emerald-500/20' },
    { mood: 'Anxious', emoji: '🌀', gradient: 'from-slate-400 via-gray-400 to-zinc-500', color: 'text-white/40', bg: 'bg-slate-500/10', border: 'border-slate-500/20' },
    { mood: 'Melancholic', emoji: '🌧️', gradient: 'from-blue-500 via-slate-400 to-indigo-500', color: 'text-blue-300', bg: 'bg-blue-500/10', border: 'border-blue-500/20' },
    { mood: 'Passionate', emoji: '🔥', gradient: 'from-red-400 via-rose-400 to-pink-500', color: 'text-rose-300', bg: 'bg-rose-500/10', border: 'border-rose-500/20' },
];

const TAG_OPTIONS = ['Work', 'Relationships', 'Health', 'Growth', 'Nature', 'Creativity', 'Solitude', 'Social', 'Achievement', 'Loss', 'Love', 'Fear'];

const MOCK_ENTRIES: MoodEntry[] = [
    { id: '1', mood: 'Peaceful', emoji: '🌊', intensity: 8, note: 'Morning meditation brought unexpected clarity about my relationship patterns.', tags: ['Growth', 'Solitude'], timestamp: new Date(Date.now() - 86400000 * 0), gradient: 'from-cyan-400 via-teal-300 to-blue-400' },
    { id: '2', mood: 'Energized', emoji: '⚡', intensity: 9, note: "Breakthrough conversation with someone I've been avoiding. Felt electric.", tags: ['Relationships', 'Achievement'], timestamp: new Date(Date.now() - 86400000 * 1), gradient: 'from-violet-400 via-fuchsia-400 to-pink-400' },
    { id: '3', mood: 'Contemplative', emoji: '🌙', intensity: 6, note: 'Reading Marcus Aurelius. The gap between who I am and who I want to be feels smaller.', tags: ['Growth', 'Solitude'], timestamp: new Date(Date.now() - 86400000 * 2), gradient: 'from-indigo-400 via-blue-400 to-slate-400' },
    { id: '4', mood: 'Grateful', emoji: '🙏', intensity: 7, note: 'Found an old letter from a friend. Reminded me that I am not alone in this journey.', tags: ['Love', 'Relationships'], timestamp: new Date(Date.now() - 86400000 * 3), gradient: 'from-emerald-400 via-green-300 to-teal-400' },
    { id: '5', mood: 'Anxious', emoji: '🌀', intensity: 5, note: 'Deadline pressure. Noticed the tightness in my chest earlier than usual - progress.', tags: ['Work', 'Health'], timestamp: new Date(Date.now() - 86400000 * 4), gradient: 'from-slate-400 via-gray-400 to-zinc-500' },
    { id: '6', mood: 'Euphoric', emoji: '✨', intensity: 10, note: "Something clicked. I finally understand what I've been resisting.", tags: ['Growth', 'Achievement'], timestamp: new Date(Date.now() - 86400000 * 5), gradient: 'from-amber-400 via-yellow-300 to-orange-400' },
];

// Generate heatmap data for 7 weeks
const generateHeatmap = () => {
    const weeks = 7;
    const days: { day: number; week: number; intensity: number; label: string }[] = [];
    const dayLabels = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    for (let w = 0; w < weeks; w++) {
        for (let d = 0; d < 7; d++) {
            days.push({
                week: w,
                day: d,
                intensity: Math.random() > 0.3 ? Math.floor(Math.random() * 10) + 1 : 0,
                label: dayLabels[d],
            });
        }
    }
    return days;
};

const heatmapData = generateHeatmap();

export default function MoodBoard() {
    const navigate = useNavigate();
    const [entries] = useState<MoodEntry[]>(MOCK_ENTRIES);
    const [showNewEntry, setShowNewEntry] = useState(false);
    const [selectedMood, setSelectedMood] = useState<typeof MOOD_OPTIONS[number] | null>(null);
    const [intensity, setIntensity] = useState(5);
    const [note, setNote] = useState('');
    const [selectedTags, setSelectedTags] = useState<string[]>([]);
    const [view, setView] = useState<'board' | 'timeline'>('board');

    const toggleTag = (tag: string) => {
        setSelectedTags(prev => prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]);
    };

    const moodDistribution = MOOD_OPTIONS.map(m => ({
        ...m,
        count: entries.filter(e => e.mood === m.mood).length,
    }));

    const topMood = moodDistribution.reduce((a, b) => a.count > b.count ? a : b);

    const avgIntensity = entries.length ? (entries.reduce((a, e) => a + e.intensity, 0) / entries.length).toFixed(1) : '0';

    return (
        <div className="min-h-screen bg-[#020108] text-white relative overflow-hidden font-sans">
            {/* Ambient blurs */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-15%] w-[55%] h-[55%] rounded-full bg-purple-950/10 blur-[160px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[45%] h-[45%] rounded-full bg-cyan-950/12 blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 py-8">
                {/* Header */}
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Mood Board</h1>
                        <p className="text-xs text-white/20 mt-0.5">Your emotional landscape, mapped over time</p>
                    </div>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setShowNewEntry(true)}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm hover:bg-indigo-500/15 transition-all duration-500"
                    >
                        <Plus className="w-4 h-4" />
                        <span className="hidden sm:inline">Log Mood</span>
                    </motion.button>
                </header>

                {/* Stats Strip */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        className="p-4 rounded-2xl border border-white/[0.04] bg-white/[0.02] backdrop-blur-xl text-center">
                        <p className="text-3xl font-light text-white mb-1">{entries.length}</p>
                        <p className="text-[10px] text-white/20 uppercase tracking-[0.2em]">Entries</p>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                        className="p-4 rounded-2xl border border-white/[0.04] bg-white/[0.02] backdrop-blur-xl text-center">
                        <p className="text-3xl font-light text-white mb-1">{avgIntensity}</p>
                        <p className="text-[10px] text-white/20 uppercase tracking-[0.2em]">Avg Intensity</p>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                        className={`p-4 rounded-2xl border ${topMood.border} ${topMood.bg} backdrop-blur-xl text-center`}>
                        <p className="text-3xl mb-1">{topMood.emoji}</p>
                        <p className={`text-[10px] ${topMood.color} uppercase tracking-[0.2em]`}>{topMood.mood}</p>
                    </motion.div>
                </div>

                {/* Heatmap */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.25 }}
                    className="p-6 rounded-2xl border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl mb-8"
                >
                    <div className="flex items-center gap-2 mb-5">
                        <Calendar className="w-4 h-4 text-white/20" />
                        <h3 className="text-sm font-medium text-white">Emotional Heatmap</h3>
                        <span className="text-[10px] text-white/15 ml-auto">Last 7 weeks</span>
                    </div>
                    <div className="flex gap-1.5 justify-center">
                        {Array.from({ length: 7 }).map((_, w) => (
                            <div key={w} className="flex flex-col gap-1.5">
                                {Array.from({ length: 7 }).map((_, d) => {
                                    const cell = heatmapData.find(c => c.week === w && c.day === d);
                                    const intensity = cell?.intensity ?? 0;
                                    const opacity = intensity === 0 ? 0.04 : 0.1 + (intensity / 10) * 0.6;
                                    return (
                                        <motion.div
                                            key={d}
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            transition={{ delay: (w * 7 + d) * 0.008 }}
                                            className="w-7 h-7 md:w-9 md:h-9 rounded-md flex items-center justify-center text-[8px] text-white/15 cursor-pointer hover:ring-1 hover:ring-indigo-400/30 transition-all duration-500"
                                            style={{ background: intensity === 0 ? `rgba(255,255,255,${opacity})` : `rgba(129, 140, 248, ${opacity})` }}
                                            title={`Intensity: ${intensity}/10`}
                                        >
                                            {w === 0 ? cell?.label : ''}
                                        </motion.div>
                                    );
                                })}
                            </div>
                        ))}
                    </div>
                    <div className="flex items-center justify-center gap-2 mt-4 text-[9px] text-white/15">
                        <span>Less</span>
                        {[0.04, 0.15, 0.3, 0.5, 0.7].map((o, i) => (
                            <div key={i} className="w-3 h-3 rounded-sm" style={{ background: `rgba(129, 140, 248, ${o})` }} />
                        ))}
                        <span>More</span>
                    </div>
                </motion.div>

                {/* View Toggle */}
                <div className="flex items-center gap-2 mb-6">
                    <button onClick={() => setView('board')}
                        className={`px-4 py-1.5 rounded-lg text-xs transition-all ${view === 'board' ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/20' : 'text-white/20 hover:text-white'}`}>
                        Board
                    </button>
                    <button onClick={() => setView('timeline')}
                        className={`px-4 py-1.5 rounded-lg text-xs transition-all ${view === 'timeline' ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/20' : 'text-white/20 hover:text-white'}`}>
                        Timeline
                    </button>
                    <div className="flex-1" />
                    <div className="flex items-center gap-1.5 text-[10px] text-white/15">
                        <TrendingUp className="w-3 h-3" />
                        <span>Emotional awareness +23% this week</span>
                    </div>
                </div>

                {/* Mood Entries */}
                {view === 'board' ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                        {entries.map((entry, i) => (
                            <motion.div
                                key={entry.id}
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: i * 0.08 }}
                                whileHover={{ y: -4 }}
                                className="group relative rounded-2xl border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl overflow-hidden cursor-pointer hover:border-white/10 transition-all duration-500"
                            >
                                {/* Gradient header */}
                                <div className={`h-1.5 bg-gradient-to-r ${entry.gradient}`} />
                                <div className="p-5">
                                    <div className="flex items-start gap-3 mb-3">
                                        <span className="text-2xl">{entry.emoji}</span>
                                        <div className="flex-1">
                                            <div className="flex items-center justify-between">
                                                <h4 className="text-sm font-medium text-white">{entry.mood}</h4>
                                                <span className="text-[10px] text-white/15">
                                                    {entry.timestamp.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                                </span>
                                            </div>
                                            {/* Intensity bar */}
                                            <div className="flex gap-0.5 mt-1.5">
                                                {Array.from({ length: 10 }).map((_, j) => (
                                                    <div key={j} className={`h-1 flex-1 rounded-full ${j < entry.intensity ? `bg-gradient-to-r ${entry.gradient}` : 'bg-white/[0.03]'}`} />
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-xs text-white/30 leading-relaxed mb-3 font-light">{entry.note}</p>
                                    <div className="flex flex-wrap gap-1.5">
                                        {entry.tags.map(tag => (
                                            <span key={tag} className="px-2 py-0.5 rounded-full text-[9px] bg-white/[0.03] text-white/20 border border-white/[0.04]">
                                                {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div className="space-y-1">
                        {entries.map((entry, i) => (
                            <motion.div
                                key={entry.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                className="flex items-center gap-4 p-4 rounded-xl hover:bg-white/[0.02] transition-all group cursor-pointer"
                            >
                                <div className="text-center w-12 shrink-0">
                                    <p className="text-[10px] text-white/15">{entry.timestamp.toLocaleDateString('en-US', { weekday: 'short' })}</p>
                                    <p className="text-lg font-light text-white">{entry.timestamp.getDate()}</p>
                                </div>
                                <div className={`w-1 h-12 rounded-full bg-gradient-to-b ${entry.gradient}`} />
                                <span className="text-xl">{entry.emoji}</span>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm text-white font-medium">{entry.mood}</p>
                                    <p className="text-xs text-white/20 truncate">{entry.note}</p>
                                </div>
                                <div className="text-xs text-white/15">{entry.intensity}/10</div>
                                <ChevronRight className="w-4 h-4 text-white/10 group-hover:text-white/30 transition-colors" />
                            </motion.div>
                        ))}
                    </div>
                )}

                {/* Mood Distribution */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="mt-8 p-6 rounded-2xl border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl mb-12"
                >
                    <div className="flex items-center gap-2 mb-5">
                        <Sparkles className="w-4 h-4 text-indigo-400" />
                        <h3 className="text-sm font-medium text-white">Mood Distribution</h3>
                    </div>
                    <div className="grid grid-cols-4 md:grid-cols-8 gap-3">
                        {moodDistribution.map(m => (
                            <div key={m.mood} className="text-center">
                                <div className={`mx-auto w-10 h-10 rounded-xl ${m.bg} border ${m.border} flex items-center justify-center text-lg mb-1.5`}>
                                    {m.emoji}
                                </div>
                                <p className="text-[9px] text-white/20">{m.mood}</p>
                                <p className={`text-xs font-medium ${m.count > 0 ? m.color : 'text-white/10'}`}>{m.count}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* New Entry Modal */}
            <AnimatePresence>
                {showNewEntry && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4"
                        onClick={() => setShowNewEntry(false)}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.9, y: 20 }}
                            onClick={e => e.stopPropagation()}
                            className="w-full max-w-lg rounded-3xl border border-white/[0.05] bg-[#0a0f1e] p-6 max-h-[85vh] overflow-y-auto"
                        >
                            <div className="flex items-center justify-between mb-6">
                                <h2 className="text-lg font-light text-white">How are you feeling?</h2>
                                <button onClick={() => setShowNewEntry(false)} className="p-1.5 rounded-lg hover:bg-white/[0.04] transition-colors">
                                    <X className="w-4 h-4 text-white/20" />
                                </button>
                            </div>

                            {/* Mood Selection */}
                            <div className="grid grid-cols-4 gap-3 mb-6">
                                {MOOD_OPTIONS.map(m => (
                                    <motion.button
                                        key={m.mood}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => setSelectedMood(m)}
                                        className={`p-3 rounded-xl border transition-all text-center ${selectedMood?.mood === m.mood ? `${m.border} ${m.bg}` : 'border-white/[0.04] hover:border-white/[0.05]'}`}
                                    >
                                        <span className="text-xl block mb-1">{m.emoji}</span>
                                        <span className="text-[9px] text-white/30">{m.mood}</span>
                                    </motion.button>
                                ))}
                            </div>

                            {/* Intensity Slider */}
                            <div className="mb-6">
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-xs text-white/20">Intensity</span>
                                    <span className="text-xs text-white font-medium">{intensity}/10</span>
                                </div>
                                <input
                                    type="range" min="1" max="10" value={intensity}
                                    onChange={e => setIntensity(Number(e.target.value))}
                                    className="w-full h-1 bg-white/[0.04] rounded-full appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-indigo-400 [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(129,140,248,0.4)]"
                                />
                            </div>

                            {/* Note */}
                            <textarea
                                value={note}
                                onChange={e => setNote(e.target.value)}
                                placeholder="What's moving through you right now..."
                                className="w-full h-24 bg-white/[0.02] border border-white/[0.04] rounded-xl p-3 text-sm text-white placeholder:text-white/15 resize-none focus:outline-none focus:border-indigo-500/30 transition-colors mb-4"
                            />

                            {/* Tags */}
                            <div className="mb-6">
                                <p className="text-xs text-white/20 mb-2">Tags</p>
                                <div className="flex flex-wrap gap-2">
                                    {TAG_OPTIONS.map(tag => (
                                        <button
                                            key={tag}
                                            onClick={() => toggleTag(tag)}
                                            className={`px-3 py-1 rounded-full text-[10px] border transition-all ${selectedTags.includes(tag) ? 'bg-indigo-500/15 border-indigo-500/20 text-indigo-300' : 'border-white/[0.04] text-white/20 hover:text-white'}`}
                                        >
                                            {tag}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Submit */}
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                disabled={!selectedMood}
                                className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-sm font-medium disabled:opacity-30 disabled:cursor-not-allowed transition-all duration-500"
                            >
                                Save Entry
                            </motion.button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

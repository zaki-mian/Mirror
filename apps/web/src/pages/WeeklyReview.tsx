import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    ArrowLeft, CalendarDays, Trophy, BookOpen, Target, Heart, Send, Pen,
    TrendingUp, TrendingDown, Flame, Brain, BarChart3, ChevronLeft, ChevronRight
} from 'lucide-react';

interface ReviewSection {
    id: string;
    title: string;
    emoji: string;
    icon: typeof Trophy;
    color: string;
    prompt: string;
    sampleEntries: string[];
}

const SECTIONS: ReviewSection[] = [
    { id: 'wins', title: 'Wins & Celebrations', emoji: '🏆', icon: Trophy, color: 'text-amber-400', prompt: 'What went well this week? Include small wins — they matter.', sampleEntries: ['Had an honest conversation with my partner about what I actually need — instead of hinting and hoping they\'d guess.', 'Maintained my breathwork streak for the 3rd straight week.', 'Caught myself in a self-sabotage pattern (overcommitting) and said no to two things.'] },
    { id: 'lessons', title: 'Lessons Learned', emoji: '📚', icon: BookOpen, color: 'text-indigo-400', prompt: 'What did this week teach you? What would you do differently?', sampleEntries: ['I realized my "helping" is sometimes about control, not compassion.', 'Sleep affects everything. Two bad nights collapsed my emotional regulation.', 'My fear of rejection kept me from sharing my creative work.'] },
    { id: 'emotions', title: 'Emotional Weather', emoji: '🌦️', icon: Heart, color: 'text-pink-400', prompt: 'What emotions dominated? Were there any you avoided?', sampleEntries: ['Anxious (Mon-Tue) → Calm (Wed) → Frustrated (Thu) → Grateful (Fri-Sun)', 'I avoided sadness all week by staying busy. Need to sit with that.', 'Surprise emotion: pride. Felt genuinely proud of myself for the first time in months.'] },
    { id: 'intentions', title: 'Next Week Intentions', emoji: '🎯', icon: Target, color: 'text-emerald-400', prompt: 'Be specific — vague intentions produce vague results.', sampleEntries: ['Have one conversation where I share something I\'m afraid to share.', 'Complete 2 breathwork sessions and 3 mindfulness practices.', 'Spend 20 minutes journaling on my fear of abandonment.'] },
];

const WEEKLY_METRICS = [
    { label: 'Authenticity', value: 78.4, prev: 76.0, unit: '', icon: Brain, color: 'text-indigo-400', bg: 'bg-indigo-500/10' },
    { label: 'Consistency', value: 82, prev: 79, unit: '%', icon: Flame, color: 'text-amber-400', bg: 'bg-amber-500/10' },
    { label: 'Depth Score', value: 7.2, prev: 6.8, unit: '/10', icon: BarChart3, color: 'text-purple-400', bg: 'bg-purple-500/10' },
    { label: 'Reflections', value: 6, prev: 4, unit: '', icon: BookOpen, color: 'text-emerald-400', bg: 'bg-emerald-500/10' },
];

const MOOD_WEEK = [
    { day: 'Mon', mood: '😰', score: 3, color: 'bg-rose-500' },
    { day: 'Tue', mood: '😐', score: 5, color: 'bg-amber-500' },
    { day: 'Wed', mood: '😌', score: 7, color: 'bg-emerald-500' },
    { day: 'Thu', mood: '😤', score: 4, color: 'bg-orange-500' },
    { day: 'Fri', mood: '😊', score: 8, color: 'bg-emerald-400' },
    { day: 'Sat', mood: '😄', score: 9, color: 'bg-cyan-400' },
    { day: 'Sun', mood: '🙏', score: 8, color: 'bg-indigo-400' },
];

export default function WeeklyReview() {
    const navigate = useNavigate();
    const [entries, setEntries] = useState<Record<string, string>>({});
    const [savedSections, setSavedSections] = useState<Set<string>>(new Set());
    const [weekNum] = useState(6);

    const handleSave = (sectionId: string) => {
        if (entries[sectionId]?.trim()) {
            setSavedSections(prev => new Set(prev).add(sectionId));
            setTimeout(() => setSavedSections(prev => { const n = new Set(prev); n.delete(sectionId); return n; }), 2000);
        }
    };

    const dateRange = 'Feb 24 — Mar 2';

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-950/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-15%] right-[-10%] w-[40%] h-[40%] bg-purple-950/8 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Weekly Review</h1>
                        <p className="text-xs text-white/20 mt-0.5">Structured reflection — the compound interest of self-awareness</p>
                    </div>
                    <CalendarDays className="w-6 h-6 text-blue-400/40" />
                </header>

                {/* Week Header with Navigation */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] p-6 mb-6 text-center">
                    <div className="flex items-center justify-center gap-6 mb-2">
                        <button className="p-1 rounded-lg hover:bg-white/[0.03] transition-colors">
                            <ChevronLeft className="w-4 h-4 text-white/15" />
                        </button>
                        <div>
                            <p className="text-[10px] font-bold text-blue-400/60 uppercase tracking-[0.3em] mb-1">Week {weekNum} of 90-Day Journey</p>
                            <p className="text-lg font-light text-white">{dateRange}</p>
                        </div>
                        <button className="p-1 rounded-lg hover:bg-white/[0.03] transition-colors">
                            <ChevronRight className="w-4 h-4 text-white/15" />
                        </button>
                    </div>
                </motion.div>

                {/* Weekly Metrics */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-6"
                >
                    {WEEKLY_METRICS.map((m, i) => {
                        const diff = m.value - m.prev;
                        const up = diff > 0;
                        return (
                            <motion.div key={m.label}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + i * 0.05 }}
                                className="p-4 rounded-2xl border border-white/[0.04] bg-white/[0.015] text-center"
                            >
                                <div className={`inline-flex p-2 rounded-xl ${m.bg} mb-2`}>
                                    <m.icon className={`w-4 h-4 ${m.color}`} />
                                </div>
                                <p className="text-xl font-light text-white">{m.value}{m.unit}</p>
                                <p className="text-[9px] text-white/15 uppercase tracking-wider mt-0.5">{m.label}</p>
                                <div className={`flex items-center justify-center gap-1 mt-1.5 text-[10px] ${up ? 'text-emerald-400' : 'text-rose-400'}`}>
                                    {up ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                                    <span>{up ? '+' : ''}{typeof diff === 'number' ? diff.toFixed(1) : diff} vs last week</span>
                                </div>
                            </motion.div>
                        );
                    })}
                </motion.div>

                {/* Mood Timeline */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.15 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-5 mb-6"
                >
                    <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-4">Mood This Week</h3>
                    <div className="flex items-end justify-between gap-2 h-32">
                        {MOOD_WEEK.map((d, i) => (
                            <div key={d.day} className="flex-1 flex flex-col items-center gap-2">
                                <span className="text-lg">{d.mood}</span>
                                <motion.div
                                    initial={{ height: 0 }}
                                    animate={{ height: `${d.score * 10}%` }}
                                    transition={{ duration: 0.8, delay: 0.2 + i * 0.06 }}
                                    className={`w-full rounded-t-lg ${d.color} opacity-40`}
                                />
                                <span className="text-[9px] text-white/15">{d.day}</span>
                            </div>
                        ))}
                    </div>
                    <div className="flex items-center justify-between mt-3 pt-3 border-t border-white/[0.04]">
                        <span className="text-xs text-white/20">Average mood: <span className="text-white font-medium">6.3/10</span></span>
                        <span className="text-[10px] text-emerald-400">+0.8 vs last week</span>
                    </div>
                </motion.div>

                {/* AI Weekly Insight */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="rounded-2xl border border-indigo-500/10 bg-indigo-500/[0.02] p-5 mb-6"
                >
                    <div className="flex items-center gap-2 mb-3">
                        <Brain className="w-4 h-4 text-indigo-400" />
                        <span className="text-xs font-bold text-indigo-400/80 uppercase tracking-[0.15em]">AI Weekly Insight</span>
                    </div>
                    <p className="text-sm text-white/40 leading-relaxed font-light mb-3">
                        Your vulnerability depth increased significantly this week — especially in Thursday's shadow work session where you explored your relationship with control. This pattern of confrontation followed by calm (Friday-Sunday) suggests you're developing a healthier relationship with uncomfortable emotions. The breakthrough is in the timing: you recovered 40% faster than Week 3.
                    </p>
                    <div className="flex gap-2">
                        <span className="text-[9px] px-2 py-1 rounded-lg bg-white/[0.03] border border-white/[0.04] text-white/20">Vulnerability ↑</span>
                        <span className="text-[9px] px-2 py-1 rounded-lg bg-white/[0.03] border border-white/[0.04] text-white/20">Recovery Speed ↑</span>
                        <span className="text-[9px] px-2 py-1 rounded-lg bg-white/[0.03] border border-white/[0.04] text-white/20">Shadow Work</span>
                    </div>
                </motion.div>

                {/* Sections */}
                <div className="space-y-6 mb-12">
                    {SECTIONS.map((section, i) => {
                        const Icon = section.icon;
                        const isSaved = savedSections.has(section.id);
                        return (
                            <motion.div key={section.id} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.25 + i * 0.06 }}
                                className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6">
                                <div className="flex items-center gap-3 mb-4">
                                    <span className="text-xl">{section.emoji}</span>
                                    <div className="flex-1">
                                        <span className={`text-sm font-medium ${section.color}`}>{section.title}</span>
                                        <p className="text-[10px] text-white/15">{section.prompt}</p>
                                    </div>
                                    <Icon className={`w-4 h-4 ${section.color} opacity-30`} />
                                </div>

                                {/* Sample entries */}
                                <div className="space-y-2 mb-4">
                                    {section.sampleEntries.map((entry, ei) => (
                                        <div key={ei} className="rounded-lg bg-white/[0.02] border border-white/[0.04] p-3">
                                            <p className="text-xs text-white/30 leading-relaxed">{entry}</p>
                                        </div>
                                    ))}
                                </div>

                                {/* Write area */}
                                <div>
                                    <div className="flex items-center gap-1.5 mb-1.5">
                                        <Pen className="w-3 h-3 text-white/15" />
                                        <span className="text-[9px] text-white/15 uppercase tracking-[0.2em]">Add your own</span>
                                    </div>
                                    <textarea value={entries[section.id] || ''} onChange={(e) => setEntries({ ...entries, [section.id]: e.target.value })}
                                        placeholder={section.prompt}
                                        className="w-full bg-white/[0.02] border border-white/[0.04] rounded-xl p-3 text-white text-sm min-h-[60px] resize-none focus:outline-none focus:ring-1 focus:ring-blue-500/20 placeholder:text-white/10 transition-all duration-500" />
                                    <div className="flex justify-end mt-2">
                                        <button onClick={() => handleSave(section.id)} disabled={!(entries[section.id]?.trim())}
                                            className={`px-4 py-1.5 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all disabled:opacity-30 ${isSaved ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-white/[0.04] text-white border border-white/[0.05]'}`}>
                                            <Send className="w-3 h-3" /> {isSaved ? 'Saved ✓' : 'Save'}
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}

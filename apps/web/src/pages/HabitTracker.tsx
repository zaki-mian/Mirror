import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BarChart3, Check, Flame, TrendingUp, Calendar, Filter, Target, CheckCircle2 } from 'lucide-react';

interface Habit {
    id: string;
    name: string;
    emoji: string;
    category: string;
    streak: number;
    bestStreak: number;
    todayDone: boolean;
    weekHistory: boolean[];
    why: string;
}

const HABITS: Habit[] = [
    { id: '1', name: 'Morning Mirror Moment', emoji: '🪞', category: 'Self-Awareness', streak: 12, bestStreak: 18, todayDone: false, weekHistory: [true, true, true, false, true, true, false], why: 'Starting each day with honest self-observation builds the neural pathways of self-awareness.' },
    { id: '2', name: 'Gratitude Entry', emoji: '💎', category: 'Gratitude', streak: 8, bestStreak: 21, todayDone: false, weekHistory: [true, true, false, true, true, true, true], why: 'Specific daily gratitude rewires your brain\'s negativity bias over 21 days.' },
    { id: '3', name: 'One Honest Conversation', emoji: '🗣️', category: 'Authenticity', streak: 3, bestStreak: 7, todayDone: false, weekHistory: [false, true, false, false, true, true, true], why: 'Practicing micro-honesty daily makes radical honesty feel natural over time.' },
    { id: '4', name: '5-Minute Breathwork', emoji: '🌬️', category: 'Wellness', streak: 15, bestStreak: 15, todayDone: false, weekHistory: [true, true, true, true, true, true, true], why: 'Five minutes of conscious breathing reduces cortisol by 23% and increases prefrontal cortex activity.' },
    { id: '5', name: 'Evening Reflection', emoji: '🌙', category: 'Self-Awareness', streak: 6, bestStreak: 14, todayDone: false, weekHistory: [true, true, true, false, true, true, false], why: 'Processing the day before sleep consolidates emotional learning into long-term memory.' },
    { id: '6', name: 'Act of Vulnerability', emoji: '🫧', category: 'Growth', streak: 1, bestStreak: 5, todayDone: false, weekHistory: [false, false, true, false, false, false, true], why: 'One vulnerable moment per day expands your comfort zone faster than years of therapy.' },
    { id: '7', name: 'Digital Sunset', emoji: '📵', category: 'Wellness', streak: 9, bestStreak: 12, todayDone: false, weekHistory: [true, true, false, true, true, true, true], why: 'No screens 1 hour before bed improves sleep quality by 40% and dream recall by 60%.' },
    { id: '8', name: 'Shadow Check-in', emoji: '🌑', category: 'Shadow Work', streak: 2, bestStreak: 8, todayDone: false, weekHistory: [false, true, false, false, false, true, false], why: 'Noticing when your shadow speaks — jealousy, rage, judgment — is the first step to integration.' },
];

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const CATEGORIES = Array.from(new Set(HABITS.map(h => h.category)));

export default function HabitTracker() {
    const navigate = useNavigate();
    const [habits, setHabits] = useState(HABITS);
    const [filter, setFilter] = useState<string>('all');
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const toggleHabit = (id: string) => {
        setHabits(habits.map(h => h.id === id ? { ...h, todayDone: !h.todayDone, streak: !h.todayDone ? h.streak + 1 : Math.max(0, h.streak - 1) } : h));
    };

    const completedToday = habits.filter(h => h.todayDone).length;
    const totalStreakDays = habits.reduce((s, h) => s + h.streak, 0);
    const consistency = Math.round((habits.reduce((s, h) => s + h.weekHistory.filter(Boolean).length, 0) / (habits.length * 7)) * 100);
    const bestStreak = Math.max(...habits.map(h => h.bestStreak));

    const displayed = filter === 'all' ? habits : habits.filter(h => h.category === filter);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-emerald-950/10 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Habit Tracker</h1>
                        <p className="text-xs text-white/20 mt-0.5">Small daily actions that compound into transformation</p>
                    </div>
                    <BarChart3 className="w-6 h-6 text-emerald-400/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: CheckCircle2, label: 'Today', value: `${completedToday}/${habits.length}`, accent: 'text-emerald-400' },
                        { icon: Flame, label: 'Total Streak', value: String(totalStreakDays), accent: 'text-orange-400' },
                        { icon: Target, label: 'Best Streak', value: String(bestStreak), accent: 'text-amber-400' },
                        { icon: TrendingUp, label: 'Consistency', value: `${consistency}%`, accent: 'text-indigo-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Weekly Consistency Heatmap */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold mb-3">Weekly Consistency</p>
                    <div className="space-y-1">
                        {habits.map((h, hi) => (
                            <div key={h.id} className="flex items-center gap-2">
                                <span className="text-xs w-5">{h.emoji}</span>
                                <span className="text-[10px] text-white/20 w-24 truncate">{h.name}</span>
                                <div className="flex gap-0.5 flex-1 justify-end">
                                    {h.weekHistory.map((done, di) => (
                                        <motion.div key={di} initial={{ opacity: 0, scale: 0.5 }} animate={{ opacity: 1, scale: 1 }}
                                            transition={{ delay: 0.05 * hi + 0.02 * di }}
                                            className={`w-4 h-4 rounded-sm ${done ? 'bg-emerald-500/40' : 'bg-white/[0.03]'}`} />
                                    ))}
                                </div>
                            </div>
                        ))}
                        <div className="flex items-center gap-2 mt-1">
                            <span className="w-5" />
                            <span className="w-24" />
                            <div className="flex gap-0.5 flex-1 justify-end">
                                {DAYS.map(d => <span key={d} className="w-4 text-center text-[7px] text-white/10">{d[0]}</span>)}
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Category Breakdown */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-5 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold mb-3">Category Distribution</p>
                    <div className="flex gap-1 h-3 rounded-full overflow-hidden">
                        {CATEGORIES.map((c, i) => {
                            const count = HABITS.filter(h => h.category === c).length;
                            const colors = ['bg-emerald-500/30', 'bg-amber-500/30', 'bg-indigo-500/30', 'bg-cyan-500/30', 'bg-rose-500/30'];
                            return <motion.div key={c} initial={{ width: 0 }} animate={{ width: `${(count / HABITS.length) * 100}%` }}
                                transition={{ duration: 0.8, delay: i * 0.1 }}
                                className={`h-full ${colors[i % colors.length]}`} />;
                        })}
                    </div>
                    <div className="flex gap-3 mt-2 flex-wrap">
                        {CATEGORIES.map((c, i) => {
                            const textColors = ['text-emerald-400', 'text-amber-400', 'text-indigo-400', 'text-cyan-400', 'text-rose-400'];
                            return <span key={c} className={`text-[9px] ${textColors[i % textColors.length]}`}>{c}</span>;
                        })}
                    </div>
                </motion.div>

                {/* Progress bar */}
                <div className="mb-5">
                    <div className="h-2 bg-white/[0.03] rounded-full overflow-hidden">
                        <motion.div animate={{ width: `${(completedToday / habits.length) * 100}%` }}
                            className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-teal-400 transition-all duration-500" />
                    </div>
                    {completedToday === habits.length && (
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                            className="text-xs text-emerald-400 text-center mt-2 font-medium">🎉 All habits complete! Perfect day.</motion.p>
                    )}
                </div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-2 mb-5 overflow-x-auto">
                    <Filter className="w-3.5 h-3.5 text-white/15 shrink-0" />
                    {[{ key: 'all', label: 'All' }, ...CATEGORIES.map(c => ({ key: c, label: c }))].map(f => (
                        <button key={f.key} onClick={() => setFilter(f.key)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.15em] whitespace-nowrap transition-all ${filter === f.key ? 'bg-white/[0.05] text-white' : 'bg-white/[0.02] text-white/20'}`}>
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* Habits */}
                <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                        {displayed.map((habit, i) => {
                            const expanded = expandedId === habit.id;
                            return (
                                <motion.div key={habit.id} layout initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: 0.05 + i * 0.04 }}
                                    className={`rounded-2xl border p-5 transition-all ${habit.todayDone ? 'border-emerald-500/15 bg-emerald-500/[0.02]' : 'border-white/[0.04] bg-white/[0.015]'}`}>
                                    <div className="flex items-center gap-4">
                                        <button onClick={() => toggleHabit(habit.id)}
                                            className={`w-8 h-8 rounded-xl border-2 flex items-center justify-center shrink-0 transition-all ${habit.todayDone ? 'border-emerald-400 bg-emerald-500' : 'border-slate-600 hover:border-slate-400'}`}>
                                            {habit.todayDone && <Check className="w-4 h-4 text-white" />}
                                        </button>
                                        <button onClick={() => setExpandedId(expanded ? null : habit.id)} className="flex-1 min-w-0 text-left">
                                            <div className="flex items-center gap-2 mb-0.5">
                                                <span className="text-lg">{habit.emoji}</span>
                                                <span className={`text-sm font-medium ${habit.todayDone ? 'text-white/20 line-through' : 'text-white'}`}>{habit.name}</span>
                                            </div>
                                            <div className="flex items-center gap-3">
                                                <span className="text-[10px] text-white/20 flex items-center gap-1">
                                                    <Flame className="w-2.5 h-2.5 text-orange-400" /> {habit.streak} day streak
                                                </span>
                                                <span className="text-[10px] text-white/15 flex items-center gap-1">
                                                    <TrendingUp className="w-2.5 h-2.5" /> Best: {habit.bestStreak}
                                                </span>
                                                <span className={`text-[9px] px-2 py-0.5 rounded ${filter === 'all' ? 'text-white/20 bg-white/[0.03]' : ''}`}>
                                                    {habit.category}
                                                </span>
                                            </div>
                                        </button>
                                        {/* Week dots */}
                                        <div className="flex gap-1 shrink-0">
                                            {habit.weekHistory.map((done, di) => (
                                                <div key={di} className="flex flex-col items-center gap-0.5">
                                                    <div className={`w-3 h-3 rounded-sm ${done ? 'bg-emerald-500/40' : 'bg-white/[0.03]'}`} />
                                                    <span className="text-[7px] text-white/10">{DAYS[di][0]}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>

                                    <AnimatePresence>
                                        {expanded && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                                <div className="mt-4 pt-3 border-t border-white/[0.04]">
                                                    <p className="text-xs text-white/30 leading-relaxed italic">{habit.why}</p>
                                                    <div className="mt-3 flex items-center gap-2">
                                                        <div className="flex-1 h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
                                                            <motion.div animate={{ width: `${(habit.streak / habit.bestStreak) * 100}%` }}
                                                                className="h-full rounded-full bg-gradient-to-r from-emerald-500/40 to-teal-500/40" />
                                                        </div>
                                                        <span className="text-[9px] text-white/15">{habit.streak}/{habit.bestStreak} of best</span>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>

                {/* Streak Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Streak Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        Your strongest habit — <span className="text-emerald-300 font-medium">5-Minute Breathwork</span> — has a perfect 15-day streak.
                        Weekly consistency sits at <span className="text-white font-medium">{consistency}%</span>.
                        {completedToday > 0
                            ? <> You've completed <span className="text-emerald-300 font-medium">{completedToday} habit{completedToday > 1 ? 's' : ''}</span> today. Every check builds the person you're becoming.</>
                            : <> Start with just one. <span className="text-white font-medium">One check creates momentum.</span> Momentum creates identity.</>
                        }
                    </p>
                </motion.div>

                {/* Footer */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}
                    className="text-center py-8">
                    <Calendar className="w-4 h-4 text-emerald-500/20 mx-auto mb-2" />
                    <p className="text-xs text-white/15 italic">"We are what we repeatedly do. Excellence, then, is not an act, but a habit."</p>
                    <p className="text-white/10 text-[10px] mt-1">— Will Durant (paraphrasing Aristotle)</p>
                </motion.div>
            </div>
        </div>
    );
}

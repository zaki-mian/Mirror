import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    ArrowLeft, Sunrise, Sun, Moon, CheckCircle2, ChevronRight,
    Clock, Sparkles, Flame, Trophy, Star, Timer, Zap, Heart
} from 'lucide-react';

interface RitualStep {
    id: string;
    label: string;
    route: string;
    emoji: string;
    duration: string;
    description: string;
    completed: boolean;
}

interface RitualBlock {
    name: string;
    icon: React.ElementType;
    color: string;
    bg: string;
    border: string;
    glow: string;
    timeRange: string;
    description: string;
    steps: RitualStep[];
}

const WISDOM_QUOTES = [
    { text: "We are what we repeatedly do. Excellence, then, is not an act, but a habit.", author: "Aristotle" },
    { text: "The unexamined life is not worth living.", author: "Socrates" },
    { text: "Knowing yourself is the beginning of all wisdom.", author: "Aristotle" },
    { text: "Between stimulus and response there is a space. In that space is our freedom.", author: "Viktor Frankl" },
    { text: "What you are aware of, you can change. What you are unaware of, changes you.", author: "Unknown" },
    { text: "The privilege of a lifetime is to become who you truly are.", author: "Carl Jung" },
    { text: "Awareness is like the sun. When it shines on things, they are transformed.", author: "Thich Nhat Hanh" },
];

export default function DailyRitual() {
    const navigate = useNavigate();
    const dailyQuote = WISDOM_QUOTES[new Date().getDay()];

    // Determine current time-of-day for active block highlighting
    const currentHour = new Date().getHours();
    const activePhase = currentHour < 12 ? 0 : currentHour < 17 ? 1 : 2;

    const [blocks, setBlocks] = useState<RitualBlock[]>([
        {
            name: 'Morning Awakening', icon: Sunrise, color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/15', glow: 'shadow-[0_0_30px_rgba(245,158,11,0.06)]',
            timeRange: '6:00 – 8:00 AM', description: 'Ground yourself before the world rushes in',
            steps: [
                { id: 'm1', label: 'Breathwork', route: '/breathwork', emoji: '🧘', duration: '5 min', description: 'Box breathing to activate the parasympathetic nervous system', completed: false },
                { id: 'm2', label: 'Gratitude Vault', route: '/gratitude', emoji: '🎁', duration: '3 min', description: 'Name 3 specific things from yesterday — not generic, specific', completed: false },
                { id: 'm3', label: 'Daily Insight', route: '/daily-insight', emoji: '💡', duration: '2 min', description: 'One psychology micro-lesson to prime your awareness', completed: false },
                { id: 'm4', label: 'Values Check', route: '/values', emoji: '🎯', duration: '1 min', description: 'Are today\'s plans aligned with your top 3 values?', completed: false },
            ],
        },
        {
            name: 'Midday Reflection', icon: Sun, color: 'text-cyan-400', bg: 'bg-cyan-500/10', border: 'border-cyan-500/15', glow: 'shadow-[0_0_30px_rgba(6,182,212,0.06)]',
            timeRange: '12:00 – 2:00 PM', description: 'Pause to observe before the afternoon momentum takes over',
            steps: [
                { id: 'd1', label: 'Oracle Sync', route: '/daily-sync', emoji: '🔮', duration: '5 min', description: 'Your daily reflection — the core practice of self-observation', completed: false },
                { id: 'd2', label: 'Emotional Check-in', route: '/emotional-timeline', emoji: '📈', duration: '2 min', description: 'Log your current emotional state — not what you should feel, what you DO feel', completed: false },
                { id: 'd3', label: 'Mindfulness Timer', route: '/mindfulness', emoji: '⏱️', duration: '5 min', description: 'Five minutes of non-judgmental present-moment awareness', completed: false },
            ],
        },
        {
            name: 'Evening Integration', icon: Moon, color: 'text-indigo-400', bg: 'bg-indigo-500/10', border: 'border-indigo-500/15', glow: 'shadow-[0_0_30px_rgba(99,102,241,0.06)]',
            timeRange: '8:00 – 10:00 PM', description: 'Process the day before sleep writes it to long-term memory',
            steps: [
                { id: 'e1', label: 'Truth Mirror', route: '/truth-mirror', emoji: '👁', duration: '3 min', description: 'Review today\'s contradictions — where did actions misalign with intentions?', completed: false },
                { id: 'e2', label: 'Trigger Map', route: '/triggers', emoji: '⚡', duration: '2 min', description: 'Did anything trigger you today? Log it while the details are fresh', completed: false },
                { id: 'e3', label: 'Dream Journal', route: '/dreams', emoji: '🌙', duration: '2 min', description: 'Prepare your unconscious — set an intention before sleep', completed: false },
                { id: 'e4', label: 'Self-Compassion Letter', route: '/self-compassion', emoji: '💗', duration: '3 min', description: 'One kind sentence to yourself about today. Non-negotiable.', completed: false },
            ],
        },
    ]);

    const toggleComplete = (blockIdx: number, stepId: string) => {
        setBlocks(prev => prev.map((block, bi) =>
            bi === blockIdx
                ? { ...block, steps: block.steps.map(s => s.id === stepId ? { ...s, completed: !s.completed } : s) }
                : block
        ));
    };

    const totalSteps = blocks.reduce((sum, b) => sum + b.steps.length, 0);
    const completedSteps = blocks.reduce((sum, b) => sum + b.steps.filter(s => s.completed).length, 0);
    const progressPct = totalSteps > 0 ? Math.round((completedSteps / totalSteps) * 100) : 0;
    const totalMinutes = useMemo(() => blocks.reduce((sum, b) => sum + b.steps.reduce((s, step) => s + parseInt(step.duration), 0), 0), [blocks]);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-amber-950/8 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] bg-indigo-950/8 rounded-full blur-[140px]" />
                <div className="absolute top-[30%] right-[-15%] w-[35%] h-[35%] bg-cyan-950/6 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                {/* Header */}
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Daily Ritual</h1>
                        <p className="text-xs text-white/20 mt-0.5">Your guided path through self-awareness — morning, midday, evening</p>
                    </div>
                    <motion.div
                        animate={{ rotate: [0, 15, -15, 0], scale: [1, 1.1, 1] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        <Sparkles className="w-6 h-6 text-amber-400/60" />
                    </motion.div>
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-4 gap-3 mb-6">
                    {[
                        { icon: Flame, label: 'Streak', value: '12', accent: 'text-amber-400', bg: 'bg-amber-500/10' },
                        { icon: Trophy, label: 'Best Streak', value: '28', accent: 'text-yellow-400', bg: 'bg-yellow-500/10' },
                        { icon: Timer, label: 'Today', value: `${totalMinutes}m`, accent: 'text-cyan-400', bg: 'bg-cyan-500/10' },
                        { icon: Star, label: 'Mastery', value: '73%', accent: 'text-indigo-400', bg: 'bg-indigo-500/10' },
                    ].map(stat => (
                        <div key={stat.label} className="p-3 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <stat.icon className={`w-4 h-4 ${stat.accent} mx-auto mb-1.5`} />
                            <p className="text-lg font-light text-white">{stat.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider mt-0.5">{stat.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Progress Bar */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.02] p-5 mb-8">
                    <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                            <Zap className="w-3.5 h-3.5 text-amber-400" />
                            <span className="text-xs text-white/20">Today's Progress</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-sm font-mono text-white">{completedSteps}/{totalSteps}</span>
                            <span className="text-[10px] text-white/15">({progressPct}%)</span>
                        </div>
                    </div>
                    <div className="h-2.5 bg-white/[0.03] rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${progressPct}%` }}
                            transition={{ duration: 0.8 }}
                            className="h-full rounded-full bg-gradient-to-r from-amber-500/60 via-cyan-500/60 to-indigo-500/60 relative"
                        >
                            {progressPct > 0 && (
                                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-1 h-4 bg-white/30 rounded-full" />
                            )}
                        </motion.div>
                    </div>
                    <AnimatePresence>
                        {progressPct === 100 && (
                            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }}
                                className="mt-3 p-3 rounded-xl bg-emerald-500/[0.06] border border-emerald-500/15 text-center">
                                <p className="text-xs text-emerald-400">✨ All rituals complete. You showed up for yourself today.</p>
                                <p className="text-[10px] text-emerald-500/60 mt-1">This consistency compounds. You're building the neural pathways of awareness.</p>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>

                {/* Active Phase Indicator */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }}
                    className="flex items-center gap-2 mb-6">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                    <span className="text-[10px] text-emerald-400 uppercase tracking-[0.15em] font-medium">
                        {['Morning Phase Active', 'Midday Phase Active', 'Evening Phase Active'][activePhase]}
                    </span>
                    <div className="flex-1 h-px bg-white/[0.03]" />
                    <span className="text-[10px] text-white/15">
                        {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                </motion.div>

                {/* Ritual Blocks */}
                <div className="space-y-8">
                    {blocks.map((block, bi) => {
                        const Icon = block.icon;
                        const blockCompleted = block.steps.every(s => s.completed);
                        const blockProgress = block.steps.filter(s => s.completed).length;
                        const isActive = bi === activePhase;
                        const blockMinutes = block.steps.reduce((s, step) => s + parseInt(step.duration), 0);

                        return (
                            <motion.div key={block.name} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + bi * 0.1 }}
                                className={`rounded-[2rem] border ${blockCompleted ? 'border-emerald-500/20' : isActive ? block.border + ' ' + block.glow : block.border} bg-white/[0.015] overflow-hidden ${isActive ? 'ring-1 ring-white/[0.04]' : ''}`}>
                                {/* Block Header */}
                                <div className="p-6 pb-4 flex items-center gap-4">
                                    <motion.div
                                        animate={isActive ? { scale: [1, 1.08, 1] } : {}}
                                        transition={{ duration: 3, repeat: Infinity }}
                                        className={`p-2.5 rounded-xl ${block.bg} ${isActive ? 'ring-1 ring-white/[0.06]' : ''}`}
                                    >
                                        <Icon className={`w-5 h-5 ${block.color}`} />
                                    </motion.div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <h2 className="text-base font-medium text-white">{block.name}</h2>
                                            {blockCompleted && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
                                            {isActive && !blockCompleted && (
                                                <span className="px-2 py-0.5 rounded-full bg-white/[0.04] text-[8px] text-white/60 uppercase tracking-wider font-medium">Now</span>
                                            )}
                                        </div>
                                        <div className="flex items-center gap-2 mt-0.5">
                                            <Clock className="w-2.5 h-2.5 text-white/15" />
                                            <span className="text-[10px] text-white/15">{block.timeRange}</span>
                                            <span className="text-[10px] text-white/10">•</span>
                                            <span className="text-[10px] text-white/15">{blockProgress}/{block.steps.length} done</span>
                                            <span className="text-[10px] text-white/10">•</span>
                                            <span className="text-[10px] text-white/15">{blockMinutes} min total</span>
                                        </div>
                                    </div>
                                    {/* Mini progress ring */}
                                    <div className="relative w-10 h-10 shrink-0">
                                        <svg viewBox="0 0 36 36" className="w-full h-full">
                                            <circle cx="18" cy="18" r="15" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="2" />
                                            <motion.circle
                                                cx="18" cy="18" r="15"
                                                fill="none"
                                                stroke={blockCompleted ? '#34d399' : isActive ? '#818cf8' : 'rgba(255,255,255,0.1)'}
                                                strokeWidth="2"
                                                strokeLinecap="round"
                                                strokeDasharray={2 * Math.PI * 15}
                                                initial={{ strokeDashoffset: 2 * Math.PI * 15 }}
                                                animate={{ strokeDashoffset: 2 * Math.PI * 15 * (1 - blockProgress / block.steps.length) }}
                                                transition={{ duration: 0.6 }}
                                                transform="rotate(-90 18 18)"
                                            />
                                        </svg>
                                        <span className="absolute inset-0 flex items-center justify-center text-[9px] text-white/30 font-mono">
                                            {Math.round((blockProgress / block.steps.length) * 100)}%
                                        </span>
                                    </div>
                                </div>
                                <p className="px-6 text-xs text-white/20 mb-4">{block.description}</p>

                                {/* Steps */}
                                <div className="px-4 pb-4 space-y-2">
                                    {block.steps.map((step, si) => (
                                        <motion.div key={step.id}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: 0.3 + bi * 0.1 + si * 0.04 }}
                                            className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all group ${step.completed
                                                ? 'border-emerald-500/15 bg-emerald-500/[0.03]'
                                                : 'border-white/[0.04] bg-white/[0.01] hover:bg-white/[0.03] hover:border-white/[0.05]'
                                                }`}>
                                            {/* Checkbox */}
                                            <motion.button
                                                whileHover={{ scale: 1.15 }}
                                                whileTap={{ scale: 0.9 }}
                                                onClick={() => toggleComplete(bi, step.id)}
                                                className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all ${step.completed
                                                    ? 'border-emerald-400 bg-emerald-500/20'
                                                    : 'border-white/20 hover:border-white/40'
                                                    }`}>
                                                {step.completed && <CheckCircle2 className="w-3 h-3 text-emerald-400" />}
                                            </motion.button>

                                            {/* Emoji */}
                                            <span className="text-lg">{step.emoji}</span>

                                            {/* Content */}
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <span className={`text-sm font-medium ${step.completed ? 'text-white/20 line-through' : 'text-white'}`}>
                                                        {step.label}
                                                    </span>
                                                    <span className="text-[9px] text-white/15 px-1.5 py-0.5 rounded-md bg-white/[0.03]">{step.duration}</span>
                                                </div>
                                                <p className="text-[10px] text-white/15 leading-relaxed mt-0.5">{step.description}</p>
                                            </div>

                                            {/* Go button */}
                                            {!step.completed && (
                                                <motion.button
                                                    whileHover={{ scale: 1.1, x: 2 }}
                                                    onClick={() => navigate(step.route)}
                                                    className="p-1.5 rounded-lg bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors shrink-0 opacity-60 group-hover:opacity-100">
                                                    <ChevronRight className="w-3.5 h-3.5 text-white/30" />
                                                </motion.button>
                                            )}
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Consistency Tracker */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                    className="mt-8 p-6 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-4">
                        <Heart className="w-4 h-4 text-rose-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">7-Day Consistency</span>
                    </div>
                    <div className="flex gap-2">
                        {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, i) => {
                            const isCompleted = i < 5; // Mock: M-F completed
                            const isToday = i === new Date().getDay() - 1;
                            return (
                                <div key={day} className="flex-1 text-center">
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        animate={{ scale: 1 }}
                                        transition={{ delay: 0.7 + i * 0.05 }}
                                        className={`w-8 h-8 mx-auto rounded-xl flex items-center justify-center mb-1.5 border transition-all ${isCompleted
                                                ? 'bg-emerald-500/15 border-emerald-500/20'
                                                : isToday
                                                    ? 'bg-indigo-500/10 border-indigo-500/20 ring-1 ring-indigo-500/10'
                                                    : 'bg-white/[0.02] border-white/[0.04]'
                                            }`}
                                    >
                                        {isCompleted ? (
                                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
                                        ) : isToday ? (
                                            <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                                        ) : (
                                            <span className="w-1.5 h-1.5 rounded-full bg-white/10" />
                                        )}
                                    </motion.div>
                                    <span className={`text-[9px] ${isToday ? 'text-indigo-400 font-medium' : 'text-white/15'}`}>{day}</span>
                                </div>
                            );
                        })}
                    </div>
                    <div className="flex items-center justify-between mt-4 pt-3 border-t border-white/[0.04]">
                        <span className="text-[10px] text-white/15">This week: 5/7 days</span>
                        <span className="text-[10px] text-emerald-400">71% completion rate ↑</span>
                    </div>
                </motion.div>

                {/* Footer wisdom */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
                    className="text-center mt-12 mb-12">
                    <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-white/[0.02] border border-white/[0.04] flex items-center justify-center">
                        <span className="text-lg">🕯️</span>
                    </div>
                    <p className="text-white/20 text-sm italic leading-relaxed max-w-md mx-auto">"{dailyQuote.text}"</p>
                    <p className="text-white/10 text-xs mt-2">— {dailyQuote.author}</p>
                </motion.div>
            </div>
        </div>
    );
}

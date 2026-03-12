import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Brain, TrendingUp, AlertTriangle, Sparkles, ChevronLeft, ChevronRight, Calendar } from 'lucide-react';

interface WeekInsight {
    weekLabel: string;
    dateRange: string;
    overallMood: string;
    moodEmoji: string;
    authenticityDelta: number;
    toolsUsed: number;
    streakDays: number;
    patterns: { label: string; type: 'positive' | 'warning' | 'neutral'; detail: string }[];
    keyReflection: string;
    growthAreas: string[];
    aiSummary: string;
}

const WEEKS: WeekInsight[] = [
    {
        weekLabel: 'This Week',
        dateRange: 'Feb 17 – Feb 23',
        overallMood: 'Reflective',
        moodEmoji: '🪞',
        authenticityDelta: +3,
        toolsUsed: 12,
        streakDays: 7,
        patterns: [
            { label: 'Shadow Integration', type: 'positive', detail: 'You engaged with 3 shadow work prompts this week and didn\'t skip the uncomfortable ones. This is a 40% increase from last week.' },
            { label: 'Avoidance Pattern Detected', type: 'warning', detail: 'You opened the Trigger Map twice but exited without completing the exercise. Mirror notices you tend to avoid trigger work on Tuesdays and Thursdays — possibly work-related stress days.' },
            { label: 'Vulnerability Deepening', type: 'positive', detail: 'Your average reflection depth increased from 89 to 147 words. You\'re sharing more honestly, especially in evening syncs.' },
            { label: 'Consistency Stable', type: 'neutral', detail: 'Your behavioral consistency remained at 82% — steady, but hasn\'t grown this week. Consider exploring a new tool to challenge your self-model.' },
        ],
        keyReflection: '"I realized I\'ve been performing confidence rather than feeling it. The gap between who I project and who I am is smaller now, but it still exists in professional settings."',
        growthAreas: ['Completing trigger work without avoidance', 'Exploring new tools outside comfort zone', 'Consistency in evening rituals'],
        aiSummary: 'You\'re in a deepening phase. Your shadow work engagement is accelerating, and your vulnerability in reflections is reaching new levels. The avoidance pattern around triggers is worth gentle attention — it\'s likely protecting something important. Your authenticity score rose 3 points this week, driven primarily by increased vulnerability depth.',
    },
    {
        weekLabel: 'Last Week',
        dateRange: 'Feb 10 – Feb 16',
        overallMood: 'Expanding',
        moodEmoji: '🌱',
        authenticityDelta: +5,
        toolsUsed: 15,
        streakDays: 7,
        patterns: [
            { label: 'Breakthrough Week', type: 'positive', detail: 'You explored 5 new tools — the most in any single week. Your curiosity is expanding, which correlates with higher growth trajectory scores.' },
            { label: 'Moral Compass Alignment', type: 'positive', detail: 'Your Moral Compass results this week aligned 88% with your daily behavior — up from 74% last month. You\'re walking your talk.' },
            { label: 'Sleep Pattern Correlation', type: 'neutral', detail: 'Your most insightful reflections happen between 9–11 PM. Evening syncs produce 2.3x more depth than morning ones for you.' },
        ],
        keyReflection: '"The breathwork session on Wednesday unlocked something. I cried for the first time in months — not from sadness, but from finally letting go of control."',
        growthAreas: ['Maintaining new tool exploration', 'Building on emotional release', 'Deepening morning practice'],
        aiSummary: 'A breakthrough week. The combination of new tool exploration and emotional release suggests you\'re entering a growth acceleration phase. Your authenticity score jumped 5 points — the largest single-week gain in your history. Pay attention to what unlocked during breathwork.',
    },
    {
        weekLabel: 'Two Weeks Ago',
        dateRange: 'Feb 3 – Feb 9',
        overallMood: 'Stable',
        moodEmoji: '⚖️',
        authenticityDelta: +1,
        toolsUsed: 8,
        streakDays: 5,
        patterns: [
            { label: 'Plateau Phase', type: 'neutral', detail: 'Growth metrics plateaued this week. This is normal — integration periods often follow rapid growth. Your brain is consolidating.' },
            { label: 'Relational Focus', type: 'positive', detail: 'You spent more time on Connection Depth and Soul Matches than self-focused tools. This outward turn is healthy at your stage.' },
            { label: 'Streak Broken', type: 'warning', detail: 'Your 14-day streak broke on Thursday. You returned within 24 hours. The break happened on a day you reported high stress at work.' },
        ],
        keyReflection: '"I\'m learning that growth isn\'t always dramatic. Sometimes it\'s just showing up when I don\'t want to."',
        growthAreas: ['Maintaining streak through stress', 'Balancing self-work with connection', 'Accepting plateau as progress'],
        aiSummary: 'A consolidation week. Your metrics plateaued, but this is a healthy integration phase after the growth spike two weeks prior. The relational focus suggests you\'re ready to apply internal insights to external relationships.',
    },
];

export default function WeeklyDigest() {
    const navigate = useNavigate();
    const [weekIdx, setWeekIdx] = useState(0);
    const week = WEEKS[weekIdx];

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-cyan-950/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-15%] right-[-10%] w-[40%] h-[40%] bg-indigo-950/10 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Weekly Digest</h1>
                        <p className="text-xs text-white/20 mt-0.5">AI-synthesized insights from your behavioral data</p>
                    </div>
                    <Brain className="w-6 h-6 text-cyan-400/40" />
                </header>

                {/* Week Selector */}
                <div className="flex items-center justify-between mb-6">
                    <button onClick={() => setWeekIdx(prev => Math.min(prev + 1, WEEKS.length - 1))} disabled={weekIdx >= WEEKS.length - 1}
                        className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.04] disabled:opacity-20 hover:bg-white/[0.04] transition-all duration-500">
                        <ChevronLeft className="w-4 h-4 text-white/30" />
                    </button>
                    <div className="text-center">
                        <div className="flex items-center gap-2 justify-center">
                            <Calendar className="w-3.5 h-3.5 text-white/15" />
                            <span className="text-sm text-white font-light">{week.weekLabel}</span>
                        </div>
                        <span className="text-[10px] text-white/15">{week.dateRange}</span>
                    </div>
                    <button onClick={() => setWeekIdx(prev => Math.max(prev - 1, 0))} disabled={weekIdx <= 0}
                        className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.04] disabled:opacity-20 hover:bg-white/[0.04] transition-all duration-500">
                        <ChevronRight className="w-4 h-4 text-white/30" />
                    </button>
                </div>

                <AnimatePresence mode="wait">
                    <motion.div key={week.weekLabel} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -15 }}>
                        {/* Quick Stats */}
                        <div className="grid grid-cols-4 gap-3 mb-6">
                            <div className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-4 text-center">
                                <span className="text-2xl">{week.moodEmoji}</span>
                                <p className="text-[9px] text-white/20 uppercase tracking-wider mt-1">{week.overallMood}</p>
                            </div>
                            <div className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-4 text-center">
                                <p className={`text-lg font-light ${week.authenticityDelta > 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                                    {week.authenticityDelta > 0 ? '+' : ''}{week.authenticityDelta}
                                </p>
                                <p className="text-[9px] text-white/20 uppercase tracking-wider mt-0.5">Auth Score</p>
                            </div>
                            <div className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-4 text-center">
                                <p className="text-lg font-light text-white">{week.toolsUsed}</p>
                                <p className="text-[9px] text-white/20 uppercase tracking-wider mt-0.5">Tools Used</p>
                            </div>
                            <div className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-4 text-center">
                                <p className="text-lg font-light text-white">{week.streakDays}<span className="text-xs text-white/15">/7</span></p>
                                <p className="text-[9px] text-white/20 uppercase tracking-wider mt-0.5">Streak</p>
                            </div>
                        </div>

                        {/* AI Summary */}
                        <motion.div className="rounded-2xl border border-cyan-500/10 bg-cyan-500/[0.02] p-6 mb-6">
                            <div className="flex items-center gap-2 mb-3">
                                <Sparkles className="w-4 h-4 text-cyan-400" />
                                <h3 className="text-xs font-bold text-cyan-400 uppercase tracking-[0.2em]">AI Analysis</h3>
                            </div>
                            <p className="text-sm text-white/40 leading-relaxed">{week.aiSummary}</p>
                        </motion.div>

                        {/* Patterns Detected */}
                        <div className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6 mb-6">
                            <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-4">Patterns Detected</h3>
                            <div className="space-y-3">
                                {week.patterns.map((pattern, i) => (
                                    <motion.div key={pattern.label}
                                        initial={{ opacity: 0, x: -10 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: i * 0.08 }}
                                        className={`p-4 rounded-xl border ${pattern.type === 'positive' ? 'border-emerald-500/10 bg-emerald-500/[0.02]'
                                            : pattern.type === 'warning' ? 'border-amber-500/10 bg-amber-500/[0.02]'
                                                : 'border-white/[0.04] bg-white/[0.01]'}`}
                                    >
                                        <div className="flex items-center gap-2 mb-1.5">
                                            {pattern.type === 'positive' ? <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
                                                : pattern.type === 'warning' ? <AlertTriangle className="w-3.5 h-3.5 text-amber-400" />
                                                    : <span className="w-2 h-2 rounded-full bg-slate-600" />}
                                            <span className={`text-xs font-medium ${pattern.type === 'positive' ? 'text-emerald-300'
                                                : pattern.type === 'warning' ? 'text-amber-300' : 'text-white'}`}>
                                                {pattern.label}
                                            </span>
                                        </div>
                                        <p className="text-[10px] text-white/20 leading-relaxed">{pattern.detail}</p>
                                    </motion.div>
                                ))}
                            </div>
                        </div>

                        {/* Key Reflection */}
                        <div className="rounded-2xl border border-indigo-500/10 bg-indigo-500/[0.02] p-6 mb-6">
                            <h3 className="text-xs font-bold text-indigo-400 uppercase tracking-[0.2em] mb-3">Most Revealing Reflection</h3>
                            <p className="text-sm text-white/40 italic leading-relaxed">{week.keyReflection}</p>
                        </div>

                        {/* Growth Areas */}
                        <div className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6">
                            <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-3">Focus Areas for Next Week</h3>
                            <div className="space-y-2">
                                {week.growthAreas.map((area, i) => (
                                    <div key={area} className="flex items-center gap-3">
                                        <span className="text-[10px] text-indigo-400 font-mono">{i + 1}.</span>
                                        <span className="text-xs text-white/30">{area}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}

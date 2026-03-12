import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    ArrowLeft, CheckCircle, Lock, Flame, Star, Trophy, ChevronRight,
    Sparkles, Target, Calendar, Award, Heart, Shield, Eye, Zap
} from 'lucide-react';

interface Phase {
    id: number;
    title: string;
    subtitle: string;
    dayRange: string;
    days: number[];
    emoji: string;
    gradient: string;
    color: string;
    description: string;
    unlockFeatures: string[];
}

interface Milestone {
    day: number;
    title: string;
    emoji: string;
    reward: string;
    unlocked: boolean;
}

const CURRENT_DAY = 42;

const PHASES: Phase[] = [
    {
        id: 1, title: 'The Arrival', subtitle: 'Foundation', dayRange: 'Days 1-15', days: Array.from({ length: 15 }, (_, i) => i + 1),
        emoji: '🌅', gradient: 'from-amber-500 to-orange-500', color: 'text-amber-300',
        description: 'Establish your baseline. Learn to observe without judgment. Build the daily practice of radical honesty with yourself.',
        unlockFeatures: ['Daily Questions', 'Micro Journal', 'Mood Board']
    },
    {
        id: 2, title: 'The Descent', subtitle: 'Shadow Work', dayRange: 'Days 16-30', days: Array.from({ length: 15 }, (_, i) => i + 16),
        emoji: '🌘', gradient: 'from-indigo-500 to-violet-500', color: 'text-indigo-300',
        description: 'Go beneath the surface. Confront the parts of yourself you have been avoiding. This is where the real work begins.',
        unlockFeatures: ['Shadow Work', 'Trigger Map', 'Inner Critic', 'Core Beliefs']
    },
    {
        id: 3, title: 'The Fire', subtitle: 'Transformation', dayRange: 'Days 31-45', days: Array.from({ length: 15 }, (_, i) => i + 31),
        emoji: '🔥', gradient: 'from-rose-500 to-red-500', color: 'text-rose-300',
        description: 'Burn away what no longer serves you. Cognitive restructuring, behavioral pattern breaking, and emotional alchemy.',
        unlockFeatures: ['Cognitive Restructuring', 'Behavior Decoder', 'Forgiveness Lab']
    },
    {
        id: 4, title: 'The Connection', subtitle: 'Relationships', dayRange: 'Days 46-60', days: Array.from({ length: 15 }, (_, i) => i + 46),
        emoji: '🤝', gradient: 'from-emerald-500 to-teal-500', color: 'text-emerald-300',
        description: 'Apply your inner work to relationships. Authentic connection requires the vulnerability you have been building.',
        unlockFeatures: ['Connection Chat', 'Compatibility Dive', 'Relationship Map', 'Attachment Style']
    },
    {
        id: 5, title: 'The Vision', subtitle: 'Purpose', dayRange: 'Days 61-75', days: Array.from({ length: 15 }, (_, i) => i + 61),
        emoji: '🔮', gradient: 'from-purple-500 to-fuchsia-500', color: 'text-purple-300',
        description: 'With clarity comes vision. Define your values, align your actions, and architect the life that reflects who you truly are.',
        unlockFeatures: ['Values Hierarchy', 'Life Chapters', 'Philosophy Garden', 'Peak Experiences']
    },
    {
        id: 6, title: 'The Integration', subtitle: 'Mastery', dayRange: 'Days 76-90', days: Array.from({ length: 15 }, (_, i) => i + 76),
        emoji: '🪞', gradient: 'from-cyan-500 to-sky-500', color: 'text-cyan-300',
        description: 'Everything comes together. Your narrative crystallizes. You become the person who no longer needs the mirror - you are the mirror.',
        unlockFeatures: ['Personal Narrative', 'Time Capsule', 'Insight Cards', 'Personality DNA']
    },
];

const MILESTONES: Milestone[] = [
    { day: 1, title: 'First Step', emoji: '👣', reward: 'Profile Created', unlocked: true },
    { day: 7, title: 'One Week In', emoji: '🌱', reward: 'Unlock Mood Board', unlocked: true },
    { day: 14, title: 'Two Weeks', emoji: '🔑', reward: 'Shadow Work Access', unlocked: true },
    { day: 21, title: 'The Hard Part', emoji: '⚡', reward: 'Trigger Map', unlocked: true },
    { day: 30, title: 'One Month', emoji: '🏔️', reward: 'Bronze Tier', unlocked: true },
    { day: 42, title: 'Deepening', emoji: '💎', reward: 'Silver Tier', unlocked: true },
    { day: 60, title: 'Two Months', emoji: '🌟', reward: 'Gold Tier', unlocked: false },
    { day: 75, title: 'The Vision', emoji: '🔮', reward: 'Diamond Tier', unlocked: false },
    { day: 90, title: 'Graduation', emoji: '🏆', reward: 'Mirror Master', unlocked: false },
];

export default function NinetyDayJourney() {
    const navigate = useNavigate();
    const [expandedPhase, setExpandedPhase] = useState<number | null>(3); // Current phase
    const [showMilestone, setShowMilestone] = useState<Milestone | null>(null);

    const currentPhase = PHASES.find(p => CURRENT_DAY >= p.days[0] && CURRENT_DAY <= p.days[p.days.length - 1]) || PHASES[2];
    const overallProgress = (CURRENT_DAY / 90) * 100;
    const phaseProgress = currentPhase ? ((CURRENT_DAY - currentPhase.days[0] + 1) / currentPhase.days.length) * 100 : 0;

    return (
        <div className="min-h-screen bg-[#020108] text-white relative overflow-hidden font-sans">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-15%] w-[55%] h-[55%] rounded-full bg-indigo-950/8 blur-[160px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[45%] h-[45%] rounded-full bg-purple-950/10 blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                {/* Header */}
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">90-Day Journey</h1>
                        <p className="text-xs text-white/20 mt-0.5">Your transformation, one day at a time</p>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/10 border border-amber-500/15">
                        <Flame className="w-3.5 h-3.5 text-amber-400" />
                        <span className="text-xs text-amber-300 font-bold">Day {CURRENT_DAY}</span>
                    </div>
                </header>

                {/* Hero Progress */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-3xl border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-8 mb-8 text-center"
                >
                    {/* Progress Ring */}
                    <div className="relative w-32 h-32 mx-auto mb-6">
                        <svg viewBox="0 0 128 128" className="w-full h-full -rotate-90">
                            <circle cx="64" cy="64" r="56" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="4" />
                            <motion.circle cx="64" cy="64" r="56" fill="none" stroke="url(#journeyGrad)" strokeWidth="4"
                                strokeLinecap="round"
                                strokeDasharray={2 * Math.PI * 56}
                                initial={{ strokeDashoffset: 2 * Math.PI * 56 }}
                                animate={{ strokeDashoffset: 2 * Math.PI * 56 * (1 - overallProgress / 100) }}
                                transition={{ duration: 2 }}
                            />
                            <defs>
                                <linearGradient id="journeyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                    <stop offset="0%" stopColor="#818cf8" />
                                    <stop offset="50%" stopColor="#a78bfa" />
                                    <stop offset="100%" stopColor="#f472b6" />
                                </linearGradient>
                            </defs>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <span className="text-3xl font-light text-white">{CURRENT_DAY}</span>
                            <span className="text-[9px] text-white/20 uppercase tracking-wider">of 90</span>
                        </div>
                    </div>

                    <h2 className={`text-lg font-light ${currentPhase.color} mb-1`}>
                        {currentPhase.emoji} {currentPhase.title}
                    </h2>
                    <p className="text-xs text-white/20 mb-4">{currentPhase.subtitle} - {currentPhase.dayRange}</p>

                    {/* Phase progress bar */}
                    <div className="max-w-xs mx-auto">
                        <div className="h-1.5 bg-white/[0.03] rounded-full overflow-hidden mb-1">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${phaseProgress}%` }}
                                transition={{ duration: 1.5 }}
                                className={`h-full rounded-full bg-gradient-to-r ${currentPhase.gradient}`}
                            />
                        </div>
                        <p className="text-[9px] text-white/15">{Math.round(phaseProgress)}% through this phase</p>
                    </div>

                    {/* Quick stats */}
                    <div className="grid grid-cols-4 gap-4 mt-6 pt-6 border-t border-white/[0.04]">
                        {[
                            { icon: Calendar, label: 'Days Left', value: 90 - CURRENT_DAY, color: 'text-indigo-400' },
                            { icon: Flame, label: 'Streak', value: 12, color: 'text-amber-400' },
                            { icon: Target, label: 'Phase', value: `${currentPhase.id}/6`, color: 'text-purple-400' },
                            { icon: Shield, label: 'Tier', value: 'Silver', color: 'text-white/40' },
                        ].map(s => (
                            <div key={s.label} className="text-center">
                                <s.icon className={`w-3.5 h-3.5 ${s.color} mx-auto mb-1 opacity-60`} />
                                <p className="text-sm font-light text-white">{s.value}</p>
                                <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Milestones Timeline */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6 mb-8"
                >
                    <div className="flex items-center gap-2 mb-5">
                        <Trophy className="w-4 h-4 text-amber-400" />
                        <h3 className="text-sm font-medium text-white">Milestones</h3>
                    </div>
                    <div className="flex items-center gap-1 overflow-x-auto pb-2">
                        {MILESTONES.map((m, i) => (
                            <motion.button
                                key={m.day}
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.3 + i * 0.04 }}
                                onClick={() => m.unlocked ? setShowMilestone(m) : null}
                                className={`shrink-0 flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all ${m.unlocked
                                    ? 'hover:bg-white/[0.03] cursor-pointer'
                                    : 'opacity-30 cursor-not-allowed'
                                    } ${m.day === CURRENT_DAY ? 'bg-white/[0.03] ring-1 ring-indigo-400/30' : ''}`}
                            >
                                <span className="text-lg">{m.unlocked ? m.emoji : '🔒'}</span>
                                <span className="text-[8px] text-white/20">Day {m.day}</span>
                            </motion.button>
                        ))}
                    </div>
                </motion.div>

                {/* Phases */}
                <div className="space-y-3 mb-8">
                    <div className="flex items-center gap-2 mb-2">
                        <Star className="w-4 h-4 text-indigo-400" />
                        <h3 className="text-sm font-medium text-white">The Six Phases</h3>
                    </div>
                    {PHASES.map((phase, i) => {
                        const isComplete = CURRENT_DAY > phase.days[phase.days.length - 1];
                        const isCurrent = CURRENT_DAY >= phase.days[0] && CURRENT_DAY <= phase.days[phase.days.length - 1];
                        const isLocked = CURRENT_DAY < phase.days[0];
                        const isExpanded = expandedPhase === phase.id;

                        return (
                            <motion.div
                                key={phase.id}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + i * 0.05 }}
                            >
                                <button
                                    onClick={() => setExpandedPhase(isExpanded ? null : phase.id)}
                                    className={`w-full text-left rounded-2xl border transition-all ${isLocked ? 'opacity-40' : ''}
                                        ${isExpanded ? 'border-white/[0.05] bg-white/[0.025]' : 'border-white/[0.04] bg-white/[0.01] hover:bg-white/[0.02]'}
                                        ${isCurrent ? 'ring-1 ring-indigo-400/20' : ''}`}
                                >
                                    <div className="p-5">
                                        <div className="flex items-center gap-3">
                                            <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg shrink-0 ${isComplete ? 'bg-emerald-500/10' : `bg-gradient-to-br ${phase.gradient} opacity-80`}`}>
                                                {isComplete ? <CheckCircle className="w-5 h-5 text-emerald-400" /> : isLocked ? <Lock className="w-4 h-4 text-white/30" /> : phase.emoji}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2">
                                                    <h4 className="text-sm font-medium text-white">{phase.title}</h4>
                                                    <span className="text-[9px] text-white/15">{phase.dayRange}</span>
                                                    {isCurrent && (
                                                        <span className="text-[7px] px-1.5 py-0.5 rounded-full bg-indigo-500/15 text-indigo-300 border border-indigo-500/20 font-bold uppercase tracking-wider">
                                                            Active
                                                        </span>
                                                    )}
                                                </div>
                                                <p className="text-[10px] text-white/20">{phase.subtitle}</p>
                                            </div>
                                            <ChevronRight className={`w-4 h-4 text-white/15 transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                                        </div>

                                        {/* Day dots */}
                                        {isCurrent && (
                                            <div className="flex gap-1 mt-3 flex-wrap">
                                                {phase.days.map(day => (
                                                    <div key={day}
                                                        className={`w-5 h-5 rounded-md text-[8px] flex items-center justify-center transition-all ${day < CURRENT_DAY ? 'bg-emerald-500/20 text-emerald-300' :
                                                            day === CURRENT_DAY ? `bg-gradient-to-br ${phase.gradient} text-white font-bold` :
                                                                'bg-white/[0.03] text-white/10'}`}
                                                    >
                                                        {day}
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>

                                    {isExpanded && !isLocked && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            className="px-5 pb-5 border-t border-white/[0.04]"
                                        >
                                            <p className="text-xs text-white/30 leading-relaxed mt-4 mb-4 font-light">{phase.description}</p>
                                            <div>
                                                <p className="text-[9px] text-indigo-400/80 uppercase tracking-[0.15em] font-bold mb-2">
                                                    <Sparkles className="w-3 h-3 inline mr-1" />Unlocked Features
                                                </p>
                                                <div className="flex flex-wrap gap-1.5">
                                                    {phase.unlockFeatures.map(f => (
                                                        <span key={f} className="px-2.5 py-1 rounded-lg text-[10px] bg-white/[0.03] border border-white/[0.04] text-white/30">
                                                            {f}
                                                        </span>
                                                    ))}
                                                </div>
                                            </div>
                                        </motion.div>
                                    )}
                                </button>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Today's Task */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="rounded-2xl border border-indigo-500/10 bg-indigo-500/[0.02] p-6 mb-8"
                >
                    <div className="flex items-center gap-2 mb-4">
                        <Zap className="w-4 h-4 text-indigo-400" />
                        <h3 className="text-sm font-medium text-white">Today's Challenge</h3>
                        <span className="text-[9px] text-indigo-400/60 ml-auto">Day {CURRENT_DAY}</span>
                    </div>
                    <p className="text-sm text-white/40 leading-relaxed mb-4 font-light">
                        Write down three things you have been telling yourself that are not true.
                        For each one, write the truth underneath it. Sit with the difference.
                    </p>
                    <div className="flex gap-3">
                        <motion.button
                            whileHover={{ scale: 1.02 }}
                            onClick={() => navigate('/micro-journal')}
                            className="flex-1 py-2.5 rounded-xl bg-indigo-500/15 border border-indigo-500/20 text-indigo-300 text-xs font-medium flex items-center justify-center gap-1.5"
                        >
                            <Eye className="w-3.5 h-3.5" /> Start in Journal
                        </motion.button>
                        <button className="px-4 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.04] text-white/20 text-xs hover:text-white transition-colors">
                            Skip Today
                        </button>
                    </div>
                </motion.div>

                {/* CTA */}
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => navigate('/narrative')}
                    className="w-full py-3 rounded-xl bg-white/[0.03] border border-white/[0.04] text-white/30 text-sm flex items-center justify-center gap-2 hover:bg-white/[0.05] transition-all mb-12"
                >
                    <Heart className="w-4 h-4" /> View Your Narrative
                </motion.button>
            </div>

            {/* Milestone Modal */}
            <AnimatePresence>
                {showMilestone && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
                        onClick={() => setShowMilestone(null)}>
                        <motion.div
                            initial={{ scale: 0.8, y: 30 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0.8, y: 30 }}
                            onClick={e => e.stopPropagation()}
                            className="w-full max-w-sm rounded-3xl border border-white/[0.05] bg-[#0a0f1e] p-8 text-center"
                        >
                            <motion.span
                                animate={{ scale: [1, 1.3, 1], rotate: [0, 10, -10, 0] }}
                                transition={{ duration: 1, repeat: 2 }}
                                className="text-5xl block mb-4"
                            >
                                {showMilestone.emoji}
                            </motion.span>
                            <h3 className="text-xl font-light text-white mb-1">{showMilestone.title}</h3>
                            <p className="text-[10px] text-white/15 uppercase tracking-wider mb-4">Day {showMilestone.day} Milestone</p>
                            <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] mb-6">
                                <Award className="w-5 h-5 text-amber-400 mx-auto mb-2" />
                                <p className="text-sm text-amber-300">{showMilestone.reward}</p>
                            </div>
                            <button onClick={() => setShowMilestone(null)}
                                className="px-6 py-2 rounded-xl border border-white/10 text-white text-sm hover:bg-white/[0.03] transition-all duration-500">
                                Continue
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}

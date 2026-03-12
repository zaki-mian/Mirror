import { motion } from 'framer-motion';
import { CheckCircle, Lock, Star, Crown, Flame, Diamond, Heart, Zap, Award, Target } from 'lucide-react';

interface JourneyMapProps {
    currentDay: number;
    streak: number;
}

const MILESTONES = [
    { day: 1, label: 'First Reflection', icon: Star, color: 'text-indigo-400', description: 'You took the first step' },
    { day: 3, label: 'Commitment', icon: Flame, color: 'text-orange-400', description: '3 days of truth' },
    { day: 7, label: 'Inner Voice', icon: Heart, color: 'text-rose-400', description: 'Your patterns emerge' },
    { day: 14, label: 'Pattern Recognition', icon: Zap, color: 'text-amber-400', description: 'AI begins to see you' },
    { day: 21, label: 'Habit Formed', icon: Target, color: 'text-emerald-400', description: 'Self-awareness is a habit now' },
    { day: 30, label: 'Silver Ascension', icon: Award, color: 'text-white/40', description: 'You earned Silver tier' },
    { day: 45, label: 'Deep Resonance', icon: Heart, color: 'text-pink-400', description: 'Matching precision peaks' },
    { day: 60, label: 'Gold Candidate', icon: Crown, color: 'text-amber-300', description: 'Top 10% consistency' },
    { day: 75, label: 'Soul Mastery', icon: Star, color: 'text-purple-400', description: 'Your signature is unique' },
    { day: 90, label: 'Diamond Soul', icon: Diamond, color: 'text-cyan-300', description: 'The rarest tier. The real you.' },
];

export function JourneyMap({ currentDay, streak }: JourneyMapProps) {
    const progress = Math.min((currentDay / 90) * 100, 100);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h3 className="text-lg font-light text-white tracking-tight">Your 90-Day Journey</h3>
                    <p className="text-xs text-white/20 mt-0.5">Every day reveals more of who you truly are</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/8 border border-amber-500/15">
                        <Flame className="w-3.5 h-3.5 text-amber-400" />
                        <span className="text-amber-300 text-xs font-bold">{streak}</span>
                    </div>
                    <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-indigo-500/8 border border-indigo-500/15">
                        <span className="text-indigo-300 text-xs font-bold">Day {currentDay}/90</span>
                    </div>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="relative">
                <div className="h-2 bg-white/[0.03] rounded-full overflow-hidden">
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ duration: 2, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 relative"
                    >
                        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-[0_0_12px_rgba(255,255,255,0.6)]" />
                    </motion.div>
                </div>

                {/* Milestone Dots on the bar */}
                <div className="absolute inset-0 flex items-center pointer-events-none">
                    {MILESTONES.map((m) => (
                        <div
                            key={m.day}
                            className="absolute top-1/2 -translate-y-1/2"
                            style={{ left: `${(m.day / 90) * 100}%` }}
                        >
                            <div className={`w-1.5 h-1.5 rounded-full ${currentDay >= m.day ? 'bg-white' : 'bg-white/20'}`} />
                        </div>
                    ))}
                </div>
            </div>

            {/* Milestone Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                {MILESTONES.map((m, i) => {
                    const unlocked = currentDay >= m.day;
                    const current = currentDay >= m.day && (i === MILESTONES.length - 1 || currentDay < MILESTONES[i + 1].day);
                    return (
                        <motion.div
                            key={m.day}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.05 }}
                            className={`relative p-3 rounded-xl border text-center transition-all ${current
                                    ? 'border-indigo-500/30 bg-indigo-500/8 shadow-[0_0_20px_rgba(99,102,241,0.1)]'
                                    : unlocked
                                        ? 'border-white/[0.04] bg-white/[0.02]'
                                        : 'border-white/[0.03] bg-white/[0.005] opacity-40'
                                }`}
                        >
                            <div className="flex justify-center mb-2">
                                {unlocked ? (
                                    current ? (
                                        <motion.div
                                            animate={{ scale: [1, 1.15, 1] }}
                                            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                                        >
                                            <m.icon className={`w-5 h-5 ${m.color}`} />
                                        </motion.div>
                                    ) : (
                                        <CheckCircle className="w-5 h-5 text-emerald-400/60" />
                                    )
                                ) : (
                                    <Lock className="w-4 h-4 text-white/15" />
                                )}
                            </div>
                            <div className="text-[10px] font-bold text-white/30 tracking-wide uppercase mb-0.5">Day {m.day}</div>
                            <div className={`text-[10px] font-medium ${unlocked ? 'text-white' : 'text-white/15'} leading-tight`}>
                                {m.label}
                            </div>
                            {current && (
                                <div className="text-[9px] text-indigo-300/70 mt-1">{m.description}</div>
                            )}
                        </motion.div>
                    );
                })}
            </div>
        </div>
    );
}

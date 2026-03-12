import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Sun, Moon, Coffee, Pen, Heart, Brain, Eye, Wind, Check, Flame } from 'lucide-react';

interface Ritual {
    id: string;
    icon: React.ComponentType<{ className?: string }>;
    time: 'morning' | 'evening';
    title: string;
    description: string;
    duration: string;
    completed: boolean;
}

const DEFAULT_RITUALS: Ritual[] = [
    { id: 'gratitude', icon: Heart, time: 'morning', title: 'Gratitude Reflection', description: 'Name 3 things you\'re genuinely grateful for — not what you should be grateful for.', duration: '2 min', completed: false },
    { id: 'intention', icon: Sun, time: 'morning', title: 'Set Today\'s Intention', description: 'What is the one truth you want to embody today? Not a goal — a way of being.', duration: '1 min', completed: false },
    { id: 'breathe', icon: Wind, time: 'morning', title: 'Conscious Breathing', description: '4-7-8 breathing: inhale for 4 counts, hold for 7, exhale for 8. Three cycles.', duration: '3 min', completed: false },
    { id: 'mirror', icon: Eye, time: 'morning', title: 'Mirror Moment', description: 'Look at yourself. Not your hair. Not your clothes. Your eyes. Say: "I see you." Mean it.', duration: '1 min', completed: false },
    { id: 'oracle', icon: Brain, time: 'morning', title: 'Oracle Sync', description: 'Complete your daily reflection. Be more honest than yesterday.', duration: '5 min', completed: false },
    { id: 'review', icon: Pen, time: 'evening', title: 'Evening Review', description: 'What was the most honest moment of your day? What was the most performative?', duration: '3 min', completed: false },
    { id: 'compassion', icon: Heart, time: 'evening', title: 'Self-Compassion Check', description: 'Name one thing you did imperfectly today. Now forgive yourself for it — out loud.', duration: '2 min', completed: false },
    { id: 'disconnect', icon: Moon, time: 'evening', title: 'Digital Sunset', description: 'Put away your phone for the last 30 minutes before sleep. Let your thoughts settle.', duration: '30 min', completed: false },
];

export default function Rituals() {
    const navigate = useNavigate();
    const [rituals, setRituals] = useState(DEFAULT_RITUALS);

    const toggleRitual = (id: string) => {
        setRituals(rituals.map(r => r.id === id ? { ...r, completed: !r.completed } : r));
    };

    const morningRituals = rituals.filter(r => r.time === 'morning');
    const eveningRituals = rituals.filter(r => r.time === 'evening');
    const completedCount = rituals.filter(r => r.completed).length;
    const progress = (completedCount / rituals.length) * 100;

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[45%] h-[45%] bg-amber-950/10 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Daily Rituals</h1>
                        <p className="text-xs text-white/20 mt-0.5">Small daily acts of self-honesty</p>
                    </div>
                    <Coffee className="w-6 h-6 text-amber-400/40" />
                </header>

                {/* Progress */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-6 mb-8">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-sm text-white/30">Today's Progress</span>
                        <div className="flex items-center gap-2">
                            <Flame className={`w-4 h-4 ${completedCount === rituals.length ? 'text-amber-400' : 'text-white/15'}`} />
                            <span className="text-xs text-white font-bold">{completedCount}/{rituals.length}</span>
                        </div>
                    </div>
                    <div className="h-2 bg-white/[0.03] rounded-full overflow-hidden">
                        <motion.div
                            animate={{ width: `${progress}%` }}
                            transition={{ duration: 0.5 }}
                            className={`h-full rounded-full transition-all ${completedCount === rituals.length
                                    ? 'bg-gradient-to-r from-amber-400 to-orange-400'
                                    : 'bg-gradient-to-r from-indigo-500 to-purple-500'
                                }`}
                        />
                    </div>
                    {completedCount === rituals.length && (
                        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                            className="text-amber-400 text-xs mt-3 text-center font-medium">
                            ✨ All rituals complete. You honored yourself today.
                        </motion.p>
                    )}
                </motion.div>

                {/* Morning Rituals */}
                <div className="mb-8">
                    <div className="flex items-center gap-2 mb-4 px-1">
                        <Sun className="w-4 h-4 text-amber-400" />
                        <span className="text-xs font-bold text-amber-400/80 uppercase tracking-[0.2em]">Morning Rituals</span>
                    </div>
                    <div className="space-y-2">
                        {morningRituals.map((ritual, i) => (
                            <motion.button
                                key={ritual.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.05 }}
                                onClick={() => toggleRitual(ritual.id)}
                                className={`w-full p-5 rounded-2xl border flex items-start gap-4 text-left transition-all ${ritual.completed
                                        ? 'border-emerald-500/15 bg-emerald-500/[0.03]'
                                        : 'border-white/[0.05] bg-white/[0.015] hover:bg-white/[0.03]'
                                    }`}
                            >
                                <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all ${ritual.completed ? 'border-emerald-400 bg-emerald-500' : 'border-slate-600'
                                    }`}>
                                    {ritual.completed && <Check className="w-3.5 h-3.5 text-white" />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <ritual.icon className={`w-3.5 h-3.5 ${ritual.completed ? 'text-emerald-400' : 'text-white/20'}`} />
                                        <span className={`text-sm font-medium ${ritual.completed ? 'text-emerald-300 line-through opacity-70' : 'text-white'}`}>
                                            {ritual.title}
                                        </span>
                                        <span className="text-[9px] text-white/15 ml-auto">{ritual.duration}</span>
                                    </div>
                                    <p className={`text-xs leading-relaxed ${ritual.completed ? 'text-white/15' : 'text-white/20'}`}>
                                        {ritual.description}
                                    </p>
                                </div>
                            </motion.button>
                        ))}
                    </div>
                </div>

                {/* Evening Rituals */}
                <div className="mb-12">
                    <div className="flex items-center gap-2 mb-4 px-1">
                        <Moon className="w-4 h-4 text-purple-400" />
                        <span className="text-xs font-bold text-purple-400/80 uppercase tracking-[0.2em]">Evening Rituals</span>
                    </div>
                    <div className="space-y-2">
                        {eveningRituals.map((ritual, i) => (
                            <motion.button
                                key={ritual.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + i * 0.05 }}
                                onClick={() => toggleRitual(ritual.id)}
                                className={`w-full p-5 rounded-2xl border flex items-start gap-4 text-left transition-all ${ritual.completed
                                        ? 'border-emerald-500/15 bg-emerald-500/[0.03]'
                                        : 'border-white/[0.05] bg-white/[0.015] hover:bg-white/[0.03]'
                                    }`}
                            >
                                <div className={`w-6 h-6 rounded-lg border-2 flex items-center justify-center shrink-0 mt-0.5 transition-all ${ritual.completed ? 'border-emerald-400 bg-emerald-500' : 'border-slate-600'
                                    }`}>
                                    {ritual.completed && <Check className="w-3.5 h-3.5 text-white" />}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <ritual.icon className={`w-3.5 h-3.5 ${ritual.completed ? 'text-emerald-400' : 'text-white/20'}`} />
                                        <span className={`text-sm font-medium ${ritual.completed ? 'text-emerald-300 line-through opacity-70' : 'text-white'}`}>
                                            {ritual.title}
                                        </span>
                                        <span className="text-[9px] text-white/15 ml-auto">{ritual.duration}</span>
                                    </div>
                                    <p className={`text-xs leading-relaxed ${ritual.completed ? 'text-white/15' : 'text-white/20'}`}>
                                        {ritual.description}
                                    </p>
                                </div>
                            </motion.button>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}

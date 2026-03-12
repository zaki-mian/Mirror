import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, Check, Brain, Heart, Shield, Flame, Target, Star, Zap, Eye, Users, BookOpen } from 'lucide-react';

const INTERESTS = [
    { id: 'shadow', label: 'Shadow Work', emoji: '🪞', desc: 'Jungian self-integration' },
    { id: 'breathwork', label: 'Breathwork', emoji: '🧘', desc: 'Nervous system regulation' },
    { id: 'dreams', label: 'Dream Analysis', emoji: '🌙', desc: 'Unconscious pattern decoding' },
    { id: 'emotions', label: 'Emotional Intelligence', emoji: '💎', desc: 'EQ & emotional vocabulary' },
    { id: 'relationships', label: 'Relationships', emoji: '💕', desc: 'Attachment, compatibility, trust' },
    { id: 'philosophy', label: 'Philosophy', emoji: '📜', desc: 'Ethics, meaning, purpose' },
    { id: 'psychology', label: 'Psychology', emoji: '🧠', desc: 'Deep behavioral analysis' },
    { id: 'somatic', label: 'Body Awareness', emoji: '🫁', desc: 'Somatic tracking & healing' },
    { id: 'habits', label: 'Habit Breaking', emoji: '⚡', desc: 'Self-sabotage & patterns' },
    { id: 'identity', label: 'Identity', emoji: '🪪', desc: 'Core beliefs & values' },
    { id: 'narrative', label: 'Life Narrative', emoji: '📖', desc: 'Rewriting your story' },
    { id: 'resilience', label: 'Resilience', emoji: '🛡️', desc: 'Bounce-back & antifragility' },
];

const GOALS = [
    { id: 'self-awareness', label: 'Deep Self-Awareness', icon: <Brain className="w-5 h-5" />, desc: 'See yourself with radical clarity', color: 'text-indigo-400 border-indigo-500/15 bg-indigo-500/[0.03]' },
    { id: 'connection', label: 'Authentic Connection', icon: <Heart className="w-5 h-5" />, desc: 'Build genuine, vulnerable bonds', color: 'text-pink-400 border-pink-500/15 bg-pink-500/[0.03]' },
    { id: 'resilience', label: 'Emotional Resilience', icon: <Shield className="w-5 h-5" />, desc: 'Turn pain into growth fuel', color: 'text-emerald-400 border-emerald-500/15 bg-emerald-500/[0.03]' },
    { id: 'growth', label: 'Continuous Growth', icon: <Flame className="w-5 h-5" />, desc: 'Never plateau, always evolve', color: 'text-amber-400 border-amber-500/15 bg-amber-500/[0.03]' },
    { id: 'purpose', label: 'Life Purpose Clarity', icon: <Target className="w-5 h-5" />, desc: 'Find your north star', color: 'text-cyan-400 border-cyan-500/15 bg-cyan-500/[0.03]' },
];

const PERSONALITY_PREVIEW = [
    { trait: 'Openness', value: 82, color: 'from-indigo-500 to-purple-500' },
    { trait: 'Depth', value: 75, color: 'from-pink-500 to-rose-500' },
    { trait: 'Resilience', value: 68, color: 'from-emerald-500 to-teal-500' },
    { trait: 'Authenticity', value: 71, color: 'from-amber-500 to-orange-500' },
];

const STEPS = ['interests', 'goals', 'ready'] as const;

export default function WelcomeFlow() {
    const navigate = useNavigate();
    const [step, setStep] = useState(0);
    const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
    const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
    const [typewriterText, setTypewriterText] = useState('');

    const fullText = "Your Mirror is calibrating...";
    useEffect(() => {
        if (step === 2) {
            let i = 0;
            const interval = setInterval(() => {
                setTypewriterText(fullText.slice(0, i + 1));
                i++;
                if (i >= fullText.length) clearInterval(interval);
            }, 50);
            return () => clearInterval(interval);
        }
    }, [step]);

    const toggleInterest = (id: string) => {
        setSelectedInterests(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };

    const toggleGoal = (id: string) => {
        setSelectedGoals(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]);
    };

    const variants = {
        enter: { opacity: 0, y: 30, filter: 'blur(8px)' },
        center: { opacity: 1, y: 0, filter: 'blur(0px)' },
        exit: { opacity: 0, y: -20, filter: 'blur(8px)' },
    };

    return (
        <div className="min-h-screen bg-[#020108] flex items-center justify-center p-6 overflow-hidden relative font-sans">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-30%] left-[-15%] w-[60%] h-[60%] bg-indigo-950/30 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-950/20 rounded-full blur-[140px]" />
                <motion.div
                    animate={{ x: [0, 30, -20, 0], y: [0, -20, 10, 0] }}
                    transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
                    className="absolute top-[20%] right-[20%] w-[25%] h-[25%] bg-pink-950/10 rounded-full blur-[140px]"
                />
            </div>

            {/* Floating particles */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
                {Array.from({ length: 20 }).map((_, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: '100vh', x: `${Math.random() * 100}vw` }}
                        animate={{ opacity: [0, 0.3, 0], y: '-10vh' }}
                        transition={{ duration: 8 + Math.random() * 12, repeat: Infinity, delay: Math.random() * 10 }}
                        className="absolute w-1 h-1 rounded-full bg-indigo-400/30"
                    />
                ))}
            </div>

            {/* Progress */}
            <div className="fixed top-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
                {STEPS.map((_, i) => (
                    <div key={i} className="flex items-center gap-2">
                        <motion.div
                            animate={{ width: step === i ? 32 : 8, backgroundColor: step >= i ? 'rgba(129,140,248,0.8)' : 'rgba(255,255,255,0.1)' }}
                            className="h-2 rounded-full transition-all duration-500"
                        />
                        {step > i && (
                            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}
                                className="w-4 h-4 rounded-full bg-indigo-500/20 flex items-center justify-center -ml-1">
                                <Check className="w-2.5 h-2.5 text-indigo-400" />
                            </motion.div>
                        )}
                    </div>
                ))}
            </div>

            {/* Step Labels */}
            <div className="fixed top-16 left-1/2 -translate-x-1/2 z-20 flex items-center gap-8">
                {['Interests', 'Goals', 'Ready'].map((label, i) => (
                    <span key={label} className={`text-[9px] uppercase tracking-[0.2em] transition-colors ${step === i ? 'text-indigo-400' : 'text-white/10'}`}>
                        {label}
                    </span>
                ))}
            </div>

            <div className="w-full max-w-lg relative z-10">
                <AnimatePresence mode="wait">
                    {/* Step 0: Interests */}
                    {step === 0 && (
                        <motion.div key="interests" variants={variants} initial="enter" animate="center" exit="exit"
                            transition={{ duration: 0.5 }} className="space-y-8">
                            <div className="text-center space-y-3">
                                <motion.div animate={{ scale: [1, 1.05, 1], rotate: [0, 5, -5, 0] }} transition={{ duration: 4, repeat: Infinity }}
                                    className="w-16 h-16 mx-auto rounded-2xl bg-indigo-500/10 border border-indigo-500/15 flex items-center justify-center">
                                    <Sparkles className="w-8 h-8 text-indigo-400" />
                                </motion.div>
                                <h2 className="text-3xl font-[200] text-white tracking-tight">What draws you inward?</h2>
                                <p className="text-white/20 text-sm">Pick 3+ areas. Mirror will personalize your journey.</p>
                            </div>

                            <div className="grid grid-cols-2 gap-2">
                                {INTERESTS.map((interest, idx) => {
                                    const selected = selectedInterests.includes(interest.id);
                                    return (
                                        <motion.button key={interest.id}
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: idx * 0.03 }}
                                            whileHover={{ scale: 1.02 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={() => toggleInterest(interest.id)}
                                            className={`p-3 rounded-xl border text-left transition-all ${selected
                                                ? 'border-indigo-500/30 bg-indigo-500/10 shadow-[0_0_20px_rgba(99,102,241,0.08)]'
                                                : 'border-white/[0.04] bg-white/[0.02] hover:bg-white/[0.03]'}`}
                                        >
                                            <div className="flex items-center gap-2">
                                                <span className="text-lg">{interest.emoji}</span>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-xs font-medium text-white">{interest.label}</p>
                                                    <p className="text-[9px] text-white/15">{interest.desc}</p>
                                                </div>
                                                {selected && (
                                                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                                                        <Check className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                                                    </motion.div>
                                                )}
                                            </div>
                                        </motion.button>
                                    );
                                })}
                            </div>

                            <div className="space-y-2">
                                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                                    onClick={() => setStep(1)}
                                    disabled={selectedInterests.length < 3}
                                    className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-lg rounded-2xl transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(99,102,241,0.15)]">
                                    Continue <ArrowRight className="w-5 h-5" />
                                </motion.button>
                                <p className="text-center text-[10px] text-white/15">
                                    {selectedInterests.length < 3
                                        ? `Select ${3 - selectedInterests.length} more to continue`
                                        : `${selectedInterests.length} selected ✓`
                                    }
                                </p>
                            </div>
                        </motion.div>
                    )}

                    {/* Step 1: Goals */}
                    {step === 1 && (
                        <motion.div key="goals" variants={variants} initial="enter" animate="center" exit="exit"
                            transition={{ duration: 0.5 }} className="space-y-8">
                            <div className="text-center space-y-3">
                                <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 3, repeat: Infinity }}
                                    className="w-16 h-16 mx-auto rounded-2xl bg-purple-500/10 border border-purple-500/15 flex items-center justify-center">
                                    <Target className="w-8 h-8 text-purple-400" />
                                </motion.div>
                                <h2 className="text-3xl font-[200] text-white tracking-tight">What are you seeking?</h2>
                                <p className="text-white/20 text-sm">Choose your primary intentions. These shape your Daily Ritual.</p>
                            </div>

                            <div className="space-y-3">
                                {GOALS.map((goal, idx) => {
                                    const selected = selectedGoals.includes(goal.id);
                                    return (
                                        <motion.button key={goal.id}
                                            initial={{ opacity: 0, x: -15 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: idx * 0.06 }}
                                            whileHover={{ scale: 1.01, x: 4 }}
                                            whileTap={{ scale: 0.98 }}
                                            onClick={() => toggleGoal(goal.id)}
                                            className={`w-full flex items-center gap-4 p-4 rounded-xl border transition-all ${selected
                                                ? 'border-indigo-500/30 bg-indigo-500/10 shadow-[0_0_20px_rgba(99,102,241,0.08)]'
                                                : `border-white/[0.04] ${goal.color} hover:bg-opacity-[0.06]`}`}
                                        >
                                            <span className={selected ? 'text-indigo-400' : ''}>{goal.icon}</span>
                                            <div className="flex-1 text-left">
                                                <span className="text-sm font-medium text-white">{goal.label}</span>
                                                <p className="text-[10px] text-white/15 mt-0.5">{goal.desc}</p>
                                            </div>
                                            {selected && (
                                                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                                                    <Check className="w-4 h-4 text-indigo-400 shrink-0" />
                                                </motion.div>
                                            )}
                                        </motion.button>
                                    );
                                })}
                            </div>

                            <div className="flex gap-3">
                                <button onClick={() => setStep(0)}
                                    className="px-6 py-4 rounded-2xl border border-white/[0.04] bg-white/[0.02] text-white/30 text-sm hover:bg-white/[0.03] transition-all duration-500">
                                    Back
                                </button>
                                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}
                                    onClick={() => setStep(2)}
                                    disabled={selectedGoals.length === 0}
                                    className="flex-1 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-lg rounded-2xl transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(99,102,241,0.15)]">
                                    Continue <ArrowRight className="w-5 h-5" />
                                </motion.button>
                            </div>
                        </motion.div>
                    )}

                    {/* Step 2: Ready */}
                    {step === 2 && (
                        <motion.div key="ready" variants={variants} initial="enter" animate="center" exit="exit"
                            transition={{ duration: 0.5 }} className="text-center space-y-8">
                            <motion.div
                                initial={{ scale: 0.8, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                transition={{ duration: 0.8, ease: 'easeOut' }}
                                className="space-y-6"
                            >
                                <motion.div
                                    animate={{ scale: [1, 1.05, 1], boxShadow: ['0 0 0px rgba(99,102,241,0)', '0 0 40px rgba(99,102,241,0.15)', '0 0 0px rgba(99,102,241,0)'] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                    className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-indigo-500/20 flex items-center justify-center"
                                >
                                    <span className="text-3xl">✨</span>
                                </motion.div>

                                <div>
                                    <p className="text-xs text-indigo-400/60 tracking-[0.3em] uppercase mb-3 h-4">{typewriterText}</p>
                                    <h2 className="text-4xl font-[200] text-white tracking-tight leading-tight">
                                        Your Mirror is<br />
                                        <span className="font-medium bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 text-transparent bg-clip-text">
                                            Ready
                                        </span>
                                    </h2>
                                </div>

                                <p className="text-white/30 text-sm leading-relaxed max-w-sm mx-auto">
                                    We've personalized your journey based on {selectedInterests.length} interests and {selectedGoals.length} intention{selectedGoals.length !== 1 ? 's' : ''}.
                                    Your Daily Ritual, tool recommendations, and growth path are configured.
                                </p>
                            </motion.div>

                            {/* Personality Preview */}
                            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                                className="p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02] text-left">
                                <div className="flex items-center gap-2 mb-4">
                                    <Eye className="w-3.5 h-3.5 text-indigo-400" />
                                    <span className="text-[10px] text-white/20 uppercase tracking-[0.2em] font-bold">Initial Profile Signal</span>
                                </div>
                                <div className="space-y-3">
                                    {PERSONALITY_PREVIEW.map((trait, i) => (
                                        <div key={trait.trait}>
                                            <div className="flex items-center justify-between mb-1">
                                                <span className="text-xs text-white/30">{trait.trait}</span>
                                                <span className="text-[10px] text-white font-mono">{trait.value}%</span>
                                            </div>
                                            <div className="h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${trait.value}%` }}
                                                    transition={{ duration: 1, delay: 0.6 + i * 0.1 }}
                                                    className={`h-full rounded-full bg-gradient-to-r ${trait.color}`}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                <p className="text-[9px] text-white/10 mt-3">Based on your selections • Updates as you engage</p>
                            </motion.div>

                            {/* Summary Stats */}
                            <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                                className="grid grid-cols-4 gap-2">
                                {[
                                    { icon: BookOpen, value: '60+', label: 'Tools' },
                                    { icon: Zap, value: '90', label: 'Day Journey' },
                                    { icon: Users, value: '11K+', label: 'Community' },
                                    { icon: Star, value: '∞', label: 'Depth' },
                                ].map(stat => (
                                    <div key={stat.label} className="p-3 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                                        <stat.icon className="w-4 h-4 text-indigo-400/60 mx-auto mb-1" />
                                        <p className="text-lg font-light text-white">{stat.value}</p>
                                        <p className="text-[9px] text-white/20 uppercase tracking-wider">{stat.label}</p>
                                    </div>
                                ))}
                            </motion.div>

                            {/* Selected Recap */}
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
                                className="flex flex-wrap justify-center gap-1.5">
                                {selectedInterests.map(id => {
                                    const interest = INTERESTS.find(i => i.id === id);
                                    return interest ? (
                                        <span key={id} className="px-2 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/15 text-[9px] text-indigo-300">
                                            {interest.emoji} {interest.label}
                                        </span>
                                    ) : null;
                                })}
                            </motion.div>

                            <motion.button
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7 }}
                                whileHover={{ scale: 1.03, boxShadow: '0 0 40px rgba(99,102,241,0.3)' }}
                                whileTap={{ scale: 0.97 }}
                                onClick={() => navigate('/dashboard')}
                                className="w-full py-4 bg-white text-black font-semibold text-lg rounded-2xl hover:bg-slate-50 transition-colors flex items-center justify-center gap-2">
                                Enter Your Dashboard <ArrowRight className="w-5 h-5" />
                            </motion.button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

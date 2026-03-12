import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ChevronRight, Pause, Play, RotateCcw, Sparkles } from 'lucide-react';

interface SessionStep {
    id: number;
    phase: string;
    title: string;
    prompt: string;
    duration: number; // seconds
    type: 'reflection' | 'breathing' | 'writing' | 'meditation';
    gradient: string;
    emoji: string;
}

const SESSION_STEPS: SessionStep[] = [
    {
        id: 1, phase: 'Grounding', title: 'Arrive in the Present',
        prompt: 'Close your eyes for a moment. Feel the weight of your body. Notice the sounds around you. You are here, right now, exactly as you are.',
        duration: 60, type: 'meditation', gradient: 'from-cyan-500 to-blue-500', emoji: '🧘'
    },
    {
        id: 2, phase: 'Breath', title: 'Box Breathing',
        prompt: 'Follow the rhythm. Breathe in for 4 seconds, hold for 4, exhale for 4, hold for 4. Let each cycle strip away a layer of noise.',
        duration: 90, type: 'breathing', gradient: 'from-indigo-500 to-violet-500', emoji: '💨'
    },
    {
        id: 3, phase: 'Inquiry', title: 'The Honest Question',
        prompt: 'What truth am I avoiding today? Sit with this question. Don\'t rush the answer - let it surface from somewhere deeper than thought.',
        duration: 120, type: 'reflection', gradient: 'from-purple-500 to-pink-500', emoji: '🔮'
    },
    {
        id: 4, phase: 'Writing', title: 'Stream of Consciousness',
        prompt: 'Write without editing. Let words flow without judgment. There is no wrong thing to write. Just let your inner voice speak.',
        duration: 180, type: 'writing', gradient: 'from-amber-500 to-orange-500', emoji: '✍️'
    },
    {
        id: 5, phase: 'Vision', title: 'Future Self',
        prompt: 'Imagine yourself one year from now, having fully embraced the truth you named. What does that person look like? How do they move through the world?',
        duration: 120, type: 'reflection', gradient: 'from-emerald-500 to-teal-500', emoji: '🌟'
    },
    {
        id: 6, phase: 'Integration', title: 'One Word',
        prompt: 'Distill this entire session into a single word. A word that captures what you discovered, what moved, what shifted. Hold it like a seed.',
        duration: 60, type: 'meditation', gradient: 'from-rose-500 to-red-500', emoji: '💎'
    },
];

function formatTime(seconds: number): string {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m}:${s.toString().padStart(2, '0')}`;
}

export default function MirrorSession() {
    const navigate = useNavigate();
    const [currentStep, setCurrentStep] = useState(0);
    const [timer, setTimer] = useState(SESSION_STEPS[0].duration);
    const [isRunning, setIsRunning] = useState(false);
    const [isComplete, setIsComplete] = useState(false);
    const [journalText, setJournalText] = useState('');
    const [sessionStarted, setSessionStarted] = useState(false);
    const [summaryWord, setSummaryWord] = useState('');

    const step = SESSION_STEPS[currentStep];
    const totalSteps = SESSION_STEPS.length;
    const progress = ((currentStep) / totalSteps) * 100;

    useEffect(() => {
        let interval: ReturnType<typeof setInterval>;
        if (isRunning && timer > 0) {
            interval = setInterval(() => setTimer(t => t - 1), 1000);
        }
        return () => clearInterval(interval);
    }, [isRunning, timer]);

    const nextStep = useCallback(() => {
        if (currentStep < totalSteps - 1) {
            const next = currentStep + 1;
            setCurrentStep(next);
            setTimer(SESSION_STEPS[next].duration);
            setIsRunning(true);
        } else {
            setIsComplete(true);
            setIsRunning(false);
        }
    }, [currentStep, totalSteps]);

    // Auto-advance when timer hits 0
    useEffect(() => {
        if (timer === 0 && isRunning) {
            setIsRunning(false);
            // Give 2s pause before auto-advancing
            const timeout = setTimeout(nextStep, 2000);
            return () => clearTimeout(timeout);
        }
    }, [timer, isRunning, nextStep]);

    const resetTimer = () => {
        setTimer(step.duration);
        setIsRunning(false);
    };

    const startSession = () => {
        setSessionStarted(true);
        setIsRunning(true);
    };

    // Pre-session intro
    if (!sessionStarted) {
        return (
            <div className="min-h-screen bg-[#020108] text-white flex items-center justify-center relative overflow-hidden">
                <div className="fixed inset-0 pointer-events-none z-0">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60%] h-[60%] rounded-full bg-indigo-950/20 blur-[200px]" />
                </div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative z-10 text-center max-w-md px-6"
                >
                    <motion.div
                        animate={{ scale: [1, 1.1, 1], opacity: [0.5, 0.8, 0.5] }}
                        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                        className="w-24 h-24 mx-auto rounded-full border border-indigo-500/20 bg-indigo-500/5 flex items-center justify-center mb-8"
                    >
                        <Sparkles className="w-8 h-8 text-indigo-400/60" />
                    </motion.div>
                    <h1 className="text-3xl md:text-4xl font-[200] text-white mb-4 tracking-tight">
                        Mirror Session
                    </h1>
                    <p className="text-white/20 text-sm leading-relaxed mb-2">
                        A guided 10-minute self-reflection journey through 6 phases.
                    </p>
                    <p className="text-white/15 text-xs mb-10">
                        Find a quiet space. This is your time to look inward.
                    </p>

                    {/* Phase preview */}
                    <div className="flex justify-center gap-2 mb-10">
                        {SESSION_STEPS.map((s) => (
                            <div key={s.id} className="text-center">
                                <div className={`w-8 h-8 rounded-lg bg-gradient-to-br ${s.gradient} bg-opacity-20 flex items-center justify-center text-sm opacity-60`}>
                                    {s.emoji}
                                </div>
                            </div>
                        ))}
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={startSession}
                        className="px-10 py-3.5 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-sm font-medium shadow-[0_0_30px_rgba(99,102,241,0.2)] hover:shadow-[0_0_40px_rgba(99,102,241,0.3)] transition-shadow"
                    >
                        Begin Session
                    </motion.button>

                    <button
                        onClick={() => navigate('/dashboard')}
                        className="block mx-auto mt-6 text-xs text-white/15 hover:text-white/30 transition-colors"
                    >
                        Not now - return to dashboard
                    </button>
                </motion.div>
            </div>
        );
    }

    // Completion screen
    if (isComplete) {
        return (
            <div className="min-h-screen bg-[#020108] text-white flex items-center justify-center relative overflow-hidden">
                <div className="fixed inset-0 pointer-events-none z-0">
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[70%] rounded-full bg-emerald-950/15 blur-[200px]" />
                </div>
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="relative z-10 text-center max-w-md px-6"
                >
                    <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ type: 'spring', delay: 0.3 }}
                        className="text-6xl mb-8"
                    >
                        🪞
                    </motion.div>
                    <h1 className="text-3xl font-[200] text-white mb-4">Session Complete</h1>
                    <p className="text-white/30 text-sm leading-relaxed mb-8">
                        You showed up for yourself. That alone is enough.
                    </p>

                    {/* Summary word input */}
                    <div className="mb-8">
                        <p className="text-xs text-white/20 mb-3 uppercase tracking-[0.2em]">Your word from this session</p>
                        <input
                            type="text"
                            value={summaryWord}
                            onChange={e => setSummaryWord(e.target.value)}
                            placeholder="One word..."
                            className="text-center text-2xl font-light bg-transparent border-b border-white/10 focus:border-indigo-400/50 outline-none py-2 w-48 text-white placeholder:text-white/10 transition-colors"
                        />
                    </div>

                    {/* Session Stats */}
                    <div className="grid grid-cols-3 gap-4 mb-10">
                        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                            <p className="text-lg font-light text-white">6</p>
                            <p className="text-[9px] text-white/15 uppercase tracking-wider">Phases</p>
                        </div>
                        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                            <p className="text-lg font-light text-white">~10</p>
                            <p className="text-[9px] text-white/15 uppercase tracking-wider">Minutes</p>
                        </div>
                        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04]">
                            <p className="text-lg font-light text-white">{journalText.split(/\s+/).filter(Boolean).length}</p>
                            <p className="text-[9px] text-white/15 uppercase tracking-wider">Words</p>
                        </div>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => navigate('/dashboard')}
                        className="px-8 py-3 rounded-full border border-white/10 text-white text-sm hover:bg-white/[0.03] transition-all duration-500"
                    >
                        Return to Dashboard
                    </motion.button>
                </motion.div>
            </div>
        );
    }

    // Main session UI
    return (
        <div className="min-h-screen bg-[#020108] text-white relative overflow-hidden flex flex-col">
            {/* Ambient glow follows step gradient */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <motion.div
                    key={step.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.12 }}
                    className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80%] h-[80%] rounded-full bg-gradient-to-br ${step.gradient} blur-[200px]`}
                />
            </div>

            {/* Top bar */}
            <div className="relative z-10 px-6 pt-4 flex items-center gap-4">
                <button onClick={() => navigate('/dashboard')} className="p-2 rounded-lg hover:bg-white/[0.03] transition-colors">
                    <ArrowLeft className="w-4 h-4 text-white/20" />
                </button>
                <div className="flex-1">
                    {/* Progress bar */}
                    <div className="h-1 bg-white/[0.03] rounded-full overflow-hidden">
                        <motion.div
                            animate={{ width: `${progress}%` }}
                            className={`h-full rounded-full bg-gradient-to-r ${step.gradient}`}
                            transition={{ duration: 0.5 }}
                        />
                    </div>
                </div>
                <span className="text-xs text-white/15 tabular-nums">
                    {currentStep + 1}/{totalSteps}
                </span>
            </div>

            {/* Phase label */}
            <div className="relative z-10 text-center mt-8 mb-4">
                <motion.p
                    key={step.phase}
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-[10px] text-white/20 uppercase tracking-[0.3em] font-bold"
                >
                    Phase {step.id} - {step.phase}
                </motion.p>
            </div>

            {/* Main content */}
            <div className="relative z-10 flex-1 flex flex-col items-center justify-center px-6 pb-8">
                <AnimatePresence mode="wait">
                    <motion.div
                        key={step.id}
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -30 }}
                        transition={{ duration: 0.5 }}
                        className="text-center max-w-lg w-full"
                    >
                        <span className="text-4xl block mb-6">{step.emoji}</span>
                        <h2 className="text-2xl md:text-3xl font-[200] text-white mb-6 tracking-tight">
                            {step.title}
                        </h2>
                        <p className="text-white/30 text-sm leading-relaxed mb-10 max-w-md mx-auto font-light">
                            {step.prompt}
                        </p>

                        {/* Timer circle */}
                        <div className="relative w-32 h-32 mx-auto mb-8">
                            <svg viewBox="0 0 120 120" className="w-full h-full">
                                <circle cx="60" cy="60" r="52" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="2" />
                                <motion.circle
                                    cx="60" cy="60" r="52"
                                    fill="none"
                                    stroke="url(#timerGrad)"
                                    strokeWidth="2"
                                    strokeLinecap="round"
                                    strokeDasharray={2 * Math.PI * 52}
                                    animate={{ strokeDashoffset: 2 * Math.PI * 52 * (timer / step.duration) }}
                                    transition={{ duration: 1, ease: 'linear' }}
                                    transform="rotate(-90 60 60)"
                                />
                                <defs>
                                    <linearGradient id="timerGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                        <stop offset="0%" stopColor="#818cf8" />
                                        <stop offset="100%" stopColor="#c084fc" />
                                    </linearGradient>
                                </defs>
                            </svg>
                            <span className="absolute inset-0 flex items-center justify-center text-2xl font-light text-white tabular-nums">
                                {formatTime(timer)}
                            </span>
                        </div>

                        {/* Controls */}
                        <div className="flex items-center justify-center gap-4 mb-8">
                            <button onClick={resetTimer} className="p-3 rounded-full bg-white/[0.03] hover:bg-white/[0.05] transition-colors">
                                <RotateCcw className="w-4 h-4 text-white/30" />
                            </button>
                            <button
                                onClick={() => setIsRunning(!isRunning)}
                                className={`p-4 rounded-full transition-colors ${isRunning ? 'bg-white/[0.05]' : 'bg-indigo-500/20 border border-indigo-500/30'}`}
                            >
                                {isRunning ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 text-indigo-300" />}
                            </button>
                            <button onClick={nextStep} className="p-3 rounded-full bg-white/[0.03] hover:bg-white/[0.05] transition-colors">
                                <ChevronRight className="w-4 h-4 text-white/30" />
                            </button>
                        </div>

                        {/* Writing area for writing phase */}
                        {step.type === 'writing' && (
                            <motion.textarea
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                value={journalText}
                                onChange={e => setJournalText(e.target.value)}
                                placeholder="Let your thoughts flow..."
                                className="w-full max-w-md mx-auto h-32 bg-white/[0.02] border border-white/[0.04] rounded-xl p-4 text-sm text-white placeholder:text-white/10 resize-none focus:outline-none focus:border-indigo-500/30 transition-colors font-light"
                            />
                        )}

                        {/* Breathing animation for breathing phase */}
                        {step.type === 'breathing' && isRunning && (
                            <motion.div
                                animate={{ scale: [1, 1.4, 1.4, 1, 1], opacity: [0.3, 0.6, 0.6, 0.3, 0.3] }}
                                transition={{ duration: 16, repeat: Infinity, times: [0, 0.25, 0.5, 0.75, 1] }}
                                className="w-20 h-20 mx-auto rounded-full bg-indigo-500/20 border border-indigo-500/15"
                            />
                        )}
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Step indicators */}
            <div className="relative z-10 flex justify-center gap-2 pb-8">
                {SESSION_STEPS.map((s, i) => (
                    <div
                        key={s.id}
                        className={`w-2 h-2 rounded-full transition-all ${i === currentStep ? 'bg-white scale-125' : i < currentStep ? 'bg-white/30' : 'bg-white/[0.05]'}`}
                    />
                ))}
            </div>
        </div>
    );
}

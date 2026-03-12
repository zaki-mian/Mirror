import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useAnimation, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import { Heart, Flame, Sparkles } from 'lucide-react';
import api from '../lib/api';

interface Option {
    id: string;
    text: string;
    weight: number;
}

interface Question {
    id: string;
    text: string;
    options: Option[];
    category: string;
    dayNumber: number;
}

interface DailyState {
    question: Question | null;
    available: boolean;
    answered: boolean;
    nextAvailableAt: string | null;
    streak: number;
    dayNumber: number;
}

// Reflective prompts displayed based on typing progress
const REFLECTION_STAGES = [
    { threshold: 0, text: 'Take a breath. There are no wrong answers.' },
    { threshold: 0.2, text: 'Keep going. Let your true thoughts flow...' },
    { threshold: 0.4, text: 'You\'re being honest. That takes courage.' },
    { threshold: 0.7, text: 'Beautiful. The algorithm is listening deeply.' },
    { threshold: 0.9, text: 'Your soul signature is crystallizing...' },
];

// Post-submit insight quotes
const SOUL_INSIGHTS = [
    "The fact that you paused to reflect today sets you apart from 94% of humanity.",
    "Your patterns are becoming clearer. The real you is emerging.",
    "Every honest word you wrote just strengthened your trust network.",
    "You chose depth over distraction. That's rare and beautiful.",
    "The algorithm doesn't judge. It simply remembers who you chose to be today.",
];

// Mood ring colors based on sentiment intensity
const getMoodColor = (intensity: number) => {
    if (intensity < 0.2) return { label: 'Calm', color: 'rgba(99,102,241,0.3)', textColor: 'text-indigo-300' };
    if (intensity < 0.4) return { label: 'Thoughtful', color: 'rgba(147,51,234,0.3)', textColor: 'text-purple-300' };
    if (intensity < 0.6) return { label: 'Engaged', color: 'rgba(236,72,153,0.3)', textColor: 'text-pink-300' };
    if (intensity < 0.8) return { label: 'Passionate', color: 'rgba(245,158,11,0.3)', textColor: 'text-amber-300' };
    return { label: 'On Fire', color: 'rgba(239,68,68,0.3)', textColor: 'text-rose-300' };
};

export default function OracleSync() {
    const [state, setState] = useState<DailyState | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [isComplete, setIsComplete] = useState(false);
    const [inputValue, setInputValue] = useState('');
    const [sentimentIntensity, setSentimentIntensity] = useState(0);
    const [wordCount, setWordCount] = useState(0);
    const [startTime] = useState(Date.now());

    const navigate = useNavigate();
    const orbControls = useAnimation();
    const containerRef = useRef<HTMLDivElement>(null);

    const mouseX = useMotionValue(0);
    const mouseY = useMotionValue(0);
    const orbX = useTransform(mouseX, [-500, 500], [-30, 30]);
    const orbY = useTransform(mouseY, [-500, 500], [-30, 30]);

    useEffect(() => {
        const fetchQuestion = async () => {
            try {
                const res = await api.get('/questions/daily');
                setState(res.data);
                if (res.data?.answered) setIsComplete(true);
            } catch (err) {
                console.error(err);
                setError(true);
            } finally {
                setLoading(false);
            }
        };
        fetchQuestion();
    }, []);

    // Ambient Orb Pulsation
    useEffect(() => {
        const mood = getMoodColor(sentimentIntensity);
        orbControls.start({
            scale: [1, 1.05 + (sentimentIntensity * 0.2), 1],
            opacity: [0.6, 0.8 + (sentimentIntensity * 0.2), 0.6],
            filter: [
                `blur(${20 - sentimentIntensity * 10}px) hue-rotate(0deg)`,
                `blur(${40 - sentimentIntensity * 10}px) hue-rotate(${90 * sentimentIntensity}deg)`,
                `blur(${20 - sentimentIntensity * 10}px) hue-rotate(0deg)`
            ],
            boxShadow: `0 0 ${80 + sentimentIntensity * 120}px ${mood.color}`,
            transition: {
                duration: 4 - (sentimentIntensity * 2),
                repeat: Infinity,
                ease: "easeInOut"
            }
        });
    }, [sentimentIntensity, orbControls]);

    const handleMouseMove = (e: React.MouseEvent) => {
        if (!containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        const x = e.clientX - rect.left - rect.width / 2;
        const y = e.clientY - rect.top - rect.height / 2;
        mouseX.set(x);
        mouseY.set(y);
    };

    const handleTyping = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
        const text = e.target.value;
        setInputValue(text);
        const words = text.trim().split(/\s+/).filter(w => w.length > 0);
        setWordCount(words.length);

        // Intensity based on word count and exclamation/question marks
        const lengthIntensity = Math.min(1, words.length / 50);
        const punctuationBoost = (text.match(/[!?]/g)?.length || 0) * 0.05;
        setSentimentIntensity(Math.min(1, lengthIntensity + punctuationBoost));
    };

    const handleSubmit = async () => {
        if (!state?.question || !inputValue.trim()) return;

        try {
            orbControls.start({
                scale: [1, 50],
                opacity: [1, 0],
                filter: "blur(0px)",
                transition: { duration: 1.5, ease: "easeIn" }
            });

            setTimeout(async () => {
                const elapsed = Math.floor((Date.now() - startTime) / 1000);
                await api.post(`/questions/${state.question!.id}/answer`, {
                    questionId: state.question!.id,
                    selectedOption: state.question!.options[0]?.text || 'Text',
                    explanation: inputValue,
                    responseTimeSeconds: elapsed
                });
                setIsComplete(true);
            }, 1500);

        } catch (err) {
            console.error('Core sync failed', err);
        }
    };

    const currentReflection = [...REFLECTION_STAGES].reverse().find(s => sentimentIntensity >= s.threshold);
    const mood = getMoodColor(sentimentIntensity);
    const randomInsight = SOUL_INSIGHTS[new Date().getDate() % SOUL_INSIGHTS.length];

    if (loading) {
        return (
            <div className="min-h-screen bg-[#020108] flex items-center justify-center">
                <motion.div
                    animate={{ scale: [0.9, 1.1, 0.9], opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                    className="w-32 h-32 rounded-full border-[0.5px] border-indigo-500/20 shadow-[0_0_50px_rgba(99,102,241,0.1)] flex items-center justify-center"
                >
                    <span className="text-indigo-500/40 tracking-[0.4em] uppercase text-xs font-light">Linking</span>
                </motion.div>
            </div>
        );
    }

    if (error || (!state && !isComplete)) {
        return (
            <div className="min-h-screen bg-[#020108] flex items-center justify-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1.5, ease: "easeOut" }}
                    className="text-center space-y-8 p-8 max-w-md"
                >
                    <motion.div
                        animate={{ scale: [1, 1.05, 1], opacity: [0.4, 0.7, 0.4] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="mx-auto w-24 h-24 rounded-full border border-indigo-500/20 flex items-center justify-center bg-indigo-500/[0.03] shadow-[0_0_60px_rgba(99,102,241,0.08)]"
                    >
                        <span className="text-4xl">🌑</span>
                    </motion.div>
                    <div className="space-y-3">
                        <h2 className="text-2xl font-light text-white tracking-tight">Signal Lost</h2>
                        <p className="text-white/30 font-light leading-relaxed text-sm">
                            The Oracle channel is currently unreachable.<br />
                            Ensure the API server is running and try again.
                        </p>
                    </div>
                    <div className="flex flex-col items-center gap-3">
                        <button
                            onClick={() => { setError(false); setLoading(true); window.location.reload(); }}
                            className="px-8 py-3 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 hover:bg-indigo-500/20 transition-all text-sm uppercase tracking-[0.15em]"
                        >
                            Retry Connection
                        </button>
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="px-8 py-3 text-white/20 hover:text-white/40 transition-colors text-sm uppercase tracking-[0.15em]"
                        >
                            Return to Dashboard
                        </button>
                    </div>
                </motion.div>
            </div>
        );
    }

    // ─── COMPLETION STATE ───
    if (isComplete) {
        return (
            <div className="min-h-screen bg-[#020108] flex flex-col items-center justify-center relative overflow-hidden px-6">
                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(99,102,241,0.12)_0%,transparent_60%)]"
                />

                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, type: 'spring', damping: 15 }}
                    className="w-20 h-20 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center mb-8 z-10"
                >
                    <Heart className="w-8 h-8 text-indigo-400" />
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1, duration: 1.5 }}
                    className="text-white text-4xl md:text-6xl font-[200] tracking-tight z-10 mb-4 text-center"
                >
                    Signature Embedded
                </motion.h1>

                {/* Soul Insight */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 2, duration: 1.5 }}
                    className="z-10 max-w-lg text-center mb-8"
                >
                    <p className="text-indigo-300/60 text-lg font-light italic leading-relaxed">
                        "{randomInsight}"
                    </p>
                </motion.div>

                {/* Stats Row */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 3, duration: 1 }}
                    className="flex items-center gap-6 z-10 mb-10"
                >
                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.04]">
                        <Sparkles className="w-4 h-4 text-indigo-400/60" />
                        <span className="text-xs text-white/30">{wordCount} words reflected</span>
                    </div>
                    <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/[0.06] border border-amber-500/[0.1]">
                        <Flame className="w-4 h-4 text-amber-400" />
                        <span className="text-xs text-amber-300">Day {state?.dayNumber} complete</span>
                    </div>
                </motion.div>

                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 4 }}
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => navigate('/dashboard')}
                    className="px-10 py-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.05] text-white text-sm font-medium hover:bg-white/[0.05] transition-all z-10"
                >
                    Return to Dashboard
                </motion.button>
            </div>
        );
    }

    // ─── MAIN SYNC EXPERIENCE ───
    return (
        <div
            ref={containerRef}
            onMouseMove={handleMouseMove}
            className="min-h-screen bg-[#020108] relative overflow-hidden flex flex-col items-center justify-center"
        >
            {/* Ambient Noise */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

            {/* The Oracle Orb */}
            <motion.div
                style={{ x: orbX, y: orbY }}
                animate={orbControls}
                className="absolute w-[60vw] h-[60vw] max-w-[600px] max-h-[600px] rounded-full mix-blend-screen pointer-events-none"
            >
                <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_center,rgba(147,197,253,0.3)_0%,rgba(167,139,250,0.1)_40%,transparent_70%)] animate-spin-slow rotate-45" />
                <div className="absolute inset-0 rounded-full bg-[radial-gradient(ellipse_at_top_right,rgba(253,186,116,0.15)_0%,transparent_50%)]" />
                <div className="absolute inset-0 rounded-full shadow-[inset_0_0_100px_rgba(255,255,255,0.05)] border border-white/[0.02]" />
            </motion.div>

            {/* Content Layer */}
            <div className="relative z-10 w-full max-w-2xl px-6 flex flex-col items-center">

                {/* Mood Ring Indicator */}
                <AnimatePresence mode="wait">
                    <motion.div
                        key={mood.label}
                        initial={{ opacity: 0, y: -5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 5 }}
                        className="mb-6 flex items-center gap-2"
                    >
                        <div className="w-2 h-2 rounded-full animate-pulse" style={{ backgroundColor: mood.color.replace('0.3', '0.8') }} />
                        <span className={`text-[10px] ${mood.textColor} tracking-[0.3em] uppercase font-semibold`}>{mood.label}</span>
                    </motion.div>
                </AnimatePresence>

                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 2, ease: "easeOut" }}
                    className="mb-12 text-center space-y-4"
                >
                    <span className="text-indigo-500/50 uppercase tracking-[0.4em] text-xs font-semibold">
                        Day {state?.question?.dayNumber} • Oracle Sync
                    </span>
                    <h2 className="text-white text-3xl md:text-5xl font-light leading-tight tracking-tight">
                        {state?.question?.text}
                    </h2>
                </motion.div>

                {/* Distraction-Free Input */}
                <motion.div
                    className="w-full relative group"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1, duration: 2 }}
                >
                    <textarea
                        value={inputValue}
                        onChange={handleTyping}
                        placeholder="Let your thoughts flow honestly..."
                        className="w-full bg-transparent min-h-[150px] text-xl md:text-2xl text-center text-white/90 placeholder-white/15 focus:outline-none resize-none leading-relaxed tracking-wide font-light transition-all duration-700"
                        spellCheck={false}
                    />

                    {/* Live Reflection Prompt */}
                    <AnimatePresence mode="wait">
                        <motion.p
                            key={currentReflection?.text}
                            initial={{ opacity: 0, y: 5 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -5 }}
                            className="text-center text-indigo-400/40 text-xs tracking-[0.15em] mt-4"
                        >
                            {currentReflection?.text}
                        </motion.p>
                    </AnimatePresence>

                    {/* Word Counter & Submit */}
                    <div className="flex items-center justify-center gap-8 mt-10">
                        <span className="text-[10px] text-white/15 tracking-[0.2em] uppercase">
                            {wordCount} words
                        </span>
                        <button
                            onClick={handleSubmit}
                            disabled={!inputValue.trim()}
                            className="text-white/30 hover:text-white transition-colors duration-500 uppercase tracking-[0.3em] text-sm font-medium flex items-center space-x-4 disabled:opacity-0 disabled:pointer-events-none"
                        >
                            <span className="w-12 h-[1px] bg-gradient-to-r from-transparent to-white/50" />
                            <span>Imprint Signature</span>
                            <span className="w-12 h-[1px] bg-gradient-to-l from-transparent to-white/50" />
                        </button>
                        <span className="text-[10px] text-white/15 tracking-[0.2em] uppercase">
                            {mood.label}
                        </span>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

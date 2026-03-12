import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Lock, CheckCircle, Clock, ArrowLeft, Flame, Sparkles } from 'lucide-react';
import { QuestionCard } from '../components/features/question/QuestionCard';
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

export default function DailyQuestion() {
    const [state, setState] = useState<DailyState | null>(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchQuestion = async () => {
            try {
                const res = await api.get('/questions/daily');
                setState(res.data);
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchQuestion();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#020108] flex flex-col items-center justify-center gap-6">
                <motion.div
                    animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-20 h-20 rounded-full border border-indigo-500/20 flex items-center justify-center"
                >
                    <Sparkles className="w-8 h-8 text-indigo-400/50" />
                </motion.div>
                <span className="text-indigo-400/40 text-sm tracking-[0.3em] uppercase animate-pulse">Seeking truth...</span>
            </div>
        );
    }

    if (!state) {
        return (
            <div className="min-h-screen bg-[#020108] flex flex-col items-center justify-center gap-4">
                <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/15 flex items-center justify-center">
                    <Lock className="w-7 h-7 text-rose-400/60" />
                </div>
                <p className="text-white/20 text-sm">System offline</p>
            </div>
        );
    }

    // ─── ANSWERED STATE ───
    if (state.answered) {
        return (
            <div className="min-h-screen bg-[#020108] flex items-center justify-center p-6 relative font-sans">
                <div className="fixed inset-0 pointer-events-none">
                    <div className="absolute top-[-20%] left-[-15%] w-[50%] h-[50%] bg-emerald-950/20 rounded-full blur-[140px]" />
                </div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative z-10 w-full max-w-md text-center space-y-8"
                >
                    <motion.div
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        transition={{ delay: 0.2, type: 'spring' }}
                        className="w-20 h-20 mx-auto rounded-full bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center"
                    >
                        <CheckCircle className="w-10 h-10 text-emerald-400" />
                    </motion.div>

                    <div className="space-y-3">
                        <h1 className="text-4xl font-[200] text-white tracking-tight">
                            Reflection <span className="text-emerald-400 font-medium">Recorded</span>
                        </h1>
                        <p className="text-white/30 font-light leading-relaxed">
                            You have completed Day <span className="text-white font-medium">{state.dayNumber}</span>.
                        </p>
                    </div>

                    <div className="flex items-center justify-center gap-6">
                        <div className="flex items-center gap-2 px-5 py-3 rounded-2xl bg-amber-500/8 border border-amber-500/15">
                            <Flame className="w-5 h-5 text-amber-400" />
                            <span className="text-amber-300 font-bold text-lg">{state.streak}</span>
                            <span className="text-amber-400/60 text-xs uppercase tracking-[0.15em]">Day Streak</span>
                        </div>
                    </div>

                    <div className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-white/[0.02] border border-white/[0.04] text-white/20 text-sm">
                        <Clock className="w-4 h-4" />
                        <span>Next reflection available in 24 hours</span>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate('/dashboard')}
                        className="w-full py-3.5 rounded-2xl border border-white/[0.04] bg-white/[0.02] text-white/40 font-medium hover:bg-white/[0.05] transition-all flex items-center justify-center gap-2"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Return to Dashboard
                    </motion.button>
                </motion.div>
            </div>
        );
    }

    // ─── LOCKED STATE ───
    if (!state.available || !state.question) {
        return (
            <div className="min-h-screen bg-[#020108] flex items-center justify-center p-6 font-sans">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="w-full max-w-md text-center space-y-8"
                >
                    <motion.div
                        animate={{ scale: [1, 1.05, 1], opacity: [0.4, 0.6, 0.4] }}
                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                        className="w-20 h-20 mx-auto rounded-full bg-white/[0.03] border border-white/[0.04] flex items-center justify-center"
                    >
                        <Lock className="w-9 h-9 text-white/15" />
                    </motion.div>

                    <div className="space-y-3">
                        <h2 className="text-3xl font-[200] text-white tracking-tight">
                            Day {state.dayNumber} <span className="text-white/20">Locked</span>
                        </h2>
                        <p className="text-white/20 text-sm font-light">
                            This reflection is not yet available. Your next session will unlock soon.
                        </p>
                    </div>

                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => navigate('/dashboard')}
                        className="px-8 py-3 rounded-2xl border border-white/[0.04] bg-white/[0.02] text-white/30 text-sm hover:bg-white/[0.05] transition-all duration-500"
                    >
                        Back to Dashboard
                    </motion.button>
                </motion.div>
            </div>
        );
    }

    // ─── ACTIVE QUESTION ───
    return (
        <div className="min-h-screen bg-[#020108] flex items-center justify-center p-6 relative font-sans">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-15%] w-[50%] h-[50%] bg-indigo-950/25 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[45%] h-[45%] bg-purple-950/20 rounded-full blur-[140px]" />
            </div>
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="relative z-10 w-full max-w-2xl"
            >
                <QuestionCard
                    question={state.question}
                    onSubmit={async (answer) => {
                        try {
                            await api.post(`/questions/${state.question!.id}/answer`, {
                                questionId: state.question!.id,
                                ...answer,
                                responseTimeSeconds: answer.responseTime
                            });
                            const res = await api.get('/questions/daily');
                            setState(res.data);
                        } catch (err) {
                            console.error(err);
                        }
                    }}
                />
            </motion.div>
        </div>
    );
}

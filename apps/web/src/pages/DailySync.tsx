import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { CosmicSurface } from '../components/ui/CosmicSurface';
import { QuestionInteractiveCard } from '../components/features/gamification/QuestionInteractiveCard';
import api from '../lib/api';

interface Option { id: string; text: string; weight: number; }
interface Question { id: string; text: string; options: Option[]; category: string; dayNumber: number; }
interface DailyState {
    question: Question | null;
    available: boolean;
    answered: boolean;
    nextAvailableAt: string | null;
    streak: number;
    dayNumber: number;
}

// ─── RITUAL BREATHING RING ──────────────────────────────────
function RitualRing({ phase }: { phase: 'loading' | 'complete' | 'waiting' }) {
    const circumference = 2 * Math.PI * 44;

    return (
        <div className="relative w-28 h-28 mx-auto">
            <svg viewBox="0 0 100 100" className="w-full h-full">
                {/* Outer ring */}
                <motion.circle
                    cx="50" cy="50" r="44"
                    fill="none"
                    stroke="rgba(99,102,241,0.1)"
                    strokeWidth="0.5"
                    animate={{ strokeDashoffset: [0, -circumference] }}
                    strokeDasharray="4 8"
                    transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
                />
                {/* Inner glow circle */}
                <motion.circle
                    cx="50" cy="50" r="36"
                    fill="none"
                    stroke={phase === 'complete' ? 'rgba(16,185,129,0.3)' : 'rgba(139,92,246,0.15)'}
                    strokeWidth="1"
                    animate={{
                        r: phase === 'loading' ? [34, 38, 34] : [35, 37, 35],
                        opacity: [0.3, 0.7, 0.3],
                    }}
                    transition={{ duration: phase === 'loading' ? 2 : 4, repeat: Infinity, ease: 'easeInOut' }}
                />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
                <motion.span
                    animate={{ opacity: [0.4, 0.9, 0.4] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-3xl"
                >
                    {phase === 'loading' ? '◎' : phase === 'complete' ? '✧' : '☾'}
                </motion.span>
            </div>
        </div>
    );
}

// ─── COMPLETION CELEBRATION ─────────────────────────────────
function CompletionScreen({ streak, dayNumber }: { streak: number; dayNumber: number }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    // Particle burst effect
    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d')!;
        let animId: number;
        let t = 0;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        interface Particle {
            x: number; y: number; vx: number; vy: number;
            size: number; alpha: number; hue: number; life: number;
        }

        const particles: Particle[] = Array.from({ length: 60 }, () => ({
            x: window.innerWidth / 2,
            y: window.innerHeight / 2,
            vx: (Math.random() - 0.5) * 3,
            vy: (Math.random() - 0.5) * 3 - 1,
            size: Math.random() * 2 + 0.5,
            alpha: Math.random() * 0.6 + 0.2,
            hue: Math.random() * 60 + 220, // Purple-blue range
            life: Math.random() * 200 + 100,
        }));

        const tick = () => {
            t++;
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particles.forEach(p => {
                if (t > p.life) return;
                p.x += p.vx;
                p.y += p.vy;
                p.vy += 0.005; // Slight gravity
                const fade = 1 - (t / p.life);
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.size * fade, 0, Math.PI * 2);
                ctx.fillStyle = `hsla(${p.hue}, 70%, 60%, ${p.alpha * fade})`;
                ctx.fill();
            });

            if (t < 300) animId = requestAnimationFrame(tick);
        };
        tick();
        return () => cancelAnimationFrame(animId);
    }, []);

    return (
        <div className="fixed inset-0 bg-[#020108] flex items-center justify-center z-50">
            <canvas ref={canvasRef} className="absolute inset-0 pointer-events-none" />

            {/* Background aurora pulse */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 2 }}
                className="absolute inset-0 pointer-events-none"
            >
                <motion.div
                    animate={{
                        scale: [1, 1.3, 1],
                        opacity: [0.05, 0.12, 0.05],
                    }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-gradient-to-br from-indigo-600/20 to-emerald-600/10 blur-[140px]"
                />
            </motion.div>

            <div className="relative z-10 text-center space-y-8 p-6">
                <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ type: 'spring', damping: 15, stiffness: 100 }}
                >
                    <RitualRing phase="complete" />
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="space-y-3"
                >
                    <h1 className="text-3xl md:text-4xl font-[200] text-white tracking-tight">
                        Sync Complete
                    </h1>
                    <p className="text-white/25 text-sm font-light">
                        Day {dayNumber} · {streak > 1 ? `${streak} day streak 🔥` : 'Journey begun'}
                    </p>
                </motion.div>

                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="space-y-2"
                >
                    <p className="text-indigo-400/40 text-xs italic">
                        "Your truth today shifts the pattern of tomorrow."
                    </p>
                    <motion.p
                        animate={{ opacity: [0.2, 0.5, 0.2] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        className="text-white/15 text-[10px] uppercase tracking-[0.3em] mt-6"
                    >
                        Returning to nexus...
                    </motion.p>
                </motion.div>
            </div>
        </div>
    );
}

// ─── MAIN ───────────────────────────────────────────────────
export default function DailySync() {
    const [state, setState] = useState<DailyState | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(false);
    const [isComplete, setIsComplete] = useState(false);
    const navigate = useNavigate();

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

    const handleSubmit = async (answerId: string) => {
        if (!state?.question) return;
        try {
            await api.post(`/questions/${state.question.id}/answer`, {
                questionId: state.question.id,
                responseId: answerId,
                textAnswer: '',
                responseTimeSeconds: 5,
            });
            setIsComplete(true);
            setTimeout(() => navigate('/dashboard'), 3500);
        } catch (err) {
            console.error('Failed to submit sync:', err);
        }
    };

    // Loading
    if (loading) {
        return (
            <div className="fixed inset-0 bg-[#020108] flex flex-col items-center justify-center gap-8">
                <RitualRing phase="loading" />
                <motion.p
                    animate={{ opacity: [0.2, 0.6, 0.2] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-white/20 tracking-[0.3em] text-xs uppercase"
                >
                    Establishing connection...
                </motion.p>
            </div>
        );
    }

    // Error / Not available
    if (error || (!state || (!state.available && !state.answered))) {
        return (
            <div className="fixed inset-0 bg-[#020108] flex items-center justify-center p-6">
                {/* Background glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-indigo-900/10 blur-[140px]" />

                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="relative z-10 text-center space-y-8 max-w-sm"
                >
                    <RitualRing phase="waiting" />

                    <div className="space-y-3">
                        <h2 className="text-2xl font-[200] text-white">
                            {error ? 'Connection Lost' : 'The Void is Still'}
                        </h2>
                        <p className="text-white/20 text-sm font-light leading-relaxed">
                            {error
                                ? 'Unable to reach the Oracle. Ensure the server is running.'
                                : 'Your signal needs time to restabilize. Return tomorrow.'}
                        </p>
                    </div>

                    <div className="flex flex-col items-center gap-3">
                        {error && (
                            <button
                                onClick={() => window.location.reload()}
                                className="px-8 py-3 rounded-full border border-indigo-500/20 text-indigo-400/60 hover:text-indigo-400 hover:border-indigo-500/40 transition-all duration-500 text-xs uppercase tracking-[0.2em]"
                            >
                                Retry
                            </button>
                        )}
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="px-8 py-3 rounded-full border border-white/[0.04] text-white/30 hover:text-white/60 hover:border-white/10 transition-all duration-500 text-xs uppercase tracking-[0.2em]"
                        >
                            Return
                        </button>
                    </div>
                </motion.div>
            </div>
        );
    }

    // Completion
    if (isComplete) {
        return <CompletionScreen streak={state.streak} dayNumber={state.dayNumber} />;
    }

    // Active question
    return (
        <CosmicSurface>
            <QuestionInteractiveCard
                question={state.question!}
                onSubmit={handleSubmit}
            />
        </CosmicSurface>
    );
}

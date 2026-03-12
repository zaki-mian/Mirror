import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Play, Pause, RotateCcw, Clock, Leaf } from 'lucide-react';

interface MindfulnessExercise {
    name: string;
    emoji: string;
    duration: number;
    instruction: string;
    checkpoints: { time: number; message: string }[];
}

const EXERCISES: MindfulnessExercise[] = [
    {
        name: '5-4-3-2-1 Grounding', emoji: '🌍', duration: 300, instruction: 'Notice 5 things you see, 4 you can touch, 3 you hear, 2 you smell, 1 you taste. Don\'t rush — stay with each sensation.', checkpoints: [
            { time: 240, message: '5 things you can see. Look slowly. Notice colors, textures, light.' },
            { time: 180, message: '4 things you can touch. Feel the texture against your skin.' },
            { time: 120, message: '3 things you can hear. Close your eyes. Listen beneath the obvious.' },
            { time: 60, message: '2 things you can smell. Breathe deeply through your nose.' },
            { time: 20, message: '1 thing you can taste. Notice. You are here. You are present.' },
        ]
    },
    {
        name: 'Body Scan', emoji: '🧘', duration: 420, instruction: 'Move your attention slowly through your body, from toes to crown. Don\'t try to change anything — just notice.', checkpoints: [
            { time: 360, message: 'Bring attention to your feet and toes. Notice any sensations — warmth, pressure, tingling.' },
            { time: 270, message: 'Move up through your legs. Notice your calves, knees, thighs. Where do you hold tension?' },
            { time: 180, message: 'Attention to your torso. Your belly rising and falling. Your heart beating.' },
            { time: 90, message: 'Your shoulders, arms, hands. Let them soften. They carry so much.' },
            { time: 30, message: 'Your neck, face, scalp. Unclench your jaw. Soften your eyes. You are here.' },
        ]
    },
    {
        name: 'Loving-Kindness', emoji: '💛', duration: 360, instruction: 'Direct compassion systematically: self → loved one → neutral person → difficult person → all beings.', checkpoints: [
            { time: 300, message: 'Start with yourself: "May I be happy. May I be healthy. May I be at peace."' },
            { time: 230, message: 'Think of someone you love. Send them the same wishes. Feel the warmth.' },
            { time: 160, message: 'Think of someone neutral — a stranger, a cashier. Extend kindness to them too.' },
            { time: 90, message: 'Now someone difficult. This is hard. They are human too. "May they find peace."' },
            { time: 30, message: 'Expand to all beings everywhere. Every consciousness. "May all beings be free from suffering."' },
        ]
    },
    {
        name: 'Noting Practice', emoji: '🏷️', duration: 240, instruction: 'Simply label whatever arises in your mind: "thinking," "feeling," "hearing," "planning." Don\'t judge — just note and return.', checkpoints: [
            { time: 200, message: 'Notice what your mind is doing. Label it gently: "thinking... thinking..."' },
            { time: 150, message: 'When emotions arise, note them: "worry... anticipation... restlessness..."' },
            { time: 100, message: 'Notice body sensations too: "tightness... warmth... itching..."' },
            { time: 50, message: 'You\'re not controlling your mind — you\'re observing it. Keep noting.' },
            { time: 10, message: 'This noticing IS mindfulness. You\'re already doing it.' },
        ]
    },
];

export default function MindfulnessTimer() {
    const navigate = useNavigate();
    const [selectedIdx, setSelectedIdx] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [timeLeft, setTimeLeft] = useState(EXERCISES[0].duration);
    const [currentMessage, setCurrentMessage] = useState('');
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const exercise = EXERCISES[selectedIdx];

    useEffect(() => {
        setTimeLeft(exercise.duration);
        setIsRunning(false);
        setCurrentMessage('');
        if (intervalRef.current) clearInterval(intervalRef.current);
    }, [selectedIdx, exercise.duration]);

    useEffect(() => {
        if (isRunning && timeLeft > 0) {
            intervalRef.current = setInterval(() => {
                setTimeLeft(t => {
                    const newT = t - 1;
                    const cp = exercise.checkpoints.find(c => c.time === newT);
                    if (cp) setCurrentMessage(cp.message);
                    if (newT <= 0) { setIsRunning(false); setCurrentMessage('Session complete. Welcome back.'); }
                    return Math.max(0, newT);
                });
            }, 1000);
        }
        return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
    }, [isRunning, timeLeft, exercise.checkpoints]);

    const reset = () => { setTimeLeft(exercise.duration); setIsRunning(false); setCurrentMessage(''); };
    const mins = Math.floor(timeLeft / 60);
    const secs = timeLeft % 60;
    const progress = 1 - (timeLeft / exercise.duration);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0" style={{ transition: 'background 2s' }}>
                <div className={`absolute inset-0 transition-opacity duration-[3000ms] ${isRunning ? 'opacity-100' : 'opacity-0'}`}
                    style={{ background: 'radial-gradient(ellipse at center, rgba(52,211,153,0.04) 0%, transparent 70%)' }} />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Mindfulness</h1>
                        <p className="text-xs text-white/20 mt-0.5">Arrive in the present moment — the only place life actually happens</p>
                    </div>
                    <Leaf className="w-6 h-6 text-emerald-400/40" />
                </header>

                {/* Exercise Selector */}
                <div className="flex gap-2 mb-8 overflow-x-auto">
                    {EXERCISES.map((ex, i) => (
                        <button key={ex.name} onClick={() => setSelectedIdx(i)}
                            className={`px-4 py-3 rounded-xl text-center transition-all whitespace-nowrap ${selectedIdx === i ? 'bg-emerald-500/10 border border-emerald-500/20' : 'bg-white/[0.02] border border-white/[0.04]'}`}>
                            <span className="text-lg block mb-1">{ex.emoji}</span>
                            <span className={`text-[10px] font-bold uppercase tracking-[0.1em] ${selectedIdx === i ? 'text-emerald-300' : 'text-white/20'}`}>{ex.name}</span>
                        </button>
                    ))}
                </div>

                {/* Timer Circle */}
                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                    className="rounded-[3rem] border border-white/[0.04] bg-white/[0.015] p-10 mb-8 flex flex-col items-center">
                    <div className="relative w-48 h-48 mb-6">
                        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 200 200">
                            <circle cx="100" cy="100" r="90" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="4" />
                            <motion.circle cx="100" cy="100" r="90" fill="none" stroke="rgba(52,211,153,0.4)"
                                strokeWidth="4" strokeLinecap="round" strokeDasharray={2 * Math.PI * 90}
                                strokeDashoffset={2 * Math.PI * 90 * (1 - progress)} transition={{ duration: 0.5 }} />
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                            <p className="text-4xl font-[200] text-white font-mono">
                                {String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}
                            </p>
                            <p className="text-[10px] text-white/20 mt-1">{exercise.name}</p>
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="flex items-center gap-4 mb-6">
                        <button onClick={reset}
                            className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                            <RotateCcw className="w-5 h-5 text-white/30" />
                        </button>
                        <button onClick={() => setIsRunning(!isRunning)}
                            className={`p-5 rounded-2xl transition-all ${isRunning ? 'bg-emerald-500/20 border border-emerald-500/30' : 'bg-white/[0.04] border border-white/[0.05]'}`}>
                            {isRunning ? <Pause className="w-6 h-6 text-emerald-300" /> : <Play className="w-6 h-6 text-white ml-0.5" />}
                        </button>
                        <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.04]">
                            <Clock className="w-5 h-5 text-white/30" />
                        </div>
                    </div>

                    {/* Instruction / Checkpoint Message */}
                    <div className="text-center min-h-[60px] flex items-center justify-center">
                        <motion.p key={currentMessage || 'default'} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }}
                            className="text-sm text-white/40 leading-relaxed max-w-sm italic">
                            {currentMessage || exercise.instruction}
                        </motion.p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

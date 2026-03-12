import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Scan, Clock, BarChart3, Zap, AlertTriangle, CheckCircle, Activity } from 'lucide-react';

// ─── CONSISTENCY WAVE (Native Canvas) ───
function ConsistencyWave({ data }: { data: number[] }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d')!;
        const W = 500, H = 100;
        canvas.width = W * 2; canvas.height = H * 2;
        ctx.scale(2, 2);

        // Grid
        ctx.strokeStyle = 'rgba(255,255,255,0.03)';
        ctx.lineWidth = 1;
        for (let y = 25; y < H; y += 25) {
            ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(W, y); ctx.stroke();
        }

        if (data.length < 2) return;

        const points = data.map((v, i) => ({
            x: (i / (data.length - 1)) * W,
            y: H - (v / 100) * H,
        }));

        // Fill
        const grad = ctx.createLinearGradient(0, 0, 0, H);
        grad.addColorStop(0, 'rgba(52,211,153,0.15)');
        grad.addColorStop(1, 'rgba(52,211,153,0)');
        ctx.beginPath();
        ctx.moveTo(0, H);
        points.forEach((p, i) => {
            if (i === 0) { ctx.lineTo(p.x, p.y); return; }
            const prev = points[i - 1];
            const cpx = (prev.x + p.x) / 2;
            ctx.bezierCurveTo(cpx, prev.y, cpx, p.y, p.x, p.y);
        });
        ctx.lineTo(W, H); ctx.closePath();
        ctx.fillStyle = grad; ctx.fill();

        // Line
        ctx.beginPath();
        points.forEach((p, i) => {
            if (i === 0) { ctx.moveTo(p.x, p.y); return; }
            const prev = points[i - 1];
            const cpx = (prev.x + p.x) / 2;
            ctx.bezierCurveTo(cpx, prev.y, cpx, p.y, p.x, p.y);
        });
        ctx.strokeStyle = 'rgba(52,211,153,0.6)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Anomaly dots (low consistency)
        points.forEach((p, i) => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, data[i] < 50 ? 4 : 2, 0, Math.PI * 2);
            ctx.fillStyle = data[i] < 50 ? 'rgba(244,63,94,0.8)' : 'rgba(52,211,153,0.6)';
            ctx.fill();
        });
    }, [data]);

    return <canvas ref={canvasRef} className="w-full h-auto" style={{ maxHeight: '100px' }} />;
}

// ─── MAIN ───
export default function BehaviorDecoder() {
    const navigate = useNavigate();

    const consistencyData = [72, 68, 75, 80, 45, 82, 88, 42, 78, 85, 90, 65, 92, 87, 38, 85, 90, 88, 92, 95];

    const responseTimingPatterns = [
        { question: 'Are you honest with people you love?', time: 2.1, avg: 8.5, flag: 'instant', interpretation: 'Answered instantly (2.1s vs 8.5s avg). Extremely fast responses often indicate rehearsed answers — the truth you tell yourself rather than the truth you live.' },
        { question: 'Do you avoid conflict?', time: 18.7, avg: 8.5, flag: 'hesitation', interpretation: 'Took 18.7s to answer (2.2x the average). Extended deliberation suggests internal conflict — you know the honest answer but resist admitting it.' },
        { question: 'Would you sacrifice career for love?', time: 14.2, avg: 8.5, flag: 'hesitation', interpretation: 'The pause reveals genuine tension between values. Your final answer may reflect what you want to believe, not what you\'d actually do under pressure.' },
        { question: 'Do you feel lonely?', time: 1.8, avg: 8.5, flag: 'instant', interpretation: 'Instant "no" to loneliness questions often mask the opposite feeling. The speed suggests a well-practiced deflection.' },
    ];

    const truePersonality = [
        { trait: 'Social Conformity', detected: 67, selfReported: 25, gap: 42, meaning: 'You believe you\'re a non-conformist, but your answers align with social desirability bias 67% of the time. You unconsciously craft responses that make you look good.' },
        { trait: 'Emotional Avoidance', detected: 58, selfReported: 20, gap: 38, meaning: 'You describe yourself as emotionally open, but your language patterns show systematic avoidance of deep emotional vulnerability. You intellectualize feelings instead of processing them.' },
        { trait: 'Authentic Courage', detected: 45, selfReported: 82, gap: -37, meaning: 'The largest gap in your profile. You rate yourself very high on courage, but behavioral patterns show consistent choice of safe options and conflict avoidance.' },
        { trait: 'Genuine Empathy', detected: 78, selfReported: 85, gap: -7, meaning: 'Near alignment. Your empathy appears genuine — one of your most authentic traits, though it occasionally becomes codependent.' },
        { trait: 'Self-Deception', detected: 52, selfReported: 10, gap: 42, meaning: 'The core metric. Everyone self-deceives, but the gap between your self-assessment (10%) and detected patterns (52%) reveals significant blind spots in self-awareness.' },
    ];

    const lieIndicators = [
        { label: 'Answer Consistency', score: 71, status: 'moderate' as const, detail: 'Your answers to similar questions phrased differently match only 71% of the time. Areas of inconsistency: conflict resolution, self-image, and relationship dynamics.' },
        { label: 'Response Time Variance', score: 45, status: 'flagged' as const, detail: 'High variance in response times (σ=6.2s). This suggests some answers are genuine contemplation while others are automatic, rehearsed responses.' },
        { label: 'Social Desirability Bias', score: 67, status: 'moderate' as const, detail: 'Your answers correlate with socially desirable responses 67% of the time. This is above average (50%) and indicates performance over authenticity.' },
        { label: 'Emotional Language Depth', score: 82, status: 'authentic' as const, detail: 'Your explanations use specific, personal, emotionally rich language 82% of the time. This is a strong indicator of genuineness in your longer responses.' },
        { label: 'Contradiction Index', score: 38, status: 'flagged' as const, detail: '38% of your value-claiming statements contradict your actual behavioral choices. Key contradiction: claiming independence while patterns show approval-seeking.' },
    ];

    const statusColors = {
        authentic: { text: 'text-emerald-400', bg: 'bg-emerald-500/10', icon: CheckCircle },
        moderate: { text: 'text-amber-400', bg: 'bg-amber-500/10', icon: AlertTriangle },
        flagged: { text: 'text-rose-400', bg: 'bg-rose-500/10', icon: AlertTriangle },
    };

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-emerald-950/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-20%] left-[-10%] w-[40%] h-[40%] bg-rose-950/8 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Behavior Decoder</h1>
                        <p className="text-xs text-white/20 mt-0.5">What your patterns reveal when your words don't</p>
                    </div>
                    <Scan className="w-6 h-6 text-emerald-400/40" />
                </header>

                {/* Warning */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-rose-500/10 bg-rose-500/[0.02] p-5 mb-8">
                    <p className="text-sm text-white/30 leading-relaxed">
                        <span className="text-rose-400 font-medium">This is not what you say — it's what you do.</span> The algorithm analyzes your response timing, consistency across questions, language patterns, and contradictions to decode your actual behavior — not your performance of behavior.
                    </p>
                </motion.div>

                {/* ─── CONSISTENCY WAVE ─── */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                    className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-8 mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <Activity className="w-5 h-5 text-emerald-400/60" />
                        <h2 className="text-lg font-light text-white">Consistency Wave</h2>
                    </div>
                    <p className="text-xs text-white/20 mb-4">How consistent are your answers when the same concept is presented differently? Red dots = inconsistency spikes.</p>
                    <ConsistencyWave data={consistencyData} />
                    <div className="flex items-center gap-6 mt-3 text-[10px] text-white/15">
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400/60" /> Consistent</span>
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-400/80" /> Inconsistent</span>
                    </div>
                </motion.div>

                {/* ─── RESPONSE TIMING ANALYSIS ─── */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                    className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-8 mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <Clock className="w-5 h-5 text-amber-400/60" />
                        <h2 className="text-lg font-light text-white">Response Timing Patterns</h2>
                    </div>
                    <p className="text-xs text-white/20 mb-6">Instant answers often mean rehearsed beliefs. Long pauses suggest internal conflict. Both are revealing.</p>

                    <div className="space-y-4">
                        {responseTimingPatterns.map((rtp, i) => (
                            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + i * 0.05 }}
                                className="rounded-2xl border border-white/[0.04] bg-white/[0.01] p-5">
                                <div className="flex items-center gap-3 mb-2">
                                    <span className={`text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-0.5 rounded ${rtp.flag === 'instant' ? 'text-cyan-400 bg-cyan-500/10' : 'text-amber-400 bg-amber-500/10'
                                        }`}>{rtp.flag === 'instant' ? '⚡ Instant' : '⏳ Hesitation'}</span>
                                    <span className="text-xs text-white/20 ml-auto font-mono">{rtp.time}s <span className="text-white/10">/ avg {rtp.avg}s</span></span>
                                </div>
                                <p className="text-sm text-white/90 font-medium mb-2 italic">"{rtp.question}"</p>
                                <p className="text-xs text-white/20 leading-relaxed">{rtp.interpretation}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* ─── TRUE PERSONALITY REVEAL ─── */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                    className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-8 mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <BarChart3 className="w-5 h-5 text-indigo-400/60" />
                        <h2 className="text-lg font-light text-white">True Personality vs Self-Image</h2>
                    </div>
                    <p className="text-xs text-white/20 mb-6">What you claim vs what your behavior reveals. The gap is your self-deception index.</p>

                    <div className="space-y-5">
                        {truePersonality.map((tp, i) => (
                            <motion.div key={tp.trait} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 + i * 0.05 }}>
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="text-sm font-medium text-white">{tp.trait}</span>
                                    <span className={`text-[10px] font-mono ml-auto ${Math.abs(tp.gap) > 25 ? 'text-rose-400' : Math.abs(tp.gap) > 10 ? 'text-amber-400' : 'text-emerald-400'}`}>
                                        Gap: {tp.gap > 0 ? '+' : ''}{tp.gap}%
                                    </span>
                                </div>
                                <div className="relative h-4 bg-white/[0.03] rounded-full overflow-hidden mb-2">
                                    <div className="absolute inset-y-0 left-0 bg-indigo-500/30 rounded-full" style={{ width: `${tp.selfReported}%` }} />
                                    <div className="absolute inset-y-0 left-0 rounded-full" style={{ width: `${tp.detected}%`, backgroundColor: Math.abs(tp.gap) > 25 ? 'rgba(244,63,94,0.4)' : Math.abs(tp.gap) > 10 ? 'rgba(251,191,36,0.4)' : 'rgba(52,211,153,0.4)' }} />
                                </div>
                                <p className="text-xs text-white/20 leading-relaxed">{tp.meaning}</p>
                            </motion.div>
                        ))}

                        <div className="flex items-center gap-4 mt-4 text-[10px] text-white/15">
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-500/40" /> Self-reported</span>
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-400/40" /> Behavior-detected</span>
                        </div>
                    </div>
                </motion.div>

                {/* ─── LIE-DETECTION INDICATORS ─── */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                    className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-8 mb-12">
                    <div className="flex items-center gap-3 mb-2">
                        <Zap className="w-5 h-5 text-rose-400/60" />
                        <h2 className="text-lg font-light text-white">Authenticity Indicators</h2>
                    </div>
                    <p className="text-xs text-white/20 mb-6">Five metrics that detect whether you're telling the truth — not just to Mirror, but to yourself.</p>

                    <div className="space-y-3">
                        {lieIndicators.map((li, i) => {
                            const sc = statusColors[li.status];
                            const StatusIcon = sc.icon;
                            return (
                                <motion.div key={li.label} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.5 + i * 0.05 }}
                                    className="rounded-2xl border border-white/[0.04] bg-white/[0.01] p-5">
                                    <div className="flex items-center gap-3 mb-2">
                                        <StatusIcon className={`w-4 h-4 ${sc.text}`} />
                                        <span className="text-sm font-medium text-white">{li.label}</span>
                                        <span className={`ml-auto text-lg font-light ${sc.text}`}>{li.score}%</span>
                                    </div>
                                    <div className="h-1.5 bg-white/[0.03] rounded-full overflow-hidden mb-3">
                                        <motion.div initial={{ width: 0 }} animate={{ width: `${li.score}%` }}
                                            transition={{ duration: 1, delay: 0.6 + i * 0.1 }}
                                            className="h-full rounded-full"
                                            style={{ backgroundColor: li.status === 'authentic' ? 'rgba(52,211,153,0.5)' : li.status === 'moderate' ? 'rgba(251,191,36,0.5)' : 'rgba(244,63,94,0.5)' }} />
                                    </div>
                                    <p className="text-xs text-white/20 leading-relaxed">{li.detail}</p>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Footer */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
                    className="text-center mb-12">
                    <p className="text-white/20 text-sm italic">"The first principle is that you must not fool yourself — and you are the easiest person to fool."</p>
                    <p className="text-white/10 text-xs mt-1">— Richard Feynman</p>
                </motion.div>
            </div>
        </div>
    );
}

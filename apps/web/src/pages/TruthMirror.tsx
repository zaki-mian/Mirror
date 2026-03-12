import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, AlertTriangle, Eye, Brain, Heart, Shield, TrendingUp, Zap } from 'lucide-react';

// ─── CONTRADICTION RADAR (Native Canvas) ───
function ContradictionRadar({ dimensions }: { dimensions: { label: string; selfScore: number; realScore: number }[] }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d')!;
        const size = 300;
        canvas.width = size * 2; canvas.height = size * 2;
        ctx.scale(2, 2);
        const cx = size / 2, cy = size / 2, R = 110;
        const n = dimensions.length;
        const angleStep = (2 * Math.PI) / n;

        // Draw web rings
        for (let ring = 1; ring <= 4; ring++) {
            ctx.beginPath();
            const r = (R / 4) * ring;
            for (let i = 0; i <= n; i++) {
                const angle = i * angleStep - Math.PI / 2;
                const x = cx + r * Math.cos(angle);
                const y = cy + r * Math.sin(angle);
                i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.strokeStyle = `rgba(255,255,255,${ring === 4 ? 0.06 : 0.03})`;
            ctx.lineWidth = 1;
            ctx.stroke();
        }

        // Draw axes
        for (let i = 0; i < n; i++) {
            const angle = i * angleStep - Math.PI / 2;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + R * Math.cos(angle), cy + R * Math.sin(angle));
            ctx.strokeStyle = 'rgba(255,255,255,0.04)';
            ctx.stroke();
        }

        // Draw "Self-Perception" polygon (what you think you are)
        ctx.beginPath();
        dimensions.forEach((d, i) => {
            const angle = i * angleStep - Math.PI / 2;
            const r = (d.selfScore / 100) * R;
            const x = cx + r * Math.cos(angle);
            const y = cy + r * Math.sin(angle);
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        });
        ctx.closePath();
        ctx.fillStyle = 'rgba(99,102,241,0.12)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(99,102,241,0.5)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Draw "Reality" polygon (what your behavior reveals)
        ctx.beginPath();
        dimensions.forEach((d, i) => {
            const angle = i * angleStep - Math.PI / 2;
            const r = (d.realScore / 100) * R;
            const x = cx + r * Math.cos(angle);
            const y = cy + r * Math.sin(angle);
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        });
        ctx.closePath();
        ctx.fillStyle = 'rgba(236,72,153,0.10)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(236,72,153,0.5)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Labels
        ctx.font = '10px system-ui';
        ctx.fillStyle = 'rgba(148,163,184,0.8)';
        ctx.textAlign = 'center';
        dimensions.forEach((d, i) => {
            const angle = i * angleStep - Math.PI / 2;
            const labelR = R + 20;
            const x = cx + labelR * Math.cos(angle);
            const y = cy + labelR * Math.sin(angle);
            ctx.fillText(d.label, x, y + 4);
        });
    }, [dimensions]);

    return <canvas ref={canvasRef} className="w-full max-w-[300px] h-auto aspect-square" />;
}

// ─── MAIN PAGE ───
export default function TruthMirror() {
    const navigate = useNavigate();
    const [revealedSection, setRevealedSection] = useState<number | null>(null);

    // Simulated data (in production: aggregated from all user responses + behavioral analysis)
    const radarDimensions = [
        { label: 'Honesty', selfScore: 92, realScore: 74 },
        { label: 'Empathy', selfScore: 88, realScore: 82 },
        { label: 'Courage', selfScore: 85, realScore: 58 },
        { label: 'Openness', selfScore: 78, realScore: 65 },
        { label: 'Integrity', selfScore: 94, realScore: 88 },
        { label: 'Vulnerability', selfScore: 60, realScore: 45 },
    ];

    const contradictions = [
        {
            icon: AlertTriangle,
            title: 'You say you value honesty, but you avoid hard conversations',
            detail: 'In 7 of your reflections, you chose the comfortable answer when a harder truth was available. On Day 5, you said "I always speak my mind" but on Day 8 you admitted "I stay quiet to keep the peace."',
            severity: 'high' as const,
        },
        {
            icon: Eye,
            title: 'Your courage score has a gap',
            detail: 'You rate yourself highly on courage, but your behavioral patterns show risk-aversion. You tend to pick the safe option 72% of the time when ethical dilemmas are presented.',
            severity: 'medium' as const,
        },
        {
            icon: Heart,
            title: 'Vulnerability is your growth edge',
            detail: 'You consistently score low on vulnerability in both self-assessment AND behavior. This isn\'t a contradiction — it\'s a defended area. The algorithm notices you deflect with humor when deep emotions surface.',
            severity: 'insight' as const,
        },
    ];

    const sacrifices = [
        { gave: 'Comfort', forWhat: 'Growth', strength: 65 },
        { gave: 'Popularity', forWhat: 'Authenticity', strength: 82 },
        { gave: 'Control', forWhat: 'Trust', strength: 48 },
        { gave: 'Certainty', forWhat: 'Adventure', strength: 37 },
    ];

    const severityColors = {
        high: { bg: 'bg-rose-500/10', border: 'border-rose-500/15', text: 'text-rose-400', label: 'Contradiction' },
        medium: { bg: 'bg-amber-500/10', border: 'border-amber-500/15', text: 'text-amber-400', label: 'Blind Spot' },
        insight: { bg: 'bg-indigo-500/10', border: 'border-indigo-500/15', text: 'text-indigo-400', label: 'Insight' },
    };

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-rose-950/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[45%] h-[45%] bg-indigo-950/10 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 py-8">
                {/* Header */}
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">The Truth Mirror</h1>
                        <p className="text-xs text-white/20 mt-0.5">Who you really are, beyond what you tell yourself</p>
                    </div>
                    <Brain className="w-6 h-6 text-rose-400/40" />
                </header>

                {/* Warning */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-rose-500/10 bg-rose-500/[0.02] p-5 mb-8">
                    <p className="text-sm text-white/30 leading-relaxed">
                        <span className="text-rose-400 font-medium">This page shows you what your patterns reveal</span> — not what you want to hear.
                        The gap between self-perception and reality is where growth lives. Embrace it.
                    </p>
                </motion.div>

                {/* ─── CONTRADICTION RADAR ─── */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                    className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-8 mb-8">
                    <div className="flex items-center gap-3 mb-6">
                        <Eye className="w-5 h-5 text-indigo-400/60" />
                        <div>
                            <h2 className="text-lg font-light text-white">Self-Perception vs Reality</h2>
                            <p className="text-xs text-white/20">Blue = how you see yourself. Pink = what your patterns reveal.</p>
                        </div>
                    </div>
                    <div className="flex flex-col md:flex-row items-center gap-8">
                        <ContradictionRadar dimensions={radarDimensions} />
                        <div className="flex-1 space-y-3">
                            {radarDimensions.map((d, i) => {
                                const gap = d.selfScore - d.realScore;
                                return (
                                    <motion.div key={d.label} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: 0.4 + i * 0.06 }}
                                        className="flex items-center gap-3">
                                        <span className="text-xs text-white/30 w-20 text-right">{d.label}</span>
                                        <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden relative">
                                            <div className="absolute inset-y-0 left-0 bg-indigo-500/40 rounded-full" style={{ width: `${d.selfScore}%` }} />
                                            <div className="absolute inset-y-0 left-0 bg-pink-500/60 rounded-full" style={{ width: `${d.realScore}%` }} />
                                        </div>
                                        <span className={`text-xs font-mono w-10 ${gap > 15 ? 'text-rose-400' : gap > 5 ? 'text-amber-400' : 'text-emerald-400'}`}>
                                            {gap > 0 ? `-${gap}` : `+${Math.abs(gap)}`}
                                        </span>
                                    </motion.div>
                                );
                            })}
                            <div className="flex items-center gap-4 mt-4 text-[10px] text-white/15">
                                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-500/60" /> You think</span>
                                <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-pink-500/60" /> Reality</span>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* ─── CONTRADICTIONS DETECTED ─── */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                    className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-8 mb-8">
                    <div className="flex items-center gap-3 mb-6">
                        <AlertTriangle className="w-5 h-5 text-amber-400/60" />
                        <h2 className="text-lg font-light text-white">Patterns the Algorithm Noticed</h2>
                    </div>
                    <div className="space-y-3">
                        {contradictions.map((c, i) => {
                            const sc = severityColors[c.severity];
                            const expanded = revealedSection === i;
                            return (
                                <motion.div key={i} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.5 + i * 0.1 }}
                                    className={`rounded-2xl border ${sc.border} ${sc.bg} overflow-hidden`}>
                                    <button onClick={() => setRevealedSection(expanded ? null : i)}
                                        className="w-full p-5 flex items-start gap-4 text-left">
                                        <c.icon className={`w-5 h-5 ${sc.text} shrink-0 mt-0.5`} />
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className={`text-[9px] font-bold uppercase tracking-[0.15em] ${sc.text}`}>{sc.label}</span>
                                            </div>
                                            <p className="text-sm text-white font-medium leading-relaxed">{c.title}</p>
                                        </div>
                                    </button>
                                    <AnimatePresence>
                                        {expanded && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                                <div className="px-5 pb-5 pt-0 border-t border-white/[0.04]">
                                                    <p className="text-xs text-white/30 leading-relaxed mt-3">{c.detail}</p>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* ─── SACRIFICE ANALYSIS ─── */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                    className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-8 mb-12">
                    <div className="flex items-center gap-3 mb-2">
                        <Shield className="w-5 h-5 text-purple-400/60" />
                        <h2 className="text-lg font-light text-white">What You Sacrifice</h2>
                    </div>
                    <p className="text-xs text-white/20 mb-6">Every value you hold requires giving something up. Here's what your patterns reveal.</p>
                    <div className="space-y-5">
                        {sacrifices.map((s, i) => (
                            <motion.div key={i} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.7 + i * 0.08 }}
                                className="flex items-center gap-4">
                                <div className="text-right w-24">
                                    <span className="text-sm text-rose-400/80 font-medium">{s.gave}</span>
                                </div>
                                <div className="flex-1 relative">
                                    <div className="h-3 bg-white/[0.03] rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${s.strength}%` }}
                                            transition={{ duration: 1.5, delay: 0.8 + i * 0.1 }}
                                            className="h-full rounded-full bg-gradient-to-r from-rose-500/40 to-purple-500/40"
                                        />
                                    </div>
                                    <Zap className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-6 w-3 h-3 text-white/15" />
                                </div>
                                <div className="w-24">
                                    <span className="text-sm text-emerald-400/80 font-medium">{s.forWhat}</span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    <div className="flex justify-center gap-10 mt-6 text-[10px] text-white/15 uppercase tracking-[0.2em]">
                        <span>← You give up</span>
                        <span>You gain →</span>
                    </div>
                </motion.div>

                {/* Growth CTA */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
                    className="text-center mb-12">
                    <TrendingUp className="w-6 h-6 text-emerald-400/30 mx-auto mb-3" />
                    <p className="text-white/20 text-sm italic">
                        "The truth will set you free, but first it will make you uncomfortable."
                    </p>
                    <p className="text-white/10 text-xs mt-1">— Gloria Steinem</p>
                </motion.div>
            </div>
        </div>
    );
}

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Brain, ShieldAlert, Fingerprint, AlertCircle, Layers, Eye } from 'lucide-react';

// ─── BIG FIVE PERSONALITY RADAR (Native Canvas) ───
function BigFiveRadar({ traits }: { traits: { label: string; score: number; color: string }[] }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d')!;
        const size = 280;
        canvas.width = size * 2; canvas.height = size * 2;
        ctx.scale(2, 2);
        const cx = size / 2, cy = size / 2, R = 105;
        const n = traits.length;
        const angleStep = (2 * Math.PI) / n;

        // Web rings
        for (let ring = 1; ring <= 5; ring++) {
            const r = (R / 5) * ring;
            ctx.beginPath();
            for (let i = 0; i <= n; i++) {
                const angle = i * angleStep - Math.PI / 2;
                const x = cx + r * Math.cos(angle);
                const y = cy + r * Math.sin(angle);
                i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.strokeStyle = `rgba(255,255,255,${ring === 5 ? 0.06 : 0.025})`;
            ctx.lineWidth = 1;
            ctx.stroke();
        }

        // Axes
        for (let i = 0; i < n; i++) {
            const angle = i * angleStep - Math.PI / 2;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + R * Math.cos(angle), cy + R * Math.sin(angle));
            ctx.strokeStyle = 'rgba(255,255,255,0.03)';
            ctx.stroke();
        }

        // Personality polygon
        ctx.beginPath();
        traits.forEach((t, i) => {
            const angle = i * angleStep - Math.PI / 2;
            const r = (t.score / 100) * R;
            const x = cx + r * Math.cos(angle);
            const y = cy + r * Math.sin(angle);
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        });
        ctx.closePath();
        const gradient = ctx.createRadialGradient(cx, cy, 0, cx, cy, R);
        gradient.addColorStop(0, 'rgba(139,92,246,0.25)');
        gradient.addColorStop(1, 'rgba(139,92,246,0.05)');
        ctx.fillStyle = gradient;
        ctx.fill();
        ctx.strokeStyle = 'rgba(139,92,246,0.6)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Dots & labels
        traits.forEach((t, i) => {
            const angle = i * angleStep - Math.PI / 2;
            const r = (t.score / 100) * R;
            const x = cx + r * Math.cos(angle);
            const y = cy + r * Math.sin(angle);

            // Dot
            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fillStyle = t.color;
            ctx.fill();
            ctx.strokeStyle = 'rgba(0,0,0,0.3)';
            ctx.lineWidth = 1;
            ctx.stroke();

            // Label
            const labelR = R + 22;
            const lx = cx + labelR * Math.cos(angle);
            const ly = cy + labelR * Math.sin(angle);
            ctx.font = 'bold 9px system-ui';
            ctx.fillStyle = 'rgba(148,163,184,0.7)';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            ctx.fillText(t.label, lx, ly);
        });
    }, [traits]);

    return <canvas ref={canvasRef} className="w-full max-w-[280px] h-auto aspect-square" />;
}

// ─── MAIN PAGE ───
export default function PsychologyLab() {
    const navigate = useNavigate();

    const bigFive = [
        { label: 'Openness', score: 82, color: 'rgba(167,139,250,0.9)' },
        { label: 'Conscientiousness', score: 68, color: 'rgba(96,165,250,0.9)' },
        { label: 'Extraversion', score: 45, color: 'rgba(251,191,36,0.9)' },
        { label: 'Agreeableness', score: 74, color: 'rgba(52,211,153,0.9)' },
        { label: 'Neuroticism', score: 58, color: 'rgba(244,63,94,0.9)' },
    ];

    const attachmentStyle = {
        primary: 'Anxious-Preoccupied',
        description: 'You crave deep connection but fear abandonment. You tend to overanalyze others\' emotional signals and may sacrifice your own needs to maintain closeness. Under stress, you seek reassurance — sometimes to the point of pushing people away.',
        subScores: [
            { label: 'Secure', pct: 28 },
            { label: 'Anxious', pct: 42 },
            { label: 'Avoidant', pct: 18 },
            { label: 'Disorganized', pct: 12 },
        ],
    };

    const defenseMechanisms = [
        { name: 'Intellectualization', frequency: 78, description: 'You avoid emotional pain by analyzing it logically. When hurt, you explain rather than feel.', maturity: 'Neurotic' },
        { name: 'Humor', frequency: 72, description: 'You deflect vulnerability with humor. It protects you but prevents depth.', maturity: 'Mature' },
        { name: 'Rationalization', frequency: 65, description: 'You create logical justifications for emotionally-driven decisions after the fact.', maturity: 'Neurotic' },
        { name: 'Sublimation', frequency: 55, description: 'You channel difficult emotions into productive work. Healthy, but can mask avoidance.', maturity: 'Mature' },
        { name: 'Projection', frequency: 34, description: 'Occasionally, you attribute your own unacceptable feelings to others.', maturity: 'Immature' },
    ];

    const cognitiveBiases = [
        { name: 'Confirmation Bias', strength: 71, detail: 'You tend to seek information that confirms your pre-existing beliefs. In reflections, you gravitate toward self-validating narratives over challenging ones.' },
        { name: 'Negativity Bias', strength: 62, detail: 'You give more weight to negative experiences than positive ones. Your evening reflections dwell on mistakes more than achievements.' },
        { name: 'Anchoring Effect', strength: 58, detail: 'Your first impression of situations heavily influences your final judgment. You rarely revise initial assessments.' },
        { name: 'Availability Heuristic', strength: 45, detail: 'You judge the probability of events based on how easily examples come to mind, not actual statistics.' },
        { name: 'Sunk Cost Fallacy', strength: 39, detail: 'You continue investing in relationships and decisions because of past investment, not future potential.' },
    ];

    const maturityColors: Record<string, { text: string; bg: string }> = {
        Mature: { text: 'text-emerald-400', bg: 'bg-emerald-500/10' },
        Neurotic: { text: 'text-amber-400', bg: 'bg-amber-500/10' },
        Immature: { text: 'text-rose-400', bg: 'bg-rose-500/10' },
    };

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-950/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] bg-indigo-950/8 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 py-8">
                {/* Header */}
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Psychology Lab</h1>
                        <p className="text-xs text-white/20 mt-0.5">Your mind, decoded by behavioral science</p>
                    </div>
                    <Brain className="w-6 h-6 text-purple-400/40" />
                </header>

                {/* ─── BIG FIVE PERSONALITY ─── */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-8 mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <Fingerprint className="w-5 h-5 text-purple-400/60" />
                        <h2 className="text-lg font-light text-white">The Big Five Personality Profile</h2>
                    </div>
                    <p className="text-xs text-white/20 mb-6">Based on the OCEAN model — the gold standard of personality psychology. Derived from your 90-day reflection patterns.</p>
                    <div className="flex flex-col md:flex-row items-center gap-8">
                        <BigFiveRadar traits={bigFive} />
                        <div className="flex-1 space-y-4">
                            {bigFive.map((trait, i) => (
                                <motion.div key={trait.label} initial={{ opacity: 0, x: 10 }} animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.2 + i * 0.06 }} className="flex items-center gap-3">
                                    <span className="text-xs text-white/30 w-32 text-right">{trait.label}</span>
                                    <div className="flex-1 h-2.5 bg-white/[0.03] rounded-full overflow-hidden">
                                        <motion.div initial={{ width: 0 }} animate={{ width: `${trait.score}%` }}
                                            transition={{ duration: 1.2, delay: 0.3 + i * 0.1 }}
                                            className="h-full rounded-full" style={{ backgroundColor: trait.color }} />
                                    </div>
                                    <span className="text-xs font-mono text-white w-8">{trait.score}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </motion.div>

                {/* ─── ATTACHMENT STYLE ─── */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                    className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-8 mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <Layers className="w-5 h-5 text-pink-400/60" />
                        <h2 className="text-lg font-light text-white">Attachment Style</h2>
                    </div>
                    <p className="text-xs text-white/20 mb-6">How you bond with others — formed in childhood, visible in every relationship.</p>

                    <div className="rounded-2xl border border-pink-500/15 bg-pink-500/[0.03] p-6 mb-6">
                        <div className="flex items-center gap-2 mb-3">
                            <span className="text-sm font-semibold text-pink-300">{attachmentStyle.primary}</span>
                            <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-pink-400 bg-pink-500/10 px-2 py-0.5 rounded">Primary</span>
                        </div>
                        <p className="text-sm text-white/30 leading-relaxed">{attachmentStyle.description}</p>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                        {attachmentStyle.subScores.map((s, i) => (
                            <motion.div key={s.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + i * 0.05 }}
                                className={`rounded-xl border border-white/[0.04] bg-white/[0.02] p-4 text-center ${s.label === 'Anxious' ? 'ring-1 ring-pink-500/20' : ''}`}>
                                <p className="text-2xl font-light text-white">{s.pct}%</p>
                                <p className="text-[10px] text-white/20 uppercase tracking-wider mt-1">{s.label}</p>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* ─── DEFENSE MECHANISMS ─── */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                    className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-8 mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <ShieldAlert className="w-5 h-5 text-amber-400/60" />
                        <h2 className="text-lg font-light text-white">Defense Mechanisms</h2>
                    </div>
                    <p className="text-xs text-white/20 mb-6">Unconscious strategies your mind uses to protect you from emotional pain. Detected from reflection language patterns.</p>

                    <div className="space-y-4">
                        {defenseMechanisms.map((def, i) => {
                            const mc = maturityColors[def.maturity];
                            return (
                                <motion.div key={def.name} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.4 + i * 0.06 }}
                                    className="rounded-2xl border border-white/[0.04] bg-white/[0.01] p-5">
                                    <div className="flex items-center gap-3 mb-2">
                                        <span className="text-sm font-medium text-white">{def.name}</span>
                                        <span className={`text-[9px] font-bold uppercase tracking-[0.15em] ${mc.text} ${mc.bg} px-2 py-0.5 rounded`}>
                                            {def.maturity}
                                        </span>
                                        <span className="text-xs text-white/20 ml-auto font-mono">{def.frequency}%</span>
                                    </div>
                                    <p className="text-xs text-white/20 leading-relaxed">{def.description}</p>
                                    <div className="mt-3 h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
                                        <motion.div initial={{ width: 0 }} animate={{ width: `${def.frequency}%` }}
                                            transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                                            className={`h-full rounded-full ${mc.bg.replace('/10', '/40')}`}
                                            style={{ backgroundColor: def.maturity === 'Mature' ? 'rgba(52,211,153,0.4)' : def.maturity === 'Neurotic' ? 'rgba(251,191,36,0.4)' : 'rgba(244,63,94,0.4)' }} />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* ─── COGNITIVE BIASES ─── */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                    className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-8 mb-12">
                    <div className="flex items-center gap-3 mb-2">
                        <AlertCircle className="w-5 h-5 text-indigo-400/60" />
                        <h2 className="text-lg font-light text-white">Cognitive Biases Detected</h2>
                    </div>
                    <p className="text-xs text-white/20 mb-6">Mental shortcuts your brain takes that distort reality. Identified from response patterns and decision-making tendencies.</p>

                    <div className="space-y-3">
                        {cognitiveBiases.map((bias, i) => (
                            <motion.div key={bias.name} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.5 + i * 0.05 }}
                                className="flex items-start gap-4 p-4 rounded-2xl border border-white/[0.04] bg-white/[0.01]">
                                <Eye className="w-4 h-4 text-indigo-400/50 shrink-0 mt-1" />
                                <div className="flex-1 min-w-0">
                                    <div className="flex items-center gap-2 mb-1">
                                        <span className="text-sm font-medium text-white">{bias.name}</span>
                                        <span className={`text-[10px] font-mono ${bias.strength >= 60 ? 'text-rose-400' : bias.strength >= 40 ? 'text-amber-400' : 'text-white/20'}`}>
                                            {bias.strength}% influence
                                        </span>
                                    </div>
                                    <p className="text-xs text-white/20 leading-relaxed">{bias.detail}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Footer Quote */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}
                    className="text-center mb-12">
                    <p className="text-white/20 text-sm italic">"Until you make the unconscious conscious, it will direct your life and you will call it fate."</p>
                    <p className="text-white/10 text-xs mt-1">— Carl Jung</p>
                </motion.div>
            </div>
        </div>
    );
}

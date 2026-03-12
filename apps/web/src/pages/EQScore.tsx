import { useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, TrendingUp, AlertCircle } from 'lucide-react';

interface EQDimension {
    name: string;
    score: number;
    description: string;
    strengths: string[];
    growthAreas: string[];
    emoji: string;
}

const DIMENSIONS: EQDimension[] = [
    { name: 'Self-Awareness', score: 72, emoji: '🪞', description: 'Your ability to recognize your own emotions as they happen and understand their impact on your thoughts and behavior.', strengths: ['You can name your emotions with nuance (beyond "good" and "bad")', 'You notice when your mood shifts and can usually identify the trigger'], growthAreas: ['You sometimes rationalize emotions instead of feeling them', 'You over-identify with positive traits and push away uncomfortable self-truths'] },
    { name: 'Self-Regulation', score: 58, emoji: '⚖️', description: 'Your ability to manage disruptive emotions, think before acting, and adapt to changing circumstances.', strengths: ['You rarely lash out in anger publicly', 'You can delay gratification when the stakes are high enough'], growthAreas: ['Under stress, you default to avoidance rather than processing', 'You suppress emotions instead of regulating them — suppression is not regulation'] },
    { name: 'Motivation', score: 81, emoji: '🔥', description: 'Your internal drive to pursue goals with energy and persistence, beyond external rewards.', strengths: ['You set ambitious goals and follow through on most of them', 'You find meaning in the process, not just outcomes'], growthAreas: ['Your motivation can become compulsive — rest feels like failure', 'You sometimes use achievement as a substitute for emotional fulfillment'] },
    { name: 'Empathy', score: 67, emoji: '🤲', description: 'Your ability to understand and share the feelings of others — not just intellectually, but emotionally.', strengths: ['You notice when someone is uncomfortable before they say anything', 'You can hold space for difficult emotions without trying to fix them'], growthAreas: ['Your empathy is selective — stronger for people similar to you', 'You sometimes confuse emotional contagion (absorbing others\' feelings) with true empathy (understanding them)'] },
    { name: 'Social Skills', score: 63, emoji: '🤝', description: 'Your ability to manage relationships, build networks, and navigate social situations effectively.', strengths: ['You can read a room and adjust your communication style', 'People generally trust you and feel comfortable opening up'], growthAreas: ['You avoid difficult conversations, prioritizing harmony over honesty', 'Your social persona is well-crafted — but it exhausts you because it\'s partially performative'] },
];

export default function EQScore() {
    const navigate = useNavigate();
    const canvasRef = useRef<HTMLCanvasElement>(null);

    const overallEQ = Math.round(DIMENSIONS.reduce((s, d) => s + d.score, 0) / DIMENSIONS.length);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        const dpr = window.devicePixelRatio || 1;
        const w = 280; const h = 280;
        canvas.width = w * dpr; canvas.height = h * dpr;
        canvas.style.width = w + 'px'; canvas.style.height = h + 'px';
        ctx.scale(dpr, dpr);

        const cx = w / 2; const cy = h / 2; const r = 100;
        const n = DIMENSIONS.length;

        // Grid
        for (let ring = 1; ring <= 4; ring++) {
            const rr = (r * ring) / 4;
            ctx.beginPath();
            for (let i = 0; i <= n; i++) {
                const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
                const x = cx + rr * Math.cos(angle);
                const y = cy + rr * Math.sin(angle);
                i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.strokeStyle = 'rgba(255,255,255,0.04)';
            ctx.stroke();
        }

        // Spokes
        for (let i = 0; i < n; i++) {
            const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
            ctx.beginPath();
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + r * Math.cos(angle), cy + r * Math.sin(angle));
            ctx.strokeStyle = 'rgba(255,255,255,0.04)';
            ctx.stroke();
        }

        // Data polygon
        ctx.beginPath();
        DIMENSIONS.forEach((dim, i) => {
            const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
            const dr = (r * dim.score) / 100;
            const x = cx + dr * Math.cos(angle);
            const y = cy + dr * Math.sin(angle);
            i === 0 ? ctx.moveTo(x, y) : ctx.lineTo(x, y);
        });
        ctx.closePath();
        ctx.fillStyle = 'rgba(129, 140, 248, 0.12)';
        ctx.fill();
        ctx.strokeStyle = 'rgba(129, 140, 248, 0.5)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Dots with labels
        DIMENSIONS.forEach((dim, i) => {
            const angle = (Math.PI * 2 * i) / n - Math.PI / 2;
            const dr = (r * dim.score) / 100;
            const x = cx + dr * Math.cos(angle);
            const y = cy + dr * Math.sin(angle);

            ctx.beginPath();
            ctx.arc(x, y, 4, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(129, 140, 248, 0.8)';
            ctx.fill();

            // Label
            const lx = cx + (r + 22) * Math.cos(angle);
            const ly = cy + (r + 22) * Math.sin(angle);
            ctx.font = '9px system-ui';
            ctx.fillStyle = 'rgba(148, 163, 184, 0.6)';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            const shortName = dim.name.length > 12 ? dim.name.slice(0, 10) + '…' : dim.name;
            ctx.fillText(shortName, lx, ly);
        });
    }, []);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-indigo-950/8 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Emotional Intelligence</h1>
                        <p className="text-xs text-white/20 mt-0.5">Your EQ profile — based on Daniel Goleman's framework</p>
                    </div>
                    <Heart className="w-6 h-6 text-indigo-400/40" />
                </header>

                {/* Overall Score + Radar */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] p-8 mb-8 flex flex-col items-center">
                    <p className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] mb-1">Overall EQ Score</p>
                    <p className="text-4xl font-[200] text-indigo-400 mb-4">{overallEQ}</p>
                    <canvas ref={canvasRef} className="mb-2" />
                    <p className="text-xs text-white/15 mt-2 text-center max-w-sm">EQ is more predictive of life success than IQ. Unlike IQ, it can be deliberately improved.</p>
                </motion.div>

                {/* Dimension Details */}
                <div className="space-y-4">
                    {DIMENSIONS.map((dim, i) => (
                        <motion.div key={dim.name} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 + i * 0.05 }}
                            className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6">
                            <div className="flex items-center gap-3 mb-3">
                                <span className="text-xl">{dim.emoji}</span>
                                <div className="flex-1">
                                    <span className="text-sm font-medium text-white">{dim.name}</span>
                                    <div className="h-1.5 bg-white/[0.03] rounded-full overflow-hidden mt-1.5 w-32">
                                        <motion.div initial={{ width: 0 }} animate={{ width: `${dim.score}%` }}
                                            transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                                            className="h-full rounded-full"
                                            style={{ backgroundColor: dim.score >= 75 ? 'rgba(52,211,153,0.5)' : dim.score >= 60 ? 'rgba(129,140,248,0.5)' : 'rgba(251,191,36,0.5)' }} />
                                    </div>
                                </div>
                                <span className="text-lg font-light text-white">{dim.score}</span>
                            </div>
                            <p className="text-xs text-white/20 leading-relaxed mb-4">{dim.description}</p>
                            <div className="grid grid-cols-2 gap-3">
                                <div className="rounded-xl bg-emerald-500/[0.04] border border-emerald-500/10 p-3">
                                    <div className="flex items-center gap-1.5 mb-2">
                                        <TrendingUp className="w-3 h-3 text-emerald-400" />
                                        <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-[0.15em]">Strengths</p>
                                    </div>
                                    {dim.strengths.map((s, si) => (
                                        <p key={si} className="text-[10px] text-white/30 leading-relaxed mb-1.5 flex items-start gap-1.5">
                                            <span className="w-1 h-1 rounded-full bg-emerald-400/40 shrink-0 mt-1" />{s}
                                        </p>
                                    ))}
                                </div>
                                <div className="rounded-xl bg-amber-500/[0.04] border border-amber-500/10 p-3">
                                    <div className="flex items-center gap-1.5 mb-2">
                                        <AlertCircle className="w-3 h-3 text-amber-400" />
                                        <p className="text-[9px] font-bold text-amber-400 uppercase tracking-[0.15em]">Growth Areas</p>
                                    </div>
                                    {dim.growthAreas.map((g, gi) => (
                                        <p key={gi} className="text-[10px] text-white/30 leading-relaxed mb-1.5 flex items-start gap-1.5">
                                            <span className="w-1 h-1 rounded-full bg-amber-400/40 shrink-0 mt-1" />{g}
                                        </p>
                                    ))}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}

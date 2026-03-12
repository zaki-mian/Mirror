import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Send, Pen, Shield, Users, Eye } from 'lucide-react';

// ─── COMPASSION SCORE RING (Native Canvas) ───
function CompassionRing({ score }: { score: number }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d')!;
        const size = 180;
        canvas.width = size * 2; canvas.height = size * 2;
        ctx.scale(2, 2);
        const cx = size / 2, cy = size / 2, R = 68, lw = 8;

        // Background ring
        ctx.beginPath();
        ctx.arc(cx, cy, R, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.04)';
        ctx.lineWidth = lw;
        ctx.stroke();

        // Score arc
        const startAngle = -Math.PI / 2;
        const endAngle = startAngle + (score / 100) * Math.PI * 2;
        const gradient = ctx.createLinearGradient(cx - R, cy, cx + R, cy);
        gradient.addColorStop(0, 'rgba(244,114,182,0.8)');
        gradient.addColorStop(1, 'rgba(167,139,250,0.8)');
        ctx.beginPath();
        ctx.arc(cx, cy, R, startAngle, endAngle);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = lw;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Score text
        ctx.font = 'bold 32px system-ui';
        ctx.fillStyle = 'rgba(255,255,255,0.9)';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(`${score}`, cx, cy - 4);

        ctx.font = '9px system-ui';
        ctx.fillStyle = 'rgba(148,163,184,0.6)';
        ctx.fillText('SELF-COMPASSION', cx, cy + 16);
    }, [score]);

    return <canvas ref={canvasRef} className="w-[180px] h-[180px]" />;
}

// ─── MAIN PAGE ───
export default function SelfCompassion() {
    const navigate = useNavigate();
    const [letter, setLetter] = useState('');
    const [saved, setSaved] = useState(false);

    const overallScore = 42;

    const dimensions = [
        {
            name: 'Self-Kindness',
            opposite: 'Self-Judgment',
            score: 35,
            oppositeScore: 72,
            icon: Heart,
            color: 'text-pink-400',
            bg: 'bg-pink-500/10',
            barColor: 'rgba(244,114,182,0.5)',
            description: 'How you treat yourself when you fail or feel inadequate. You are significantly more critical toward yourself than you would ever be toward a friend in the same situation.',
            evidence: 'Your inner voice after mistakes uses words like "stupid," "pathetic," and "always." You punish yourself with withdrawal and self-deprivation. You hold yourself to impossible standards and feel shame — not just disappointment — when you fall short.',
        },
        {
            name: 'Common Humanity',
            opposite: 'Isolation',
            score: 48,
            oppositeScore: 58,
            icon: Users,
            color: 'text-violet-400',
            bg: 'bg-violet-500/10',
            barColor: 'rgba(167,139,250,0.5)',
            description: 'Recognizing that suffering and imperfection are shared human experiences, not evidence that something is uniquely wrong with you.',
            evidence: 'When you struggle, your default response is "Why can\'t I get it together like everyone else?" You intellectually know suffering is universal, but emotionally you feel singled out. You compare your behind-the-scenes to everyone else\'s highlight reel.',
        },
        {
            name: 'Mindfulness',
            opposite: 'Over-Identification',
            score: 55,
            oppositeScore: 52,
            icon: Eye,
            color: 'text-cyan-400',
            bg: 'bg-cyan-500/10',
            barColor: 'rgba(34,211,238,0.5)',
            description: 'Holding painful feelings in balanced awareness rather than suppressing them or being consumed by them.',
            evidence: 'You can recognize emotions in the moment — your mindfulness practice is your strongest compassion muscle. However, under stress, you still get hijacked: the emotion becomes the entire reality rather than a passing weather pattern. Your RAIN practice helps, but it breaks down during high-stakes situations.',
        },
    ];

    const innerDialogue = [
        { trigger: 'Making a mistake at work', harsh: '"You\'re incompetent. Everyone noticed."', compassionate: '"That was hard. You\'re learning. One mistake doesn\'t define your competence."', currentDefault: 'harsh' },
        { trigger: 'Being rejected or excluded', harsh: '"Of course they don\'t want you. You\'re too much."', compassionate: '"That hurts. Rejection is painful for every human. This says nothing about your worth."', currentDefault: 'harsh' },
        { trigger: 'Comparing yourself to others', harsh: '"Everyone is ahead of you. You\'re wasting your life."', compassionate: '"You\'re on your own timeline. Comparison strips the joy from your real progress."', currentDefault: 'harsh' },
        { trigger: 'Feeling overwhelmed', harsh: '"You can\'t handle anything. Why are you so weak?"', compassionate: '"You have a lot on your plate. It\'s okay to ask for help or take a break."', currentDefault: 'mixed' },
    ];

    const handleSave = () => { if (letter.trim()) { setSaved(true); setTimeout(() => setSaved(false), 2000); } };

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-pink-950/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] bg-violet-950/8 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                {/* Header */}
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Self-Compassion</h1>
                        <p className="text-xs text-white/20 mt-0.5">Measuring how kind you are to yourself — the metric that changes everything</p>
                    </div>
                    <Heart className="w-6 h-6 text-pink-400/40" />
                </header>

                {/* ─── OVERALL SCORE ─── */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-[2rem] border border-pink-500/10 bg-pink-500/[0.02] p-8 mb-8">
                    <div className="flex flex-col md:flex-row items-center gap-8">
                        <CompassionRing score={overallScore} />
                        <div className="flex-1 text-center md:text-left">
                            <p className="text-[10px] text-pink-400 font-bold uppercase tracking-[0.3em] mb-2">Your Self-Compassion Level</p>
                            <p className="text-sm text-white/30 leading-relaxed mb-3">
                                Based on <span className="text-pink-300 font-medium">Kristin Neff's Self-Compassion Scale</span> — the most empirically validated measure of how you relate to yourself during suffering.
                            </p>
                            <p className="text-sm text-white/30 leading-relaxed">
                                A score of {overallScore} means you are <span className="text-rose-300 font-medium">significantly harder on yourself than the average person</span>. You have high self-awareness (which is necessary for growth) but low self-kindness (which is necessary for sustainability). You see the truth about yourself — but you use it as a weapon rather than a compass.
                            </p>
                        </div>
                    </div>
                </motion.div>

                {/* ─── THREE DIMENSIONS ─── */}
                <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-4 px-1 flex items-center gap-2">
                    <Shield className="w-3.5 h-3.5" /> The Three Dimensions
                </h3>
                <div className="space-y-4 mb-8">
                    {dimensions.map((dim, i) => {
                        const Icon = dim.icon;
                        return (
                            <motion.div key={dim.name} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.15 + i * 0.08 }}
                                className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6">
                                <div className="flex items-center gap-3 mb-3">
                                    <Icon className={`w-4 h-4 ${dim.color} opacity-70`} />
                                    <span className="text-sm font-medium text-white">{dim.name}</span>
                                    <span className="text-[9px] text-white/15">vs</span>
                                    <span className="text-[10px] text-white/20">{dim.opposite}</span>
                                </div>
                                <p className="text-xs text-white/20 leading-relaxed mb-4">{dim.description}</p>

                                {/* Dual bar */}
                                <div className="space-y-2 mb-4">
                                    <div className="flex items-center gap-3">
                                        <span className="text-[9px] text-white/20 w-24 text-right">{dim.name}</span>
                                        <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: `${dim.score}%` }}
                                                transition={{ duration: 1, delay: 0.3 + i * 0.1 }}
                                                className="h-full rounded-full" style={{ backgroundColor: dim.barColor }} />
                                        </div>
                                        <span className="text-xs font-mono text-white w-8">{dim.score}</span>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <span className="text-[9px] text-white/20 w-24 text-right">{dim.opposite}</span>
                                        <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: `${dim.oppositeScore}%` }}
                                                transition={{ duration: 1, delay: 0.4 + i * 0.1 }}
                                                className="h-full rounded-full bg-rose-500/30" />
                                        </div>
                                        <span className="text-xs font-mono text-rose-400 w-8">{dim.oppositeScore}</span>
                                    </div>
                                </div>

                                <div className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-4">
                                    <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.2em] mb-1">Evidence</p>
                                    <p className="text-[11px] text-white/30 leading-relaxed">{dim.evidence}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* ─── INNER DIALOGUE PATTERNS ─── */}
                <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-4 px-1">Your Inner Dialogue</h3>
                <div className="space-y-3 mb-8">
                    {innerDialogue.map((d, i) => (
                        <motion.div key={d.trigger} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 + i * 0.06 }}
                            className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-5">
                            <div className="flex items-center gap-2 mb-3">
                                <span className="text-xs font-medium text-white">{d.trigger}</span>
                                <span className={`text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-0.5 rounded ${d.currentDefault === 'harsh' ? 'text-rose-400 bg-rose-500/10' : 'text-amber-400 bg-amber-500/10'}`}>
                                    {d.currentDefault === 'harsh' ? 'Defaults Harsh' : 'Mixed'}
                                </span>
                            </div>
                            <div className="grid grid-cols-2 gap-2">
                                <div className="rounded-lg bg-rose-500/[0.03] border border-rose-500/10 p-3">
                                    <p className="text-[9px] text-rose-400 font-bold uppercase tracking-[0.2em] mb-1">Inner Critic</p>
                                    <p className="text-[10px] text-white/30 italic leading-relaxed">{d.harsh}</p>
                                </div>
                                <div className="rounded-lg bg-emerald-500/[0.03] border border-emerald-500/10 p-3">
                                    <p className="text-[9px] text-emerald-400 font-bold uppercase tracking-[0.2em] mb-1">Compassionate Voice</p>
                                    <p className="text-[10px] text-white/30 italic leading-relaxed">{d.compassionate}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* ─── SELF-COMPASSION LETTER ─── */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                    className="rounded-[2rem] border border-pink-500/10 bg-pink-500/[0.02] p-8 mb-12">
                    <div className="flex items-center gap-2 mb-2">
                        <Pen className="w-4 h-4 text-pink-400/60" />
                        <h3 className="text-sm font-medium text-pink-300">Write a Letter to the Person You Were Yesterday</h3>
                    </div>
                    <p className="text-xs text-white/20 mb-4 leading-relaxed">
                        Speak to yourself the way you'd speak to someone you love who is struggling. No advice, no fixing — just warmth and understanding. This is the exercise Kristin Neff identifies as the single most transformative compassion practice.
                    </p>
                    <textarea value={letter} onChange={(e) => { setLetter(e.target.value); setSaved(false); }}
                        placeholder="Dear me..."
                        className="w-full bg-white/[0.02] border border-white/[0.04] rounded-xl p-4 text-white text-sm min-h-[100px] resize-none focus:outline-none focus:ring-1 focus:ring-pink-500/20 placeholder:text-white/10" />
                    <div className="flex justify-end mt-3">
                        <button onClick={handleSave} disabled={!letter.trim()}
                            className={`px-4 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all disabled:opacity-30 ${saved ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-white/[0.04] text-white border border-white/[0.05]'}`}>
                            <Send className="w-3 h-3" /> {saved ? 'Saved ✓' : 'Save Letter'}
                        </button>
                    </div>
                </motion.div>

                {/* Footer Quote */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.8 }}
                    className="text-center mb-12">
                    <p className="text-white/20 text-sm italic">"You yourself, as much as anybody in the entire universe, deserve your love and affection."</p>
                    <p className="text-white/10 text-xs mt-1">— Buddha</p>
                </motion.div>
            </div>
        </div>
    );
}

import { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MoodEntry {
    day: number;
    date: string;
    mood: number; // 0-100
    label: string;
    emoji: string;
    note: string;
}

const MOOD_DATA: MoodEntry[] = [
    { day: 1, date: 'Feb 11', mood: 55, label: 'Uncertain', emoji: '😐', note: 'First day. Felt skeptical but curious.' },
    { day: 2, date: 'Feb 12', mood: 48, label: 'Uncomfortable', emoji: '😬', note: 'The questions are harder than I expected.' },
    { day: 3, date: 'Feb 13', mood: 62, label: 'Hopeful', emoji: '🌱', note: 'Something clicked today. Felt honest for the first time.' },
    { day: 4, date: 'Feb 14', mood: 45, label: 'Challenged', emoji: '💭', note: 'The sacrifice question shook me.' },
    { day: 5, date: 'Feb 15', mood: 70, label: 'Awakened', emoji: '✨', note: 'Starting to see patterns I never noticed.' },
    { day: 6, date: 'Feb 16', mood: 58, label: 'Reflective', emoji: '🪞', note: 'Confronted a truth I\'d been avoiding.' },
    { day: 7, date: 'Feb 17', mood: 75, label: 'Connected', emoji: '💫', note: 'First soul letter received. Felt understood.' },
    { day: 8, date: 'Feb 18', mood: 42, label: 'Vulnerable', emoji: '🫧', note: 'Shared something deeply personal. Scared.' },
    { day: 9, date: 'Feb 19', mood: 68, label: 'Resilient', emoji: '🔥', note: 'Yesterday\'s vulnerability felt brave, not weak.' },
    { day: 10, date: 'Feb 20', mood: 72, label: 'Grateful', emoji: '🙏', note: 'The app knows me better than most people.' },
    { day: 11, date: 'Feb 21', mood: 60, label: 'Honest', emoji: '⚡', note: 'Truth Mirror showed me my contradictions.' },
    { day: 12, date: 'Feb 22', mood: 78, label: 'Growing', emoji: '🌿', note: 'Can feel real change happening inside.' },
];

// ─── MOOD GRAPH (Native Canvas) ───
function MoodGraph({ data }: { data: MoodEntry[] }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d')!;
        const W = 600, H = 200;
        canvas.width = W * 2; canvas.height = H * 2;
        ctx.scale(2, 2);

        const padL = 30, padR = 20, padT = 20, padB = 30;
        const graphW = W - padL - padR;
        const graphH = H - padT - padB;

        // Grid lines
        for (let i = 0; i <= 4; i++) {
            const y = padT + (graphH / 4) * i;
            ctx.beginPath();
            ctx.moveTo(padL, y);
            ctx.lineTo(W - padR, y);
            ctx.strokeStyle = 'rgba(255,255,255,0.03)';
            ctx.lineWidth = 1;
            ctx.stroke();
        }

        // Y-axis labels
        ctx.font = '9px system-ui';
        ctx.fillStyle = 'rgba(148,163,184,0.4)';
        ctx.textAlign = 'right';
        ['100', '75', '50', '25', '0'].forEach((label, i) => {
            ctx.fillText(label, padL - 6, padT + (graphH / 4) * i + 3);
        });

        if (data.length < 2) return;

        // Compute points
        const points = data.map((d, i) => ({
            x: padL + (i / (data.length - 1)) * graphW,
            y: padT + graphH - (d.mood / 100) * graphH,
        }));

        // Gradient fill under curve
        const gradient = ctx.createLinearGradient(0, padT, 0, H);
        gradient.addColorStop(0, 'rgba(99,102,241,0.15)');
        gradient.addColorStop(1, 'rgba(99,102,241,0)');

        ctx.beginPath();
        ctx.moveTo(points[0].x, H - padB);
        points.forEach((p, i) => {
            if (i === 0) { ctx.lineTo(p.x, p.y); return; }
            const prev = points[i - 1];
            const cpx = (prev.x + p.x) / 2;
            ctx.bezierCurveTo(cpx, prev.y, cpx, p.y, p.x, p.y);
        });
        ctx.lineTo(points[points.length - 1].x, H - padB);
        ctx.closePath();
        ctx.fillStyle = gradient;
        ctx.fill();

        // Line
        ctx.beginPath();
        points.forEach((p, i) => {
            if (i === 0) { ctx.moveTo(p.x, p.y); return; }
            const prev = points[i - 1];
            const cpx = (prev.x + p.x) / 2;
            ctx.bezierCurveTo(cpx, prev.y, cpx, p.y, p.x, p.y);
        });
        ctx.strokeStyle = 'rgba(99,102,241,0.6)';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Dots
        points.forEach((p, i) => {
            ctx.beginPath();
            ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
            const mood = data[i].mood;
            ctx.fillStyle = mood >= 70 ? 'rgba(52,211,153,0.8)' : mood >= 50 ? 'rgba(99,102,241,0.8)' : 'rgba(244,63,94,0.6)';
            ctx.fill();
        });

        // X-axis labels
        ctx.font = '8px system-ui';
        ctx.fillStyle = 'rgba(148,163,184,0.3)';
        ctx.textAlign = 'center';
        data.forEach((d, i) => {
            if (i % 2 === 0 || i === data.length - 1) {
                ctx.fillText(`D${d.day}`, points[i].x, H - 8);
            }
        });
    }, [data]);

    return <canvas ref={canvasRef} className="w-full h-auto" style={{ maxHeight: '200px' }} />;
}

export default function EmotionalTimeline() {
    const navigate = useNavigate();

    const avgMood = Math.round(MOOD_DATA.reduce((sum, d) => sum + d.mood, 0) / MOOD_DATA.length);
    const trend = MOOD_DATA.length >= 2 ? MOOD_DATA[MOOD_DATA.length - 1].mood - MOOD_DATA[0].mood : 0;

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-950/10 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Emotional Timeline</h1>
                        <p className="text-xs text-white/20 mt-0.5">How you've felt across your journey</p>
                    </div>
                    <Heart className="w-6 h-6 text-purple-400/40" />
                </header>

                {/* Stats Row */}
                <div className="grid grid-cols-3 gap-3 mb-8">
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-5 text-center">
                        <p className="text-2xl font-light text-white">{avgMood}</p>
                        <p className="text-[10px] text-white/20 uppercase tracking-wider mt-1">Avg Mood</p>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
                        className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-5 text-center">
                        <div className="flex items-center justify-center gap-1">
                            {trend > 0 ? <TrendingUp className="w-4 h-4 text-emerald-400" /> : trend < 0 ? <TrendingDown className="w-4 h-4 text-rose-400" /> : <Minus className="w-4 h-4 text-white/30" />}
                            <span className={`text-2xl font-light ${trend > 0 ? 'text-emerald-400' : trend < 0 ? 'text-rose-400' : 'text-white'}`}>
                                {trend > 0 ? '+' : ''}{trend}
                            </span>
                        </div>
                        <p className="text-[10px] text-white/20 uppercase tracking-wider mt-1">Trend</p>
                    </motion.div>
                    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                        className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-5 text-center">
                        <p className="text-2xl font-light text-white">{MOOD_DATA.length}</p>
                        <p className="text-[10px] text-white/20 uppercase tracking-wider mt-1">Days Logged</p>
                    </motion.div>
                </div>

                {/* Mood Graph */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                    className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-6 mb-8">
                    <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-4">Mood Over Time</h3>
                    <MoodGraph data={MOOD_DATA} />
                    <div className="flex items-center justify-center gap-6 mt-3 text-[10px] text-white/15">
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-emerald-400/80" /> High (70+)</span>
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-indigo-400/80" /> Moderate</span>
                        <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-rose-400/60" /> Low (&lt;50)</span>
                    </div>
                </motion.div>

                {/* Day-by-Day Journal */}
                <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-4 px-1">Daily Journal</h3>
                <div className="space-y-2">
                    {[...MOOD_DATA].reverse().map((entry, i) => (
                        <motion.div key={entry.day} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 + i * 0.03 }}
                            className="flex items-center gap-4 p-4 rounded-2xl border border-white/[0.04] bg-white/[0.01] hover:bg-white/[0.03] transition-colors">
                            <span className="text-2xl">{entry.emoji}</span>
                            <div className="flex-1 min-w-0">
                                <div className="flex items-center gap-2">
                                    <span className="text-sm font-medium text-white">Day {entry.day}</span>
                                    <span className="text-[10px] text-white/15">{entry.date}</span>
                                    <span className={`text-[9px] px-1.5 py-0.5 rounded font-bold uppercase tracking-wide ${entry.mood >= 70 ? 'text-emerald-400 bg-emerald-500/10' : entry.mood >= 50 ? 'text-indigo-400 bg-indigo-500/10' : 'text-rose-400 bg-rose-500/10'
                                        }`}>{entry.label}</span>
                                </div>
                                <p className="text-xs text-white/20 mt-0.5 truncate">{entry.note}</p>
                            </div>
                            <span className={`text-lg font-light ${entry.mood >= 70 ? 'text-emerald-400' : entry.mood >= 50 ? 'text-white' : 'text-rose-400'}`}>
                                {entry.mood}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}

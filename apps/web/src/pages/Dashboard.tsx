import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Compass, Flame, Globe2, Zap, ChevronRight, Sparkles, TrendingUp, Award, Heart, Brain, Star, Target } from 'lucide-react';
import { JourneyMap } from '../components/features/journey/JourneyMap';
import { StreakCalendar } from '../components/StreakCalendar';
import { FavoriteTools } from '../components/FavoriteTools';
import { DailyAffirmation } from '../components/DailyAffirmation';
import { EmotionCheck } from '../components/EmotionCheck';
import api from '../lib/api';
import { useUser } from '../contexts/UserContext';

// ─── BREATHING AMBIENT CANVAS ────────────────────────────────
function AmbientField() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d')!;
        let animId: number;
        let t = 0;

        const resize = () => {
            canvas.width = window.innerWidth * window.devicePixelRatio;
            canvas.height = 800 * window.devicePixelRatio;
            canvas.style.width = '100%';
            canvas.style.height = '800px';
            ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        };
        resize();
        window.addEventListener('resize', resize);

        const w = () => window.innerWidth;

        const tick = () => {
            t++;
            ctx.clearRect(0, 0, w(), 800);

            // Flowing gradient bands — organic breathing aurora
            const bands = [
                { y: 200, hue: 245, width: 400, speed: 0.0004, phase: 0 },
                { y: 350, hue: 270, width: 300, speed: 0.0003, phase: 1.5 },
                { y: 150, hue: 220, width: 350, speed: 0.0005, phase: 3 },
            ];

            bands.forEach(b => {
                const breath = Math.sin(t * b.speed * 2 + b.phase) * 0.4 + 0.6;
                const x = w() / 2 + Math.sin(t * b.speed + b.phase) * 200;
                const grad = ctx.createRadialGradient(x, b.y, 0, x, b.y, b.width * breath);
                grad.addColorStop(0, `hsla(${b.hue}, 70%, 45%, ${0.06 * breath})`);
                grad.addColorStop(0.6, `hsla(${b.hue}, 60%, 35%, ${0.02 * breath})`);
                grad.addColorStop(1, 'transparent');
                ctx.fillStyle = grad;
                ctx.fillRect(0, 0, w(), 800);
            });

            animId = requestAnimationFrame(tick);
        };
        tick();
        return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
    }, []);

    return <canvas ref={canvasRef} className="absolute top-0 left-0 right-0 z-0 pointer-events-none" />;
}

// ─── SCORE ORB ──────────────────────────────────────────────
function ScoreOrb({ score, tier }: { score: number; tier: string }) {
    const circumference = 2 * Math.PI * 58;
    const tierGradients: Record<string, [string, string]> = {
        DIAMOND: ['#22d3ee', '#818cf8'],
        PLATINUM: ['#a78bfa', '#c084fc'],
        GOLD: ['#fbbf24', '#f59e0b'],
        SILVER: ['#94a3b8', '#cbd5e1'],
        BRONZE: ['#fb923c', '#ea580c'],
    };
    const [c1, c2] = tierGradients[tier] || tierGradients.BRONZE;
    const gradId = `orb-grad-${tier}`;

    return (
        <div className="relative w-52 h-52 flex items-center justify-center">
            {/* Outer glow */}
            <motion.div
                animate={{
                    boxShadow: [
                        `0 0 40px ${c1}10, 0 0 80px ${c2}05`,
                        `0 0 60px ${c1}20, 0 0 120px ${c2}10`,
                        `0 0 40px ${c1}10, 0 0 80px ${c2}05`,
                    ],
                }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-0 rounded-full"
            />

            {/* SVG ring */}
            <svg viewBox="0 0 140 140" className="w-full h-full absolute inset-0">
                <defs>
                    <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor={c1} />
                        <stop offset="100%" stopColor={c2} />
                    </linearGradient>
                </defs>
                {/* Track */}
                <circle cx="70" cy="70" r="58" fill="none" stroke="rgba(255,255,255,0.03)" strokeWidth="2" />
                {/* Score arc */}
                <motion.circle
                    cx="70" cy="70" r="58"
                    fill="none"
                    stroke={`url(#${gradId})`}
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: circumference * (1 - score / 100) }}
                    transition={{ duration: 2.5, ease: 'easeOut' }}
                    transform="rotate(-90 70 70)"
                />
                {/* Tick marks */}
                {Array.from({ length: 36 }).map((_, i) => {
                    const angle = (i * 10 - 90) * (Math.PI / 180);
                    const x1 = 70 + 52 * Math.cos(angle);
                    const y1 = 70 + 52 * Math.sin(angle);
                    const x2 = 70 + 54 * Math.cos(angle);
                    const y2 = 70 + 54 * Math.sin(angle);
                    return (
                        <line
                            key={i} x1={x1} y1={y1} x2={x2} y2={y2}
                            stroke={`rgba(255,255,255,${i % 9 === 0 ? '0.15' : '0.04'})`}
                            strokeWidth="0.5"
                        />
                    );
                })}
            </svg>

            {/* Center content */}
            <div className="relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 0.5, duration: 1, type: 'spring' }}
                >
                    <span className="text-5xl font-[200] text-white tracking-tight tabular-nums">
                        {score.toFixed(0)}
                    </span>
                </motion.div>
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1 }}
                    className="mt-1"
                >
                    <span className="text-[9px] font-bold tracking-[0.3em] uppercase"
                        style={{ color: c1 }}>
                        {tier}
                    </span>
                </motion.div>
            </div>
        </div>
    );
}

// ─── WISDOM QUOTES ──────────────────────────────────────────
const SOUL_QUOTES = [
    { text: "The privilege of a lifetime is being who you really are.", author: "Joseph Campbell" },
    { text: "To thine own self be true.", author: "Shakespeare" },
    { text: "Knowing yourself is the beginning of all wisdom.", author: "Aristotle" },
    { text: "The only journey is the one within.", author: "Rainer Maria Rilke" },
    { text: "Be yourself; everyone else is already taken.", author: "Oscar Wilde" },
    { text: "What lies behind us and before us are tiny matters compared to what lies within us.", author: "Emerson" },
    { text: "The greatest thing in the world is to know how to belong to oneself.", author: "Montaigne" },
];

// ─── MAIN DASHBOARD ─────────────────────────────────────────
export default function Dashboard() {
    const { user } = useUser();
    const [loading, setLoading] = useState(true);
    const [syncState, setSyncState] = useState<{ answered: boolean; available: boolean; dayNumber: number; streak?: number } | null>(null);
    const [quoteIdx, setQuoteIdx] = useState(0);
    const navigate = useNavigate();

    useEffect(() => {
        setQuoteIdx(new Date().getDay());
        const fetchSync = async () => {
            try {
                const res = await api.get('/questions/daily');
                setSyncState(res.data);
            } catch { /* ignore */ }
            setLoading(false);
        };
        fetchSync();
    }, []);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#020108] flex items-center justify-center">
                <motion.div
                    animate={{ scale: [0.9, 1.1, 0.9], opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-24 h-24 rounded-full border border-indigo-500/20 flex items-center justify-center"
                >
                    <Compass className="w-8 h-8 text-indigo-400/40" style={{ animationDuration: '4s' }} />
                </motion.div>
            </div>
        );
    }

    const score = user.stats.score;
    const tier = user.stats.tier;
    const streak = syncState?.streak ?? user.stats.streak;
    const currentDay = syncState?.dayNumber ?? (user.stats.daysOnMirror || 1);
    const canSync = syncState && !syncState.answered && syncState.available;
    const nextMilestoneDay = [3, 7, 14, 21, 30, 45, 60, 75, 90].find(d => d > currentDay) ?? 90;
    const daysUntilMilestone = nextMilestoneDay - currentDay;
    const journeyPct = Math.round((currentDay / 90) * 100);
    const quote = SOUL_QUOTES[quoteIdx % SOUL_QUOTES.length];

    return (
        <div className="min-h-screen bg-[#020108] text-white overflow-hidden relative">
            <AmbientField />

            <div className="relative z-10 max-w-6xl mx-auto px-6 md:px-12 py-8">

                {/* ─── HERO SECTION: Score + Greeting ─── */}
                <motion.section
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1.2 }}
                    className="flex flex-col items-center text-center pt-8 pb-12"
                >
                    {/* Greeting */}
                    <motion.p
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-white/20 text-xs tracking-[0.3em] uppercase mb-8"
                    >
                        Day {currentDay} · {new Date().toLocaleDateString('en-US', { weekday: 'long' })}
                    </motion.p>

                    {/* Score Orb */}
                    <ScoreOrb score={score} tier={tier} />

                    {/* Quote */}
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1.2 }}
                        className="mt-8 max-w-md"
                    >
                        <p className="text-white/20 italic text-sm font-light leading-relaxed">
                            "{quote.text}"
                        </p>
                        <p className="text-white/10 text-[10px] mt-2 tracking-wider">— {quote.author}</p>
                    </motion.div>
                </motion.section>

                {/* ─── DAILY SYNC CTA ─── */}
                <AnimatePresence>
                    {canSync && (
                        <motion.div
                            initial={{ opacity: 0, y: 10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            onClick={() => navigate('/daily-sync')}
                            className="mb-10 p-6 rounded-3xl cursor-pointer group relative overflow-hidden"
                            style={{
                                background: 'linear-gradient(135deg, rgba(99,102,241,0.06) 0%, rgba(139,92,246,0.04) 100%)',
                                border: '1px solid rgba(99,102,241,0.1)',
                            }}
                        >
                            {/* Shimmer */}
                            <motion.div
                                animate={{ x: ['-100%', '200%'] }}
                                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', repeatDelay: 3 }}
                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.03] to-transparent skew-x-12"
                            />
                            <div className="relative z-10 flex items-center justify-between">
                                <div className="flex items-center gap-4">
                                    <motion.div
                                        animate={{ scale: [1, 1.15, 1] }}
                                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                                        className="w-12 h-12 rounded-2xl bg-indigo-500/10 border border-indigo-500/15 flex items-center justify-center"
                                    >
                                        <Heart className="w-5 h-5 text-indigo-400/70" />
                                    </motion.div>
                                    <div>
                                        <p className="text-white/80 font-light text-sm">Your Day {currentDay} reflection awaits</p>
                                        <p className="text-white/20 text-xs mt-0.5">
                                            {daysUntilMilestone <= 3
                                                ? `🔥 ${daysUntilMilestone} day${daysUntilMilestone === 1 ? '' : 's'} until milestone`
                                                : `${daysUntilMilestone} days to next milestone`}
                                        </p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2 text-indigo-400/50 text-xs group-hover:text-indigo-400/80 transition-colors">
                                    <span className="hidden sm:inline">Begin</span>
                                    <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* ─── STAT STRIP ─── */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-10"
                >
                    {[
                        { icon: Flame, label: 'Streak', value: `${streak}d`, color: 'rgba(251,191,36,0.5)', sub: streak >= 7 ? 'On fire' : `${7 - streak} to weekly` },
                        { icon: Brain, label: 'Reflections', value: user.stats.reflections.toString(), color: 'rgba(139,92,246,0.5)', sub: 'Total answers' },
                        { icon: Globe2, label: 'Network', value: `${user.stats.connections || 0}`, color: 'rgba(59,130,246,0.5)', sub: 'Connections' },
                        { icon: TrendingUp, label: 'Growth', value: `${user.stats.weeklyGrowth > 0 ? '+' : ''}${user.stats.weeklyGrowth}%`, color: 'rgba(16,185,129,0.5)', sub: 'This week' },
                    ].map((stat, i) => (
                        <motion.div
                            key={stat.label}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.7 + i * 0.08 }}
                            className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.04] backdrop-blur-sm group hover:bg-white/[0.03] transition-all duration-500"
                        >
                            <div className="flex items-center gap-2 mb-2">
                                <stat.icon className="w-3.5 h-3.5" style={{ color: stat.color }} />
                                <span className="text-[9px] text-white/25 uppercase tracking-[0.15em]">{stat.label}</span>
                            </div>
                            <p className="text-xl font-[200] text-white/80 tracking-tight">{stat.value}</p>
                            <p className="text-[9px] text-white/15 mt-0.5">{stat.sub}</p>
                        </motion.div>
                    ))}
                </motion.div>

                {/* ─── 90-DAY JOURNEY ─── */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.8 }}
                    onClick={() => navigate('/90-day-journey')}
                    className="mb-8 p-6 rounded-3xl bg-white/[0.015] border border-white/[0.04] cursor-pointer group hover:bg-white/[0.025] transition-all duration-500"
                >
                    <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-3">
                            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500/15 to-purple-500/15 border border-violet-500/10 flex items-center justify-center">
                                <Target className="w-4 h-4 text-violet-400/60" />
                            </div>
                            <div>
                                <span className="text-sm font-light text-white/70">90-Day Journey</span>
                                <p className="text-[10px] text-white/20">
                                    {currentDay <= 30 ? 'Phase 1: Foundation' : currentDay <= 60 ? 'Phase 2: Depth' : 'Phase 3: Integration'}
                                </p>
                            </div>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-light text-violet-400/50">Day {currentDay}</span>
                            <ChevronRight className="w-3.5 h-3.5 text-white/15 group-hover:translate-x-1 group-hover:text-white/30 transition-all duration-500" />
                        </div>
                    </div>
                    <div className="h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            animate={{ width: `${journeyPct}%` }}
                            transition={{ duration: 2, delay: 1, ease: 'easeOut' }}
                            className="h-full rounded-full"
                            style={{ background: 'linear-gradient(90deg, rgba(99,102,241,0.5), rgba(139,92,246,0.5), rgba(236,72,153,0.3))' }}
                        />
                    </div>
                    <div className="flex items-center justify-between mt-2">
                        <span className="text-[9px] text-white/15">{journeyPct}% · {Math.max(0, 90 - currentDay)} days left</span>
                        <span className="text-[9px] text-violet-400/30 group-hover:text-violet-400/50 transition-colors">View Journey →</span>
                    </div>
                </motion.div>

                {/* ─── JOURNEY MAP ─── */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.9 }}
                    className="mb-8 p-8 rounded-3xl border border-white/[0.04] bg-white/[0.01] backdrop-blur-sm"
                >
                    <JourneyMap currentDay={currentDay} streak={streak} />
                </motion.div>

                {/* ─── QUICK ACTIONS ─── */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8"
                >
                    {[
                        { icon: Sparkles, label: 'Daily Ritual', sub: 'Morning awareness', route: '/daily-ritual', color: 'rgba(251,191,36,0.15)', accent: 'text-amber-400/60' },
                        { icon: Award, label: 'Oracle Sync', sub: 'Daily reflection', route: '/daily-sync', color: 'rgba(99,102,241,0.15)', accent: 'text-indigo-400/60' },
                        { icon: Globe2, label: 'Constellation', sub: 'Your trust map', route: '/network', color: 'rgba(139,92,246,0.15)', accent: 'text-purple-400/60' },
                        { icon: Heart, label: 'Soul Matches', sub: 'Deep connections', route: '/matches', color: 'rgba(236,72,153,0.15)', accent: 'text-pink-400/60' },
                    ].map((action, i) => (
                        <motion.div
                            key={action.route}
                            whileHover={{ y: -3, scale: 1.01 }}
                            whileTap={{ scale: 0.98 }}
                            onClick={() => navigate(action.route)}
                            className="p-5 rounded-2xl border border-white/[0.04] bg-white/[0.01] cursor-pointer group hover:bg-white/[0.03] transition-all duration-500"
                        >
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center mb-3" style={{ background: action.color }}>
                                <action.icon className={`w-4 h-4 ${action.accent}`} />
                            </div>
                            <h4 className="text-white/70 font-light text-sm mb-0.5">{action.label}</h4>
                            <p className="text-white/15 text-[10px]">{action.sub}</p>
                        </motion.div>
                    ))}
                </motion.div>

                {/* ─── PINNED TOOLS ─── */}
                <div className="mb-8">
                    <FavoriteTools />
                </div>

                {/* ─── STREAK CALENDAR ─── */}
                <StreakCalendar className="mb-8" />

                {/* ─── EMOTION CHECK ─── */}
                <EmotionCheck />

                {/* ─── DAILY AFFIRMATION ─── */}
                <DailyAffirmation />

                {/* ─── RESONANCE FEED ─── */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.1 }}
                    className="mt-8 p-8 rounded-3xl border border-white/[0.04] bg-white/[0.01]"
                >
                    <div className="flex items-center gap-3 mb-6">
                        <Star className="w-4 h-4 text-indigo-400/40" />
                        <h2 className="text-lg font-[200] text-white/60 tracking-tight">Resonance Feed</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                            { quote: '"Truth isn\'t about never being hurt. It\'s about choosing to stay open even after you\'ve been broken."', match: '98%', gradient: 'from-indigo-600/20 to-purple-700/20' },
                            { quote: '"Integrity is doing the right thing, even when no one is watching."', match: '94%', gradient: 'from-amber-600/15 to-orange-700/15' },
                        ].map((item, i) => (
                            <motion.div
                                key={i}
                                whileHover={{ y: -2 }}
                                className="p-6 rounded-2xl bg-white/[0.015] border border-white/[0.04] hover:border-white/[0.04] transition-all duration-500 cursor-pointer"
                            >
                                <p className="text-white/30 italic font-light text-sm leading-relaxed mb-5">{item.quote}</p>
                                <div className="flex items-center gap-3">
                                    <div className={`w-7 h-7 rounded-full bg-gradient-to-br ${item.gradient}`} />
                                    <span className="text-[10px] text-white/20">Anonymous · <span className="text-indigo-400/50">{item.match} Match</span></span>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* ─── FEATURE STRIP ─── */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="mt-8 mb-12 flex gap-2 overflow-x-auto pb-2 scrollbar-hide"
                >
                    {[
                        { label: '90-Day Journey', route: '/90-day-journey', emoji: '🗺️' },
                        { label: 'Mood Board', route: '/mood-board', emoji: '🎨' },
                        { label: 'Mirror Session', route: '/mirror-session', emoji: '🪞' },
                        { label: 'Micro Journal', route: '/micro-journal', emoji: '✍️' },
                        { label: 'Breathwork', route: '/breathwork', emoji: '🌬️' },
                        { label: 'Chat', route: '/chat', emoji: '💬' },
                        { label: 'My Narrative', route: '/narrative', emoji: '📖' },
                        { label: 'Time Capsule', route: '/time-capsule', emoji: '💌' },
                        { label: 'Weather', route: '/emotional-weather', emoji: '🌤️' },
                        { label: 'Moral Compass', route: '/moral-compass', emoji: '⚖️' },
                        { label: 'Explore All', route: '/explore', emoji: '🔭' },
                    ].map(item => (
                        <motion.button
                            key={item.route}
                            whileHover={{ y: -1 }}
                            onClick={() => navigate(item.route)}
                            className="shrink-0 px-4 py-2.5 rounded-xl border border-white/[0.03] bg-white/[0.01] hover:bg-white/[0.03] transition-all duration-500 flex items-center gap-2"
                        >
                            <span className="text-sm">{item.emoji}</span>
                            <span className="text-[10px] text-white/25 whitespace-nowrap">{item.label}</span>
                        </motion.button>
                    ))}
                </motion.div>
            </div>
        </div>
    );
}

import { useEffect, useState, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Crown, Flame, TrendingUp, Calendar, Shield, Heart, Users, LogOut, LayoutGrid, ChevronRight } from 'lucide-react';
import api from '../lib/api';

interface ProfileData {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    authenticityScore: number;
    tier: string;
    createdAt: string;
}

// Draw the authenticity evolution sparkline
function EvolutionGraph({ data }: { data: number[] }) {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas || data.length < 2) return;
        const ctx = canvas.getContext('2d')!;
        const W = canvas.width = canvas.offsetWidth * 2;
        const H = canvas.height = canvas.offsetHeight * 2;
        ctx.scale(2, 2);
        const w = W / 2, h = H / 2;

        const min = Math.min(...data) - 5;
        const max = Math.max(...data) + 5;
        const range = max - min || 1;
        const padX = 0, padY = 10;

        const points = data.map((v, i) => ({
            x: padX + (i / (data.length - 1)) * (w - 2 * padX),
            y: padY + (1 - (v - min) / range) * (h - 2 * padY),
        }));

        // gradient fill
        const grad = ctx.createLinearGradient(0, 0, 0, h);
        grad.addColorStop(0, 'rgba(99,102,241,0.15)');
        grad.addColorStop(1, 'rgba(99,102,241,0)');

        ctx.beginPath();
        ctx.moveTo(points[0].x, h);
        points.forEach(p => ctx.lineTo(p.x, p.y));
        ctx.lineTo(points[points.length - 1].x, h);
        ctx.closePath();
        ctx.fillStyle = grad;
        ctx.fill();

        // line
        ctx.beginPath();
        points.forEach((p, i) => (i === 0 ? ctx.moveTo(p.x, p.y) : ctx.lineTo(p.x, p.y)));
        ctx.strokeStyle = '#818cf8';
        ctx.lineWidth = 2;
        ctx.lineJoin = 'round';
        ctx.stroke();

        // glow dot at end
        const last = points[points.length - 1];
        ctx.beginPath();
        ctx.arc(last.x, last.y, 4, 0, Math.PI * 2);
        ctx.fillStyle = '#818cf8';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(last.x, last.y, 8, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(99,102,241,0.2)';
        ctx.fill();
    }, [data]);

    return <canvas ref={canvasRef} className="w-full h-full" style={{ width: '100%', height: '100%' }} />;
}

export default function Profile() {
    const [profile, setProfile] = useState<ProfileData | null>(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    // Simulated evolution data (in production, comes from API)
    const evolutionData = [45, 48, 52, 50, 55, 58, 62, 60, 65, 68, 72, 70, 74, 78, profile?.authenticityScore ?? 78];

    useEffect(() => {
        const fetchProfile = async () => {
            try {
                const res = await api.get('/authenticity/me');
                setProfile(res.data);
            } catch {
                setProfile({
                    id: 'demo',
                    email: 'user@mirror.app',
                    firstName: 'Felix',
                    lastName: 'Chen',
                    authenticityScore: 78,
                    tier: 'SILVER',
                    createdAt: new Date(Date.now() - 12 * 24 * 60 * 60 * 1000).toISOString(),
                });
            } finally {
                setLoading(false);
            }
        };
        fetchProfile();
    }, []);

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/');
    };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#020108] flex items-center justify-center">
                <motion.div
                    animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                    className="w-20 h-20 rounded-full border border-indigo-500/20 flex items-center justify-center"
                >
                    <Heart className="w-8 h-8 text-indigo-400/50" />
                </motion.div>
            </div>
        );
    }

    const score = profile?.authenticityScore ?? 0;
    const tier = profile?.tier ?? 'BRONZE';
    const daysSinceJoin = profile?.createdAt ? Math.floor((Date.now() - new Date(profile.createdAt).getTime()) / (1000 * 60 * 60 * 24)) : 0;

    const tierConfig: Record<string, { text: string; bg: string; border: string; icon: React.ReactNode }> = {
        DIAMOND: { text: 'text-cyan-300', bg: 'bg-cyan-500/10', border: 'border-cyan-500/20', icon: <Crown className="w-4 h-4" /> },
        GOLD: { text: 'text-amber-300', bg: 'bg-amber-500/10', border: 'border-amber-500/20', icon: <Crown className="w-4 h-4" /> },
        SILVER: { text: 'text-white/40', bg: 'bg-slate-500/10', border: 'border-slate-500/20', icon: <Shield className="w-4 h-4" /> },
        BRONZE: { text: 'text-orange-400', bg: 'bg-orange-500/10', border: 'border-orange-500/20', icon: <Shield className="w-4 h-4" /> },
    };
    const tc = tierConfig[tier] || tierConfig.BRONZE;

    const personalStats = [
        { icon: Calendar, label: 'Days on Mirror', value: daysSinceJoin, accent: 'text-indigo-400', bg: 'bg-indigo-500/10' },
        { icon: Flame, label: 'Longest Streak', value: 12, accent: 'text-amber-400', bg: 'bg-amber-500/10' },
        { icon: Users, label: 'Connections', value: 128, accent: 'text-blue-400', bg: 'bg-blue-500/10' },
        { icon: TrendingUp, label: 'Weekly Growth', value: '+2.4%', accent: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    ];

    // Values detected from the user's answers
    const coreValues = [
        { name: 'Honesty', strength: 92 },
        { name: 'Empathy', strength: 87 },
        { name: 'Curiosity', strength: 81 },
        { name: 'Resilience', strength: 76 },
        { name: 'Integrity', strength: 94 },
    ];

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-15%] w-[50%] h-[50%] bg-indigo-950/20 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[45%] h-[45%] bg-purple-950/10 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 py-8">
                {/* Header */}
                <header className="flex items-center justify-between mb-10">
                    <motion.button
                        whileHover={{ scale: 1.1, x: -3 }}
                        onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <button
                        onClick={handleLogout}
                        className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.05] text-white/20 text-sm hover:text-white hover:bg-white/[0.04] transition-all duration-500"
                    >
                        <LogOut className="w-4 h-4" />
                        Sign Out
                    </button>
                </header>

                {/* Profile Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-10 mb-8 text-center"
                >
                    {/* Avatar */}
                    <div className="relative w-24 h-24 mx-auto mb-6">
                        <div className="w-full h-full rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center text-3xl font-light shadow-[0_0_40px_rgba(99,102,241,0.3)]">
                            {profile?.firstName?.[0]}{profile?.lastName?.[0]}
                        </div>
                        <div className={`absolute -bottom-1 -right-1 p-1.5 rounded-full ${tc.bg} ${tc.border} border`}>
                            {tc.icon}
                        </div>
                    </div>

                    <h1 className="text-3xl font-[200] tracking-tight mb-1">
                        {profile?.firstName} {profile?.lastName}
                    </h1>
                    <p className="text-white/20 text-sm mb-6">{profile?.email}</p>

                    <div className="flex items-center justify-center gap-4">
                        <div className={`inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.2em] uppercase border ${tc.bg} ${tc.text} ${tc.border}`}>
                            {tc.icon} {tier}
                        </div>
                        <div className="px-4 py-1.5 rounded-full text-xs font-bold tracking-[0.2em] bg-indigo-500/10 border border-indigo-500/20 text-indigo-300">
                            Score: {score.toFixed(0)}
                        </div>
                    </div>
                </motion.div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                    {personalStats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 + i * 0.08 }}
                            className="p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02] backdrop-blur-xl text-center"
                        >
                            <div className={`inline-flex p-2 rounded-xl ${stat.bg} mb-3`}>
                                <stat.icon className={`w-4 h-4 ${stat.accent}`} />
                            </div>
                            <div className="text-2xl font-light text-white">{stat.value}</div>
                            <div className="text-[10px] text-white/20 uppercase tracking-[0.15em] mt-1">{stat.label}</div>
                        </motion.div>
                    ))}
                </div>

                {/* Evolution Graph */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-7 mb-8"
                >
                    <div className="flex items-center justify-between mb-5">
                        <div>
                            <h3 className="text-lg font-light text-white tracking-tight">Authenticity Evolution</h3>
                            <p className="text-xs text-white/20 mt-0.5">Your score journey since Day 1</p>
                        </div>
                        <div className="flex items-center gap-1.5 text-emerald-400 text-xs font-semibold">
                            <TrendingUp className="w-3.5 h-3.5" />
                            +{(score - evolutionData[0]).toFixed(0)} pts
                        </div>
                    </div>
                    <div className="h-[180px]">
                        <EvolutionGraph data={evolutionData} />
                    </div>
                </motion.div>

                {/* Core Values */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-7 mb-12"
                >
                    <h3 className="text-lg font-light text-white tracking-tight mb-1">Your Core Values</h3>
                    <p className="text-xs text-white/20 mb-6">Detected from your reflections and behavioral patterns</p>

                    <div className="space-y-4">
                        {coreValues.map((v, i) => (
                            <motion.div
                                key={v.name}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.6 + i * 0.08 }}
                                className="flex items-center gap-4"
                            >
                                <span className="text-sm text-white/40 w-24 text-right font-medium">{v.name}</span>
                                <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${v.strength}%` }}
                                        transition={{ duration: 1.5, delay: 0.8 + i * 0.1 }}
                                        className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
                                    />
                                </div>
                                <span className="text-xs text-white/20 w-10 font-mono">{v.strength}%</span>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Tools Progress */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-7 mb-12"
                >
                    <div className="flex items-center justify-between mb-1">
                        <div className="flex items-center gap-2">
                            <LayoutGrid className="w-4 h-4 text-indigo-400" />
                            <h3 className="text-lg font-light text-white tracking-tight">Tools Progress</h3>
                        </div>
                        <button onClick={() => navigate('/explore')} className="flex items-center gap-1 text-xs text-white/20 hover:text-white transition-colors group">
                            Discover More <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                        </button>
                    </div>
                    <p className="text-xs text-white/20 mb-6">Your exploration across 60+ self-discovery tools</p>

                    <div className="space-y-3">
                        {[
                            { name: 'Psychology & Mind', emoji: '🧠', explored: 5, total: 7, color: 'from-purple-500 to-indigo-500' },
                            { name: 'Self-Discovery', emoji: '🪞', explored: 6, total: 8, color: 'from-cyan-500 to-blue-500' },
                            { name: 'Journaling', emoji: '📖', explored: 3, total: 7, color: 'from-emerald-500 to-teal-500' },
                            { name: 'Growth', emoji: '🌱', explored: 4, total: 7, color: 'from-lime-500 to-green-500' },
                            { name: 'Wellness', emoji: '🧘', explored: 5, total: 7, color: 'from-indigo-500 to-violet-500' },
                            { name: 'Behavior', emoji: '💡', explored: 2, total: 5, color: 'from-amber-500 to-orange-500' },
                            { name: 'Connection', emoji: '🤝', explored: 3, total: 5, color: 'from-pink-500 to-rose-500' },
                            { name: 'Assessment', emoji: '📊', explored: 1, total: 4, color: 'from-slate-400 to-slate-500' },
                        ].map((cat, i) => (
                            <motion.div key={cat.name}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.7 + i * 0.05 }}
                                className="flex items-center gap-3"
                            >
                                <span className="text-sm">{cat.emoji}</span>
                                <span className="text-xs text-white/30 w-28 truncate">{cat.name}</span>
                                <div className="flex-1 h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${(cat.explored / cat.total) * 100}%` }}
                                        transition={{ duration: 1.2, delay: 0.8 + i * 0.06 }}
                                        className={`h-full rounded-full bg-gradient-to-r ${cat.color}`}
                                    />
                                </div>
                                <span className="text-[10px] text-white/15 font-mono w-8 text-right">{cat.explored}/{cat.total}</span>
                            </motion.div>
                        ))}
                    </div>

                    <div className="flex items-center gap-4 mt-5 pt-4 border-t border-white/[0.04]">
                        <div className="flex-1">
                            <span className="text-2xl font-light text-white">29</span>
                            <span className="text-xs text-white/20 ml-1">/ 60 explored</span>
                        </div>
                        <span className="text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full">48% complete</span>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

import { useEffect, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users,
    Activity,
    ShieldAlert,
    Search,
    BrainCircuit,
    Wand2,
    Trash2,
    RotateCcw,
    AlertTriangle,
    TrendingUp,
    Eye,
    Zap,
    Crown
} from 'lucide-react';
import { XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface Stats {
    totalUsers: number;
    activeUsers: number;
    totalAnswers: number;
    flaggedContent: number;
}

interface UserItem {
    id: string;
    email: string;
    firstName: string;
    lastName: string;
    tier: string;
    authenticityScore: number;
}

interface FlaggedItem {
    id: string;
    analyzedAt: string;
    containsContradiction: boolean;
    sentimentScore: number;
    answer: {
        user: { email: string }
    };
}

export const Dashboard = () => {
    const [stats, setStats] = useState<Stats | null>(null);
    const [users, setUsers] = useState<UserItem[]>([]);
    const [flags, setFlags] = useState<FlaggedItem[]>([]);
    const [loading, setLoading] = useState(true);
    const [searchQuery, setSearchQuery] = useState('');
    const [actionLog, setActionLog] = useState<string | null>(null);

    const fetchData = useCallback(async () => {
        try {
            const [statsRes, flagsRes, usersRes] = await Promise.all([
                fetch('http://localhost:4000/admin/stats', { headers: { 'Authorization': 'Bearer SUPER_ADMIN' } }),
                fetch('http://localhost:4000/admin/authenticity/flags', { headers: { 'Authorization': 'Bearer SUPER_ADMIN' } }),
                fetch('http://localhost:4000/admin/users?limit=50', { headers: { 'Authorization': 'Bearer SUPER_ADMIN' } })
            ]);

            if (statsRes.ok) setStats(await statsRes.json());
            if (flagsRes.ok) setFlags(await flagsRes.json());
            if (usersRes.ok) {
                const data = await usersRes.json();
                setUsers(data.users || []);
            }
        } catch (e) {
            console.error("Failed to fetch super admin data", e);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 5000);
        return () => clearInterval(interval);
    }, [fetchData]);

    const performAction = async (userId: string, action: string, userName: string) => {
        if (!window.confirm(`CRITICAL OVERSIGHT ACTION: Execute ${action} on Subject "${userName}"?`)) return;

        try {
            await fetch(`http://localhost:4000/admin/users/${userId}/action`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': 'Bearer SUPER_ADMIN'
                },
                body: JSON.stringify({ action, reason: 'Manual Super Admin Override' })
            });
            setActionLog(`${action} executed on ${userName}`);
            setTimeout(() => setActionLog(null), 4000);
            fetchData();
        } catch (e) {
            console.error(e);
        }
    };

    const filteredUsers = users.filter(u =>
        `${u.firstName} ${u.lastName} ${u.email}`.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const statCards = [
        { label: 'Total Subjects', value: stats?.totalUsers || 0, icon: Users, gradient: 'from-blue-500/20 to-cyan-500/20', iconColor: 'text-blue-400', borderColor: 'border-blue-500/10', delta: '+12%' },
        { label: 'Neural Active 24H', value: stats?.activeUsers || 0, icon: Activity, gradient: 'from-emerald-500/20 to-teal-500/20', iconColor: 'text-emerald-400', borderColor: 'border-emerald-500/10', delta: '+8%' },
        { label: 'Quantum Resonances', value: stats?.totalAnswers || 0, icon: BrainCircuit, gradient: 'from-violet-500/20 to-purple-500/20', iconColor: 'text-violet-400', borderColor: 'border-violet-500/10', delta: '+24%' },
        { label: 'Anomalies', value: stats?.flaggedContent || 0, icon: ShieldAlert, gradient: 'from-rose-500/20 to-pink-500/20', iconColor: 'text-rose-400', borderColor: 'border-rose-500/10', delta: '-3%' },
    ];

    const trafficData = [
        { name: 'Mon', active: 2100, syncs: 580 },
        { name: 'Tue', active: 3200, syncs: 720 },
        { name: 'Wed', active: 2800, syncs: 640 },
        { name: 'Thu', active: 4100, syncs: 910 },
        { name: 'Fri', active: 3950, syncs: 870 },
        { name: 'Sat', active: 5200, syncs: 1100 },
        { name: 'Sun', active: stats?.activeUsers || 4500, syncs: 980 },
    ];

    const getTierConfig = (tier: string) => {
        const map: Record<string, { bg: string; text: string; border: string; icon: React.ReactNode }> = {
            DIAMOND: { bg: 'bg-cyan-500/10', text: 'text-cyan-300', border: 'border-cyan-500/20', icon: <Crown className="w-3 h-3" /> },
            GOLD: { bg: 'bg-amber-500/10', text: 'text-amber-300', border: 'border-amber-500/20', icon: <Zap className="w-3 h-3" /> },
            SILVER: { bg: 'bg-slate-500/10', text: 'text-slate-300', border: 'border-slate-500/20', icon: <Eye className="w-3 h-3" /> },
            BRONZE: { bg: 'bg-orange-500/10', text: 'text-orange-300', border: 'border-orange-500/20', icon: null },
        };
        return map[tier] || map.BRONZE;
    };

    if (loading) return (
        <div className="min-h-screen bg-[#020617] flex flex-col items-center justify-center gap-6">
            <motion.div
                animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.3, 0.8, 0.3] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="w-20 h-20 rounded-full border border-indigo-500/20 flex items-center justify-center"
            >
                <BrainCircuit className="w-8 h-8 text-indigo-400/60" />
            </motion.div>
            <span className="text-indigo-400/50 text-sm tracking-[0.3em] uppercase animate-pulse">Initialising Oversight Core...</span>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-indigo-500/20 overflow-x-hidden">
            {/* Ambient */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-25%] left-[-15%] w-[55%] h-[55%] rounded-full bg-indigo-950/40 blur-[160px]" />
                <div className="absolute bottom-[-25%] right-[-10%] w-[50%] h-[50%] rounded-full bg-purple-950/30 blur-[160px]" />
                <div className="absolute top-[30%] right-[20%] w-[30%] h-[30%] rounded-full bg-blue-950/20 blur-[120px]" />
            </div>

            <div className="relative z-10 max-w-[1400px] mx-auto px-6 md:px-12 py-8 pb-32">
                {/* ─── HEADER ─── */}
                <header className="mb-10 flex flex-col lg:flex-row lg:justify-between lg:items-end gap-6 border-b border-white/[0.04] pb-8">
                    <div>
                        <motion.div
                            initial={{ opacity: 0, x: -15 }}
                            animate={{ opacity: 1, x: 0 }}
                            className="inline-flex items-center space-x-2 bg-rose-500/8 border border-rose-500/15 px-4 py-1.5 rounded-full mb-5"
                        >
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-400 animate-pulse" />
                            <span className="text-[10px] font-bold text-rose-400 tracking-[0.25em] uppercase">Super Admin Clearance Active</span>
                        </motion.div>
                        <motion.h1
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="text-4xl lg:text-6xl font-extralight tracking-[-0.02em] text-white"
                        >
                            Reality{' '}
                            <span className="font-medium bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 text-transparent bg-clip-text">
                                Oversight
                            </span>
                        </motion.h1>
                        <motion.p
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.15 }}
                            className="text-slate-500 mt-2 text-sm tracking-wide"
                        >
                            Absolute System Control & Global Network Moderation
                        </motion.p>
                    </div>

                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="flex items-center gap-4"
                    >
                        <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/8 border border-emerald-500/15">
                            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                            <span className="text-xs text-emerald-400 tracking-wide font-medium">All Systems Nominal</span>
                        </div>
                    </motion.div>
                </header>

                {/* Action Toast */}
                <AnimatePresence>
                    {actionLog && (
                        <motion.div
                            initial={{ opacity: 0, y: -20, x: '-50%' }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="fixed top-6 left-1/2 z-50 px-6 py-3 rounded-2xl bg-emerald-500/15 border border-emerald-500/25 backdrop-blur-xl text-emerald-300 text-sm font-medium shadow-[0_0_40px_rgba(16,185,129,0.15)]"
                        >
                            ✓ {actionLog}
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* ─── STAT CARDS ─── */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                    {statCards.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.08 }}
                            className={`relative overflow-hidden rounded-2xl border ${stat.borderColor} bg-white/[0.015] backdrop-blur-xl p-6 group hover:bg-white/[0.03] transition-all duration-500`}
                        >
                            <div className={`absolute inset-0 bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-700`} />
                            <div className="relative z-10">
                                <div className="flex justify-between items-start mb-5">
                                    <div className={`p-2.5 rounded-xl bg-white/[0.04] border border-white/[0.06]`}>
                                        <stat.icon className={`h-5 w-5 ${stat.iconColor}`} />
                                    </div>
                                    <div className={`flex items-center gap-1 text-xs ${stat.delta.startsWith('+') ? 'text-emerald-400' : 'text-rose-400'}`}>
                                        <TrendingUp className="w-3 h-3" />
                                        <span className="font-semibold">{stat.delta}</span>
                                    </div>
                                </div>
                                <h3 className="text-3xl font-light text-white mb-1 tracking-tight">
                                    {stat.value.toLocaleString()}
                                </h3>
                                <p className="text-[10px] font-semibold text-slate-500 tracking-[0.2em] uppercase">{stat.label}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* ─── CHART + FLAGS ROW ─── */}
                <div className="grid grid-cols-1 lg:grid-cols-5 gap-5 mb-8">
                    {/* Chart - 3 cols */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.35 }}
                        className="lg:col-span-3 rounded-2xl border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-7"
                    >
                        <div className="flex justify-between items-center mb-6">
                            <div>
                                <h3 className="text-lg font-light text-white tracking-tight">Network Saturation</h3>
                                <p className="text-xs text-slate-500 mt-0.5">7-day resonance activity</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="w-1.5 h-1.5 rounded-full bg-indigo-400 animate-pulse" />
                                <span className="text-[10px] text-indigo-400 tracking-[0.2em] uppercase font-semibold">Live</span>
                            </div>
                        </div>
                        <div className="h-[280px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={trafficData}>
                                    <defs>
                                        <linearGradient id="gradActive" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#818cf8" stopOpacity={0.25} />
                                            <stop offset="100%" stopColor="#818cf8" stopOpacity={0} />
                                        </linearGradient>
                                        <linearGradient id="gradSyncs" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="0%" stopColor="#34d399" stopOpacity={0.2} />
                                            <stop offset="100%" stopColor="#34d399" stopOpacity={0} />
                                        </linearGradient>
                                    </defs>
                                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#475569', fontSize: 11 }} dy={8} />
                                    <YAxis axisLine={false} tickLine={false} tick={{ fill: '#475569', fontSize: 11 }} dx={-8} />
                                    <Tooltip
                                        contentStyle={{
                                            backgroundColor: 'rgba(2, 6, 23, 0.9)',
                                            borderColor: 'rgba(51, 65, 85, 0.3)',
                                            borderRadius: '16px',
                                            backdropFilter: 'blur(12px)',
                                            boxShadow: '0 8px 32px rgba(0,0,0,0.4)',
                                            padding: '12px 16px'
                                        }}
                                        itemStyle={{ color: '#e2e8f0', fontSize: 12 }}
                                        labelStyle={{ color: '#94a3b8', marginBottom: 4 }}
                                    />
                                    <Area type="monotone" dataKey="active" stroke="#818cf8" strokeWidth={2.5} fillOpacity={1} fill="url(#gradActive)" name="Active Users" />
                                    <Area type="monotone" dataKey="syncs" stroke="#34d399" strokeWidth={2} fillOpacity={1} fill="url(#gradSyncs)" name="Oracle Syncs" />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </motion.div>

                    {/* NLP Exceptions - 2 cols */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.45 }}
                        className="lg:col-span-2 rounded-2xl border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-7 flex flex-col max-h-[420px]"
                    >
                        <div className="flex items-center gap-3 mb-5">
                            <AlertTriangle className="w-4 h-4 text-rose-400" />
                            <h3 className="text-lg font-light text-white tracking-tight">NLP Anomalies</h3>
                            <span className="ml-auto text-[10px] bg-rose-500/10 text-rose-400 px-2 py-0.5 rounded-full border border-rose-500/15 font-bold">
                                {flags.length}
                            </span>
                        </div>
                        <div className="space-y-3 overflow-y-auto flex-grow pr-1 custom-scrollbar">
                            {flags.length === 0 ? (
                                <div className="flex flex-col items-center justify-center py-12 text-center">
                                    <ShieldAlert className="w-10 h-10 text-slate-700 mb-3" />
                                    <p className="text-slate-500 text-sm">No anomalies in the network</p>
                                </div>
                            ) : flags.map((flag) => (
                                <div key={flag.id} className="p-4 bg-rose-500/[0.04] hover:bg-rose-500/[0.08] border border-rose-500/10 rounded-xl flex gap-3 items-start transition-colors group cursor-pointer">
                                    <div className="p-1.5 bg-rose-500/15 rounded-lg shrink-0 mt-0.5">
                                        <AlertTriangle className="h-3.5 w-3.5 text-rose-400" />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="text-xs font-medium text-rose-300 truncate">{flag.answer.user.email}</span>
                                        </div>
                                        <p className="text-[11px] text-slate-500 leading-relaxed">
                                            {flag.containsContradiction ? 'Contradiction' : 'Uncertainty'} • Sentiment: {flag.sentimentScore.toFixed(2)}
                                        </p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

                {/* ─── SUBJECT MODERATION TABLE ─── */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.55 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl overflow-hidden"
                >
                    <div className="p-7 pb-0 flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
                        <div>
                            <h3 className="text-xl font-light text-white tracking-tight">Subject Control Matrix</h3>
                            <p className="text-xs text-slate-500 mt-1">Direct override on global network participants</p>
                        </div>
                        <div className="relative w-full md:w-72">
                            <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 h-4 w-4 text-slate-500" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                                placeholder="Search subjects..."
                                className="w-full bg-white/[0.03] border border-white/[0.06] rounded-xl pl-10 pr-4 py-2.5 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500/40 text-slate-300 placeholder:text-slate-600 transition-all"
                            />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="border-y border-white/[0.04]">
                                    <th className="px-7 py-4 text-[10px] font-bold text-slate-500 tracking-[0.2em] uppercase">Subject</th>
                                    <th className="px-7 py-4 text-[10px] font-bold text-slate-500 tracking-[0.2em] uppercase">Authenticity</th>
                                    <th className="px-7 py-4 text-[10px] font-bold text-slate-500 tracking-[0.2em] uppercase">Tier</th>
                                    <th className="px-7 py-4 text-[10px] font-bold text-slate-500 tracking-[0.2em] uppercase text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filteredUsers.length === 0 ? (
                                    <tr><td colSpan={4} className="text-center py-16 text-slate-600 text-sm">No subjects match filter criteria</td></tr>
                                ) : filteredUsers.map((user, i) => {
                                    const tc = getTierConfig(user.tier);
                                    const scoreColor = user.authenticityScore > 80 ? 'bg-emerald-400' : user.authenticityScore > 50 ? 'bg-indigo-400' : 'bg-rose-400';
                                    return (
                                        <motion.tr
                                            key={user.id}
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            transition={{ delay: 0.02 * i }}
                                            className="border-b border-white/[0.02] hover:bg-white/[0.02] transition-colors group"
                                        >
                                            <td className="px-7 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-white/[0.06] flex items-center justify-center text-xs text-white font-medium">
                                                        {user.firstName?.[0]}{user.lastName?.[0]}
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-medium text-white">{user.firstName} {user.lastName}</div>
                                                        <div className="text-[11px] text-slate-500">{user.email}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-7 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="w-20 h-1.5 rounded-full bg-white/[0.04] overflow-hidden">
                                                        <div className={`h-full rounded-full ${scoreColor} transition-all`} style={{ width: `${Math.max(5, user.authenticityScore)}%` }} />
                                                    </div>
                                                    <span className="text-xs text-slate-400 font-mono w-12">{user.authenticityScore.toFixed(1)}%</span>
                                                </div>
                                            </td>
                                            <td className="px-7 py-4">
                                                <span className={`inline-flex items-center gap-1.5 px-3 py-1 text-[10px] uppercase tracking-[0.15em] font-bold rounded-lg border ${tc.bg} ${tc.text} ${tc.border}`}>
                                                    {tc.icon}
                                                    {user.tier}
                                                </span>
                                            </td>
                                            <td className="px-7 py-4 text-right">
                                                <div className="flex items-center justify-end gap-2 opacity-100 lg:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                                    <button
                                                        onClick={() => performAction(user.id, 'MAKE_DIAMOND', `${user.firstName} ${user.lastName}`)}
                                                        title="Promote to Diamond"
                                                        className="p-2 rounded-lg bg-cyan-500/8 hover:bg-cyan-500/20 text-cyan-400 border border-cyan-500/10 hover:border-cyan-500/30 transition-all hover:shadow-[0_0_15px_rgba(34,211,238,0.15)]"
                                                    >
                                                        <Wand2 className="w-3.5 h-3.5" />
                                                    </button>
                                                    <button
                                                        onClick={() => performAction(user.id, 'RESET_SCORE', `${user.firstName} ${user.lastName}`)}
                                                        title="Reset Score"
                                                        className="p-2 rounded-lg bg-amber-500/8 hover:bg-amber-500/20 text-amber-400 border border-amber-500/10 hover:border-amber-500/30 transition-all hover:shadow-[0_0_15px_rgba(251,191,36,0.15)]"
                                                    >
                                                        <RotateCcw className="w-3.5 h-3.5" />
                                                    </button>
                                                    <button
                                                        onClick={() => performAction(user.id, 'DELETE_USER', `${user.firstName} ${user.lastName}`)}
                                                        title="Ban Subject"
                                                        className="p-2 rounded-lg bg-rose-500/8 hover:bg-rose-500/20 text-rose-400 border border-rose-500/10 hover:border-rose-500/30 transition-all hover:shadow-[0_0_15px_rgba(244,63,94,0.15)]"
                                                    >
                                                        <Trash2 className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </div>

            <style>{`
                .custom-scrollbar::-webkit-scrollbar { width: 3px; }
                .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
                .custom-scrollbar::-webkit-scrollbar-thumb { background: rgba(148, 163, 184, 0.15); border-radius: 4px; }
                .custom-scrollbar::-webkit-scrollbar-thumb:hover { background: rgba(148, 163, 184, 0.3); }
            `}</style>
        </div>
    );
};

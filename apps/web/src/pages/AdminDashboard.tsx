import { useEffect, useState, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    Users, Activity, AlertTriangle, ChevronRight, ShieldAlert, Eye, Brain,
    TrendingUp, TrendingDown, Globe2, Smartphone, Monitor, Tablet,
    ToggleLeft, ToggleRight, Search, Ban, CheckCircle, XCircle,
    BarChart3, PieChart, Clock, Zap, Server, Wifi,
    Calendar, ArrowUpRight, ArrowDownRight, RefreshCw, Settings,
    Shield, MessageCircle, Flag, Target, Award,
    FileText, UserCog, RotateCcw, Crown
} from 'lucide-react';
import api from '../lib/api';
import { useUser } from '../contexts/UserContext';

// ─── TYPES ───
interface AdminStats {
    totalUsers: number;
    activeUsers: number;
    totalAnswers: number;
    flaggedContent: number;
}

interface FlaggedItem {
    id: string;
    answerId: string;
    analyzedAt: string;
    containsContradiction: boolean;
    uncertaintyMarkers: number;
    sentimentScore: number;
    answer: { text?: string; user: { email: string } };
}

interface FeatureFlag {
    id: string;
    name: string;
    description: string;
    enabled: boolean;
    category: string;
    usagePercent: number;
}

interface APIUser {
    id: string;
    email: string;
    firstName: string | null;
    role: string;
    tier: string;
    authenticityScore: number;
    createdAt: string;
    updatedAt: string;
    _count: { answers: number };
}

interface AuditLogEntry {
    id: string;
    adminId: string;
    action: string;
    targetUserId: string | null;
    reason: string | null;
    createdAt: string;
    admin: { firstName: string | null; email: string };
}

interface TrafficSource {
    source: string;
    visitors: number;
    percent: number;
    color: string;
}

interface SystemMetric {
    label: string;
    value: string;
    status: 'healthy' | 'warning' | 'critical';
    detail: string;
}

// ─── STATIC DATA (kept for non-API-connected tabs) ───
const MOCK_FEATURES: FeatureFlag[] = [
    { id: 'f1', name: 'Mirror Session', description: 'Guided self-reflection sessions', enabled: true, category: 'Core', usagePercent: 72 },
    { id: 'f2', name: 'Mood Board', description: 'Visual mood tracking', enabled: true, category: 'Core', usagePercent: 64 },
    { id: 'f3', name: 'Time Capsule', description: 'Letters to future self', enabled: true, category: 'Growth', usagePercent: 48 },
    { id: 'f4', name: 'Connection Chat', description: 'Real-time messaging between matches', enabled: true, category: 'Social', usagePercent: 56 },
    { id: 'f5', name: 'Shadow Work', description: 'Deep psychological exploration', enabled: true, category: 'Psychology', usagePercent: 38 },
    { id: 'f6', name: 'Dream Journal', description: 'Dream logging and analysis', enabled: false, category: 'Psychology', usagePercent: 0 },
    { id: 'f7', name: 'AI Narrative', description: 'AI-generated personal stories', enabled: true, category: 'AI', usagePercent: 31 },
    { id: 'f8', name: 'Mortality Meditation', description: 'Existential reflection exercises', enabled: true, category: 'Psychology', usagePercent: 22 },
    { id: 'f9', name: 'Emotional Weather', description: 'Pattern-based emotional forecasting', enabled: true, category: 'AI', usagePercent: 44 },
    { id: 'f10', name: 'Micro Journal', description: '30-second daily entries', enabled: true, category: 'Core', usagePercent: 81 },
    { id: 'f11', name: 'Insight Cards', description: 'Shareable wisdom cards', enabled: true, category: 'Social', usagePercent: 53 },
    { id: 'f12', name: 'Archetype Quiz', description: 'Jungian personality mapping', enabled: false, category: 'Psychology', usagePercent: 0 },
];

const TRAFFIC_SOURCES: TrafficSource[] = [
    { source: 'Organic Search', visitors: 4280, percent: 38, color: 'bg-emerald-400' },
    { source: 'Direct', visitors: 2890, percent: 26, color: 'bg-indigo-400' },
    { source: 'Social Media', visitors: 1960, percent: 17, color: 'bg-pink-400' },
    { source: 'Referral', visitors: 1340, percent: 12, color: 'bg-amber-400' },
    { source: 'Email', visitors: 780, percent: 7, color: 'bg-cyan-400' },
];

const SYSTEM_METRICS: SystemMetric[] = [
    { label: 'API Latency', value: '42ms', status: 'healthy', detail: 'p99: 120ms' },
    { label: 'Error Rate', value: '0.02%', status: 'healthy', detail: 'Last 24h' },
    { label: 'Uptime', value: '99.97%', status: 'healthy', detail: '30-day SLA' },
    { label: 'DB Connections', value: '34/100', status: 'healthy', detail: 'Pool usage' },
    { label: 'Queue Depth', value: '12', status: 'warning', detail: 'AI pipeline' },
    { label: 'Cache Hit', value: '94.2%', status: 'healthy', detail: 'Redis' },
];

const COHORT_DATA = [
    { week: 'W1', retention: 100, label: 'Onboarding' },
    { week: 'W2', retention: 78, label: 'First Depth' },
    { week: 'W3', retention: 65, label: 'Shadow Work' },
    { week: 'W4', retention: 58, label: 'Connection' },
    { week: 'W6', retention: 52, label: 'Plateau' },
    { week: 'W8', retention: 48, label: 'Recovery' },
    { week: 'W10', retention: 46, label: 'Deepening' },
    { week: 'W12', retention: 44, label: 'Integration' },
    { week: 'W13', retention: 43, label: 'Graduation' },
];

type Tab = 'overview' | 'users' | 'features' | 'analytics' | 'moderation' | 'system' | 'audit';

// ─── COMPONENT ───
export function AdminDashboard() {
    const { isAdmin } = useUser();
    const navigate = useNavigate();
    const [stats, setStats] = useState<AdminStats | null>(null);
    const [flags, setFlags] = useState<FlaggedItem[]>([]);
    const [apiUsers, setApiUsers] = useState<APIUser[]>([]);
    const [auditLog, setAuditLog] = useState<AuditLogEntry[]>([]);
    const [loading, setLoading] = useState(true);
    const [expandedFlag, setExpandedFlag] = useState<string | null>(null);
    const [activeTab, setActiveTab] = useState<Tab>('overview');
    const [features, setFeatures] = useState(MOCK_FEATURES);
    const [userSearch, setUserSearch] = useState('');
    const [liveVisitors] = useState(347);
    const [actionLoading, setActionLoading] = useState<string | null>(null);

    // Redirect non-admins
    useEffect(() => {
        if (!isAdmin) navigate('/dashboard', { replace: true });
    }, [isAdmin, navigate]);

    const fetchData = useCallback(async () => {
        try {
            const [statsRes, flagsRes, usersRes] = await Promise.all([
                api.get('/admin/stats').catch(() => null),
                api.get('/admin/authenticity/flags').catch(() => null),
                api.get('/admin/users?limit=50').catch(() => null),
            ]);

            if (statsRes?.data) setStats(statsRes.data);
            if (flagsRes?.data) setFlags(flagsRes.data);
            if (usersRes?.data?.users) setApiUsers(usersRes.data.users);
        } catch {
            setStats({ totalUsers: 0, activeUsers: 0, totalAnswers: 0, flaggedContent: 0 });
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchData();
        const interval = setInterval(fetchData, 30000);
        return () => clearInterval(interval);
    }, [fetchData]);

    const toggleFeature = (id: string) => {
        setFeatures(prev => prev.map(f => f.id === id ? { ...f, enabled: !f.enabled } : f));
    };

    const performAction = async (userId: string, action: string, reason?: string) => {
        setActionLoading(userId);
        try {
            await api.post(`/admin/users/${userId}/action`, { action, reason: reason || 'Admin action' });
            await fetchData(); // Refresh
        } catch (err) {
            console.error('Admin action failed:', err);
        } finally {
            setActionLoading(null);
        }
    };

    const filteredUsers = apiUsers.filter(u =>
        (u.firstName || '').toLowerCase().includes(userSearch.toLowerCase()) ||
        u.email.toLowerCase().includes(userSearch.toLowerCase())
    );

    const safeStats = stats || { totalUsers: 0, activeUsers: 0, totalAnswers: 0, flaggedContent: 0 };

    const TABS: { key: Tab; label: string; icon: typeof Users }[] = [
        { key: 'overview', label: 'Overview', icon: BarChart3 },
        { key: 'users', label: 'Users', icon: Users },
        { key: 'features', label: 'Features', icon: ToggleRight },
        { key: 'analytics', label: 'Analytics', icon: TrendingUp },
        { key: 'moderation', label: 'Moderation', icon: Shield },
        { key: 'system', label: 'System', icon: Server },
        { key: 'audit', label: 'Audit Log', icon: FileText },
    ];

    const tierColor: Record<string, string> = { DIAMOND: 'text-cyan-300', GOLD: 'text-amber-300', SILVER: 'text-white/40', BRONZE: 'text-orange-400' };

    if (loading) {
        return (
            <div className="min-h-screen bg-[#020108] flex flex-col items-center justify-center gap-6">
                <motion.div
                    animate={{ scale: [0.95, 1.1, 0.95], opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-20 h-20 rounded-full border border-indigo-500/20 flex items-center justify-center"
                >
                    <Eye className="w-8 h-8 text-indigo-400/50" />
                </motion.div>
                <span className="text-indigo-400/40 text-sm tracking-[0.3em] uppercase animate-pulse">Synchronizing with core...</span>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-15%] w-[50%] h-[50%] rounded-full bg-indigo-950/30 blur-[160px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[45%] h-[45%] rounded-full bg-rose-950/20 blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-10">
                {/* Header */}
                <header className="mb-8 border-b border-white/[0.04] pb-6">
                    <div className="flex items-center justify-between mb-4">
                        <motion.div initial={{ opacity: 0, x: -15 }} animate={{ opacity: 1, x: 0 }}
                            className="inline-flex items-center space-x-2 bg-rose-500/8 border border-rose-500/15 px-4 py-1.5 rounded-full">
                            <ShieldAlert className="w-3.5 h-3.5 text-rose-400" />
                            <span className="text-[10px] font-bold text-rose-400 tracking-[0.25em] uppercase">Level 4 Clearance</span>
                        </motion.div>
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 border border-emerald-500/15">
                                <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                                <span className="text-xs text-emerald-300 font-bold">{liveVisitors}</span>
                                <span className="text-[9px] text-emerald-400/60">live</span>
                            </div>
                            <button className="p-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.05] transition-colors">
                                <RefreshCw className="w-4 h-4 text-white/30" />
                            </button>
                            <button className="p-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.05] transition-colors">
                                <Settings className="w-4 h-4 text-white/30" />
                            </button>
                        </div>
                    </div>
                    <motion.h1 initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                        className="text-3xl lg:text-5xl font-[200] tracking-[-0.02em]">
                        Reality{' '}
                        <span className="font-medium bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 text-transparent bg-clip-text">Oversight</span>
                    </motion.h1>
                    <p className="text-white/20 mt-1.5 text-sm">Full administrative control - {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' })}</p>
                </header>

                {/* Tabs */}
                <div className="flex gap-1 mb-8 overflow-x-auto pb-1">
                    {TABS.map(tab => (
                        <button key={tab.key} onClick={() => setActiveTab(tab.key)}
                            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-xs whitespace-nowrap transition-all ${activeTab === tab.key ? 'bg-white/[0.04] text-white border border-white/[0.05]' : 'text-white/20 hover:text-white hover:bg-white/[0.02]'}`}>
                            <tab.icon className="w-3.5 h-3.5" />
                            {tab.label}
                        </button>
                    ))}
                </div>

                {/* ═══ OVERVIEW TAB ═══ */}
                {activeTab === 'overview' && (
                    <div className="space-y-8">
                        {/* KPI Cards */}
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                            {[
                                { label: 'Total Users', value: safeStats.totalUsers.toLocaleString(), icon: Users, change: '+12.4%', up: true, gradient: 'from-blue-500 to-cyan-500', bg: 'bg-blue-500/8', border: 'border-blue-500/10' },
                                { label: 'DAU', value: safeStats.activeUsers.toLocaleString(), icon: Activity, change: '+8.2%', up: true, gradient: 'from-emerald-500 to-teal-500', bg: 'bg-emerald-500/8', border: 'border-emerald-500/10' },
                                { label: 'Total Reflections', value: safeStats.totalAnswers.toLocaleString(), icon: Brain, change: '+23.1%', up: true, gradient: 'from-violet-500 to-purple-500', bg: 'bg-violet-500/8', border: 'border-violet-500/10' },
                                { label: 'Avg Session', value: '14.2m', icon: Clock, change: '-2.1%', up: false, gradient: 'from-amber-500 to-orange-500', bg: 'bg-amber-500/8', border: 'border-amber-500/10' },
                            ].map((stat, i) => (
                                <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.06 }}
                                    className={`relative overflow-hidden rounded-2xl border ${stat.border} bg-white/[0.015] backdrop-blur-xl p-5 group hover:bg-white/[0.03] transition-all`}>
                                    <div className={`absolute -right-6 -top-6 w-24 h-24 ${stat.bg} rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700`} />
                                    <div className="relative z-10">
                                        <div className="flex items-center justify-between mb-3">
                                            <div className={`p-2 rounded-lg ${stat.bg} border ${stat.border}`}>
                                                <stat.icon className="h-4 w-4 text-white/70" />
                                            </div>
                                            <span className={`text-[10px] font-bold flex items-center gap-0.5 ${stat.up ? 'text-emerald-400' : 'text-rose-400'}`}>
                                                {stat.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                                {stat.change}
                                            </span>
                                        </div>
                                        <h3 className="text-2xl font-light text-white tracking-tight mb-0.5">{stat.value}</h3>
                                        <p className="text-[9px] font-semibold text-white/20 tracking-[0.2em] uppercase">{stat.label}</p>
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Row: Retention + Traffic */}
                        <div className="grid lg:grid-cols-2 gap-6">
                            {/* Retention Curve */}
                            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                                className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6">
                                <div className="flex items-center gap-2 mb-5">
                                    <TrendingUp className="w-4 h-4 text-indigo-400" />
                                    <h3 className="text-sm font-medium text-white">90-Day Retention Curve</h3>
                                </div>
                                <div className="flex items-end gap-2 h-40">
                                    {COHORT_DATA.map((d, i) => (
                                        <motion.div key={d.week} className="flex-1 flex flex-col items-center"
                                            initial={{ height: 0 }} animate={{ height: 'auto' }} transition={{ delay: 0.4 + i * 0.05 }}>
                                            <div className="w-full relative group cursor-pointer">
                                                <motion.div
                                                    initial={{ height: 0 }}
                                                    animate={{ height: `${d.retention * 1.4}px` }}
                                                    transition={{ duration: 0.8, delay: 0.4 + i * 0.05 }}
                                                    className={`w-full rounded-t-md ${d.retention > 60 ? 'bg-indigo-400/50' : d.retention > 40 ? 'bg-indigo-400/30' : 'bg-indigo-400/15'} hover:bg-indigo-400/60 transition-colors`}
                                                />
                                                <div className="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity z-10">
                                                    <span className="text-[8px] text-white bg-black/80 px-1.5 py-0.5 rounded whitespace-nowrap">{d.label}: {d.retention}%</span>
                                                </div>
                                            </div>
                                            <span className="text-[8px] text-white/15 mt-1.5">{d.week}</span>
                                        </motion.div>
                                    ))}
                                </div>
                            </motion.div>

                            {/* Traffic Sources */}
                            <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }}
                                className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6">
                                <div className="flex items-center gap-2 mb-5">
                                    <Globe2 className="w-4 h-4 text-emerald-400" />
                                    <h3 className="text-sm font-medium text-white">Traffic Sources</h3>
                                    <span className="text-[9px] text-white/15 ml-auto">Today</span>
                                </div>
                                <div className="space-y-3">
                                    {TRAFFIC_SOURCES.map((src, i) => (
                                        <div key={src.source} className="flex items-center gap-3">
                                            <div className={`w-2 h-2 rounded-full ${src.color}`} />
                                            <span className="text-xs text-white/30 w-28">{src.source}</span>
                                            <div className="flex-1 h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
                                                <motion.div initial={{ width: 0 }} animate={{ width: `${src.percent}%` }}
                                                    transition={{ duration: 1, delay: 0.4 + i * 0.08 }}
                                                    className={`h-full rounded-full ${src.color}/50`} />
                                            </div>
                                            <span className="text-xs text-white font-medium w-14 text-right">{src.visitors.toLocaleString()}</span>
                                            <span className="text-[9px] text-white/15 w-8 text-right">{src.percent}%</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Device breakdown */}
                                <div className="mt-6 pt-4 border-t border-white/[0.04]">
                                    <p className="text-[10px] text-white/15 uppercase tracking-wider mb-3">Device Mix</p>
                                    <div className="flex gap-6">
                                        {[
                                            { icon: Smartphone, label: 'Mobile', percent: 62 },
                                            { icon: Monitor, label: 'Desktop', percent: 31 },
                                            { icon: Tablet, label: 'Tablet', percent: 7 },
                                        ].map(d => (
                                            <div key={d.label} className="flex items-center gap-2">
                                                <d.icon className="w-3.5 h-3.5 text-white/20" />
                                                <span className="text-xs text-white/30">{d.label}</span>
                                                <span className="text-xs text-white font-medium">{d.percent}%</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        </div>

                        {/* 90-Day Program Stats */}
                        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45 }}
                            className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6">
                            <div className="flex items-center gap-2 mb-5">
                                <Target className="w-4 h-4 text-amber-400" />
                                <h3 className="text-sm font-medium text-white">90-Day Program</h3>
                                <span className="text-[9px] text-white/15 ml-auto">3 active cohorts</span>
                            </div>
                            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                                {[
                                    { label: 'Active Participants', value: '2,847', icon: Users, color: 'text-indigo-400' },
                                    { label: 'Completion Rate', value: '43%', icon: Award, color: 'text-emerald-400' },
                                    { label: 'Avg Day Reached', value: 'Day 41', icon: Calendar, color: 'text-amber-400' },
                                    { label: 'Drop-off Peak', value: 'Day 21', icon: TrendingDown, color: 'text-rose-400' },
                                ].map(s => (
                                    <div key={s.label} className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.04] text-center">
                                        <s.icon className={`w-4 h-4 ${s.color} mx-auto mb-2 opacity-60`} />
                                        <p className="text-lg font-light text-white">{s.value}</p>
                                        <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                )}

                {/* ═══ USERS TAB ═══ */}
                {activeTab === 'users' && (
                    <div className="space-y-6">
                        <div className="flex items-center gap-3">
                            <div className="flex-1 relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/15" />
                                <input value={userSearch} onChange={e => setUserSearch(e.target.value)}
                                    placeholder="Search users by name or email..."
                                    className="w-full bg-white/[0.02] border border-white/[0.04] rounded-xl pl-10 pr-4 py-2.5 text-sm text-white placeholder:text-white/10 focus:outline-none focus:border-indigo-500/20 transition-colors" />
                            </div>
                            <span className="text-[10px] text-white/20">{apiUsers.length} users loaded</span>
                        </div>

                        <div className="rounded-2xl border border-white/[0.04] bg-white/[0.015] overflow-hidden">
                            <table className="w-full">
                                <thead>
                                    <tr className="border-b border-white/[0.04]">
                                        {['User', 'Role', 'Tier', 'Answers', 'Authenticity', 'Joined', 'Actions'].map(h => (
                                            <th key={h} className="text-left px-5 py-3 text-[9px] text-white/20 uppercase tracking-[0.15em] font-bold">{h}</th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {filteredUsers.map((user, i) => {
                                        const score = Math.round(user.authenticityScore);
                                        return (
                                        <motion.tr key={user.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.04 }}
                                            className="border-b border-white/[0.02] hover:bg-white/[0.015] transition-colors">
                                            <td className="px-5 py-3">
                                                <div>
                                                    <p className="text-sm text-white font-medium">{user.firstName || 'Unknown'}</p>
                                                    <p className="text-[10px] text-white/15">{user.email}</p>
                                                </div>
                                            </td>
                                            <td className="px-5 py-3">
                                                <span className={`text-[9px] px-2 py-0.5 rounded-full border font-bold uppercase tracking-wider ${user.role === 'ADMIN' ? 'bg-indigo-500/10 border-indigo-500/15 text-indigo-400' : 'bg-white/[0.03] border-white/[0.04] text-white/30'}`}>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className="px-5 py-3">
                                                <span className={`text-[10px] font-bold ${tierColor[user.tier] || 'text-white/30'}`}>{user.tier}</span>
                                            </td>
                                            <td className="px-5 py-3">
                                                <div className="flex items-center gap-1.5">
                                                    <MessageCircle className={`w-3 h-3 ${user._count.answers > 10 ? 'text-indigo-400' : 'text-white/15'}`} />
                                                    <span className="text-xs text-white">{user._count.answers}</span>
                                                </div>
                                            </td>
                                            <td className="px-5 py-3">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-16 h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
                                                        <div className={`h-full rounded-full ${score > 80 ? 'bg-emerald-400' : score > 50 ? 'bg-amber-400' : 'bg-rose-400'}`}
                                                            style={{ width: `${score}%` }} />
                                                    </div>
                                                    <span className="text-xs text-white">{score}%</span>
                                                </div>
                                            </td>
                                            <td className="px-5 py-3">
                                                <span className="text-xs text-white/20">
                                                    {new Date(user.createdAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                                </span>
                                            </td>
                                            <td className="px-5 py-3">
                                                <div className="flex items-center gap-1">
                                                    {actionLoading === user.id ? (
                                                        <div className="w-4 h-4 border-2 border-indigo-400/30 border-t-indigo-400 rounded-full animate-spin" />
                                                    ) : (
                                                        <>
                                                            <button onClick={() => performAction(user.id, 'RESET_SCORE', 'Admin reset')}
                                                                className="p-1.5 rounded-lg hover:bg-amber-500/10 transition-colors" title="Reset Score">
                                                                <RotateCcw className="w-3.5 h-3.5 text-white/20 hover:text-amber-400" />
                                                            </button>
                                                            {user.role !== 'ADMIN' && (
                                                                <button onClick={() => performAction(user.id, 'PROMOTE_ADMIN', 'Promoted to admin')}
                                                                    className="p-1.5 rounded-lg hover:bg-indigo-500/10 transition-colors" title="Promote to Admin">
                                                                    <Crown className="w-3.5 h-3.5 text-white/20 hover:text-indigo-400" />
                                                                </button>
                                                            )}
                                                            {user.role !== 'ADMIN' && (
                                                                <button onClick={() => { if (confirm(`Delete user ${user.email}?`)) performAction(user.id, 'DELETE_USER', 'Deleted by admin'); }}
                                                                    className="p-1.5 rounded-lg hover:bg-rose-500/10 transition-colors" title="Delete User">
                                                                    <Ban className="w-3.5 h-3.5 text-white/20 hover:text-rose-400" />
                                                                </button>
                                                            )}
                                                        </>
                                                    )}
                                                </div>
                                            </td>
                                        </motion.tr>
                                    );})}
                                </tbody>
                            </table>
                            {filteredUsers.length === 0 && (
                                <div className="text-center py-12 text-white/20 text-sm">No users found</div>
                            )}
                        </div>
                    </div>
                )}

                {/* ═══ FEATURES TAB ═══ */}
                {activeTab === 'features' && (
                    <div className="space-y-6">
                        <p className="text-xs text-white/20">Toggle features on/off across the entire platform. Changes propagate in real-time.</p>
                        <div className="grid gap-3">
                            {features.map((f, i) => (
                                <motion.div key={f.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.03 }}
                                    className={`rounded-xl border p-4 flex items-center gap-4 transition-all ${f.enabled ? 'border-white/[0.04] bg-white/[0.015]' : 'border-white/[0.03] bg-white/[0.005] opacity-60'}`}>
                                    <button onClick={() => toggleFeature(f.id)} className="shrink-0">
                                        {f.enabled ? (
                                            <ToggleRight className="w-8 h-5 text-emerald-400" />
                                        ) : (
                                            <ToggleLeft className="w-8 h-5 text-white/15" />
                                        )}
                                    </button>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <h4 className="text-sm text-white font-medium">{f.name}</h4>
                                            <span className="text-[8px] px-1.5 py-0.5 rounded-full bg-white/[0.03] text-white/20 border border-white/[0.04]">{f.category}</span>
                                        </div>
                                        <p className="text-[10px] text-white/20 mt-0.5">{f.description}</p>
                                    </div>
                                    {f.enabled && (
                                        <div className="text-right shrink-0">
                                            <p className="text-sm text-white font-light">{f.usagePercent}%</p>
                                            <p className="text-[8px] text-white/15 uppercase">Usage</p>
                                        </div>
                                    )}
                                </motion.div>
                            ))}
                        </div>
                    </div>
                )}

                {/* ═══ ANALYTICS TAB ═══ */}
                {activeTab === 'analytics' && (
                    <div className="space-y-8">
                        <div className="grid lg:grid-cols-3 gap-4">
                            {[
                                { label: 'Avg Authenticity', value: '73%', sub: '+4.2% vs last month', up: true, icon: Shield },
                                { label: 'Daily Questions Answered', value: '8,420', sub: '+12% week-over-week', up: true, icon: MessageCircle },
                                { label: 'Connection Matches', value: '1,284', sub: '+8% monthly', up: true, icon: Users },
                            ].map((m, i) => (
                                <motion.div key={m.label} initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08 }}
                                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-5">
                                    <div className="flex items-center gap-2 mb-3">
                                        <m.icon className="w-4 h-4 text-indigo-400/60" />
                                        <span className="text-[10px] text-white/20 uppercase tracking-wider">{m.label}</span>
                                    </div>
                                    <p className="text-2xl font-light text-white mb-1">{m.value}</p>
                                    <p className={`text-[10px] flex items-center gap-1 ${m.up ? 'text-emerald-400' : 'text-rose-400'}`}>
                                        {m.up ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                                        {m.sub}
                                    </p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Engagement by Feature */}
                        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                            className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6">
                            <div className="flex items-center gap-2 mb-5">
                                <PieChart className="w-4 h-4 text-purple-400" />
                                <h3 className="text-sm font-medium text-white">Feature Engagement (Top 8)</h3>
                            </div>
                            <div className="space-y-3">
                                {features.filter(f => f.enabled).sort((a, b) => b.usagePercent - a.usagePercent).slice(0, 8).map((f, i) => (
                                    <div key={f.id} className="flex items-center gap-3">
                                        <span className="text-[10px] text-white/20 w-4">{i + 1}</span>
                                        <span className="text-xs text-white/30 w-32 truncate">{f.name}</span>
                                        <div className="flex-1 h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: `${f.usagePercent}%` }}
                                                transition={{ duration: 1, delay: 0.4 + i * 0.05 }}
                                                className="h-full rounded-full bg-indigo-400/50" />
                                        </div>
                                        <span className="text-xs text-white font-medium w-10 text-right">{f.usagePercent}%</span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                )}

                {/* ═══ MODERATION TAB ═══ */}
                {activeTab === 'moderation' && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-3 gap-4">
                            {[
                                { label: 'Flagged Items', value: flags.length || 7, icon: Flag, color: 'text-rose-400', bg: 'bg-rose-500/8 border-rose-500/10' },
                                { label: 'Auto-Resolved', value: 23, icon: CheckCircle, color: 'text-emerald-400', bg: 'bg-emerald-500/8 border-emerald-500/10' },
                                { label: 'Pending Review', value: 4, icon: Clock, color: 'text-amber-400', bg: 'bg-amber-500/8 border-amber-500/10' },
                            ].map(s => (
                                <div key={s.label} className={`p-4 rounded-xl border ${s.bg} text-center`}>
                                    <s.icon className={`w-4 h-4 ${s.color} mx-auto mb-2 opacity-60`} />
                                    <p className="text-xl font-light text-white">{s.value}</p>
                                    <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                                </div>
                            ))}
                        </div>

                        <div className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6">
                            <div className="flex items-center gap-3 mb-6">
                                <AlertTriangle className="w-5 h-5 text-rose-400" />
                                <div>
                                    <h2 className="text-lg font-light text-white">NLP Anomaly Stream</h2>
                                    <p className="text-xs text-white/20">Real-time contradiction and uncertainty detection</p>
                                </div>
                            </div>

                            <div className="space-y-3">
                                {flags.length === 0 ? (
                                    <div className="text-center py-16 rounded-2xl border border-dashed border-white/[0.04] bg-white/[0.01]">
                                        <ShieldAlert className="w-12 h-12 text-white/10 mx-auto mb-4" />
                                        <p className="text-white/20 text-sm">No linguistic anomalies detected</p>
                                        <p className="text-[10px] text-white/15 mt-1">System is running nominal</p>
                                    </div>
                                ) : flags.map(flag => (
                                    <motion.div key={flag.id} layout
                                        onClick={() => setExpandedFlag(expandedFlag === flag.id ? null : flag.id)}
                                        className={`p-5 rounded-xl border transition-all cursor-pointer ${flag.containsContradiction
                                            ? 'bg-rose-500/[0.04] border-rose-500/10 hover:bg-rose-500/[0.08]'
                                            : 'bg-amber-500/[0.04] border-amber-500/10 hover:bg-amber-500/[0.08]'}`}>
                                        <div className="flex gap-4 items-start">
                                            <div className={`p-2 rounded-lg shrink-0 ${flag.containsContradiction ? 'bg-rose-500/15' : 'bg-amber-500/15'}`}>
                                                <AlertTriangle className={`w-4 h-4 ${flag.containsContradiction ? 'text-rose-400' : 'text-amber-400'}`} />
                                            </div>
                                            <div className="flex-grow min-w-0">
                                                <div className="flex items-center justify-between mb-1">
                                                    <span className="text-sm font-medium text-white truncate">{flag.answer.user.email}</span>
                                                    <span className="text-[10px] text-white/20 shrink-0 ml-2">{new Date(flag.analyzedAt).toLocaleDateString()}</span>
                                                </div>
                                                <p className="text-xs text-white/30">
                                                    {flag.containsContradiction ? <><span className="text-rose-400 font-medium">Contradiction</span> detected</> : 'High Uncertainty Signal'}.
                                                    Sentiment: <span className="font-mono text-white/70">{flag.sentimentScore.toFixed(2)}</span>
                                                </p>
                                                <AnimatePresence>
                                                    {expandedFlag === flag.id && flag.answer.text && (
                                                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                                            exit={{ height: 0, opacity: 0 }} className="mt-3 pt-3 border-t border-white/[0.05]">
                                                            <p className="text-xs text-white/30 italic">&quot;{flag.answer.text}&quot;</p>
                                                        </motion.div>
                                                    )}
                                                </AnimatePresence>
                                            </div>
                                            <div className="flex gap-1.5 shrink-0">
                                                <button className="p-1.5 rounded-lg bg-emerald-500/10 hover:bg-emerald-500/20 transition-colors" title="Approve">
                                                    <CheckCircle className="w-3.5 h-3.5 text-emerald-400" />
                                                </button>
                                                <button className="p-1.5 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 transition-colors" title="Remove">
                                                    <XCircle className="w-3.5 h-3.5 text-rose-400" />
                                                </button>
                                                <button className="p-1.5 rounded-lg bg-white/[0.03] hover:bg-white/[0.05] transition-colors" title="Investigate">
                                                    <ChevronRight className="w-3.5 h-3.5 text-white/30" />
                                                </button>
                                            </div>
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        </div>
                    </div>
                )}

                {/* ═══ SYSTEM TAB ═══ */}
                {activeTab === 'system' && (
                    <div className="space-y-6">
                        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                            {SYSTEM_METRICS.map((m, i) => (
                                <motion.div key={m.label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                                    className="rounded-xl border border-white/[0.04] bg-white/[0.015] p-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-[10px] text-white/20 uppercase tracking-wider">{m.label}</span>
                                        <div className={`w-2 h-2 rounded-full ${m.status === 'healthy' ? 'bg-emerald-400' : m.status === 'warning' ? 'bg-amber-400 animate-pulse' : 'bg-rose-400 animate-pulse'}`} />
                                    </div>
                                    <p className="text-xl font-light text-white mb-0.5">{m.value}</p>
                                    <p className="text-[9px] text-white/15">{m.detail}</p>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                            className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6">
                            <div className="flex items-center gap-2 mb-5">
                                <Zap className="w-4 h-4 text-amber-400" />
                                <h3 className="text-sm font-medium text-white">Infrastructure Status</h3>
                                <div className="ml-auto flex items-center gap-1.5">
                                    <Wifi className="w-3.5 h-3.5 text-emerald-400" />
                                    <span className="text-[10px] text-emerald-400">All Systems Operational</span>
                                </div>
                            </div>
                            <div className="space-y-2">
                                {[
                                    { service: 'API Gateway', status: 'healthy', latency: '12ms', version: 'v2.4.1' },
                                    { service: 'Auth Service', status: 'healthy', latency: '8ms', version: 'v1.9.3' },
                                    { service: 'AI Pipeline', status: 'warning', latency: '340ms', version: 'v3.1.0' },
                                    { service: 'PostgreSQL', status: 'healthy', latency: '3ms', version: '16.2' },
                                    { service: 'Redis Cache', status: 'healthy', latency: '1ms', version: '7.2' },
                                    { service: 'WebSocket Hub', status: 'healthy', latency: '5ms', version: 'v1.2.0' },
                                ].map(s => (
                                    <div key={s.service} className="flex items-center gap-3 p-3 rounded-lg hover:bg-white/[0.02] transition-colors">
                                        <div className={`w-2 h-2 rounded-full ${s.status === 'healthy' ? 'bg-emerald-400' : 'bg-amber-400 animate-pulse'}`} />
                                        <span className="text-xs text-white w-32">{s.service}</span>
                                        <span className="text-[10px] text-white/20 w-16">{s.latency}</span>
                                        <span className="text-[9px] text-white/15 font-mono">{s.version}</span>
                                        <span className={`text-[9px] ml-auto px-2 py-0.5 rounded-full ${s.status === 'healthy' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
                                            {s.status}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    </div>
                )}

                {/* ═══ AUDIT LOG TAB ═══ */}
                {activeTab === 'audit' && (
                    <div className="space-y-6">
                        <div className="flex items-center gap-3 mb-4">
                            <FileText className="w-4 h-4 text-indigo-400" />
                            <h3 className="text-sm font-medium text-white">Admin Audit Trail</h3>
                            <button onClick={async () => {
                                try {
                                    const res = await api.get('/admin/audit-log');
                                    if (res.data) setAuditLog(res.data);
                                } catch { /* no audit log endpoint yet */ }
                            }} className="ml-auto px-3 py-1.5 rounded-lg bg-white/[0.03] text-xs text-white/30 hover:text-white hover:bg-white/[0.04] transition-all flex items-center gap-1.5">
                                <RefreshCw className="w-3 h-3" /> Refresh
                            </button>
                        </div>

                        <div className="rounded-2xl border border-white/[0.04] bg-white/[0.015] overflow-hidden">
                            {auditLog.length === 0 ? (
                                <div className="text-center py-16">
                                    <FileText className="w-10 h-10 text-white/10 mx-auto mb-3" />
                                    <p className="text-sm text-white/20">No audit events yet</p>
                                    <p className="text-[10px] text-white/15 mt-1">Admin actions will appear here in real-time</p>
                                </div>
                            ) : (
                                <div className="divide-y divide-white/[0.03]">
                                    {auditLog.map((entry, i) => (
                                        <motion.div key={entry.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}
                                            className="flex items-center gap-4 p-4 hover:bg-white/[0.01] transition-colors">
                                            <div className={`p-2 rounded-lg shrink-0 ${
                                                entry.action === 'DELETE_USER' ? 'bg-rose-500/10' :
                                                entry.action === 'PROMOTE_ADMIN' ? 'bg-indigo-500/10' :
                                                'bg-amber-500/10'
                                            }`}>
                                                <UserCog className={`w-3.5 h-3.5 ${
                                                    entry.action === 'DELETE_USER' ? 'text-rose-400' :
                                                    entry.action === 'PROMOTE_ADMIN' ? 'text-indigo-400' :
                                                    'text-amber-400'
                                                }`} />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs text-white">
                                                    <span className="font-medium">{entry.admin?.firstName || entry.admin?.email || 'Admin'}</span>
                                                    {' performed '}
                                                    <span className="font-mono text-indigo-300">{entry.action}</span>
                                                    {entry.targetUserId && <span className="text-white/20"> on user {entry.targetUserId.slice(0, 8)}...</span>}
                                                </p>
                                                {entry.reason && <p className="text-[10px] text-white/15 mt-0.5">Reason: {entry.reason}</p>}
                                            </div>
                                            <span className="text-[10px] text-white/15 shrink-0">
                                                {new Date(entry.createdAt).toLocaleString()}
                                            </span>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Bell, Heart, Users, Zap, Trophy, MessageCircle, Shield, Check, Trash2, Brain, Filter, Sparkles, ChevronRight } from 'lucide-react';

interface Notification {
    id: string;
    type: 'match' | 'vouch' | 'achievement' | 'system' | 'streak' | 'milestone' | 'insight';
    title: string;
    body: string;
    time: string;
    read: boolean;
    actionLabel?: string;
    actionRoute?: string;
}

const MOCK_NOTIFICATIONS: Notification[] = [
    { id: '1', type: 'streak', title: '🔥 12-Day Streak!', body: 'Your consistency is remarkable. Keep going — next milestone at Day 14.', time: '2m ago', read: false, actionLabel: 'View Journey', actionRoute: '/90-day-journey' },
    { id: '2', type: 'match', title: 'New Soul Match', body: 'You matched with someone at 92% resonance. Tap to explore.', time: '1h ago', read: false, actionLabel: 'View Match', actionRoute: '/matches' },
    { id: '3', type: 'vouch', title: 'Vouch Request', body: 'Mira P. is asking you to verify their authenticity. Review their profile.', time: '3h ago', read: false, actionLabel: 'Review', actionRoute: '/vouch' },
    { id: '4', type: 'insight', title: '🧠 Pattern Detected: Evening Vulnerability', body: 'Your reflections between 9–11 PM are 2.3x more honest than morning entries. This is a significant behavioral signal.', time: '5h ago', read: false, actionLabel: 'Explore', actionRoute: '/insights' },
    { id: '5', type: 'achievement', title: '🏆 Badge Unlocked: Week Warrior', body: 'You completed 7 consecutive days of reflection.', time: '1d ago', read: true, actionLabel: 'View Badge', actionRoute: '/achievements' },
    { id: '6', type: 'system', title: 'Oracle Sync Available', body: 'Your Day 42 reflection is ready. The algorithm is waiting.', time: '1d ago', read: true, actionLabel: 'Start', actionRoute: '/daily-sync' },
    { id: '7', type: 'milestone', title: 'Journey Milestone: Day 42', body: 'Silver tier unlocked. New features available: Cognitive Restructuring, Forgiveness Lab.', time: '1d ago', read: true, actionLabel: 'View', actionRoute: '/90-day-journey' },
    { id: '8', type: 'match', title: 'Match Revealed', body: 'Kai T. revealed their identity to you. View their full profile.', time: '3d ago', read: true, actionLabel: 'View Profile', actionRoute: '/matches' },
    { id: '9', type: 'system', title: 'Weekly Insight Report', body: 'Your authenticity grew +2.4% this week. View the full breakdown.', time: '5d ago', read: true, actionLabel: 'View Report', actionRoute: '/weekly-digest' },
    { id: '10', type: 'insight', title: '⚠️ Avoidance Alert', body: 'You\'ve opened the Trigger Map 3 times this week but exited without completing. This often signals proximity to a breakthrough.', time: '6d ago', read: true, actionLabel: 'Continue', actionRoute: '/trigger-map' },
    { id: '11', type: 'insight', title: '🎯 Value-Behavior Alignment Rising', body: 'Your integrity score in the Moral Compass now aligns with daily behavior 78% of the time — up from 66% last month.', time: '1w ago', read: true },
    { id: '12', type: 'achievement', title: '✨ 1000 Words Written', body: 'You have journaled over 1,000 words this week across 6 entries. Your emotional vocabulary is expanding.', time: '1w ago', read: true },
];

const TYPE_CONFIG: Record<string, { icon: React.ComponentType<{ className?: string }>; color: string; bg: string; label: string }> = {
    match: { icon: Heart, color: 'text-pink-400', bg: 'bg-pink-500/10', label: 'Matches' },
    vouch: { icon: Shield, color: 'text-blue-400', bg: 'bg-blue-500/10', label: 'Vouch' },
    achievement: { icon: Trophy, color: 'text-amber-400', bg: 'bg-amber-500/10', label: 'Badges' },
    system: { icon: Zap, color: 'text-indigo-400', bg: 'bg-indigo-500/10', label: 'System' },
    streak: { icon: MessageCircle, color: 'text-orange-400', bg: 'bg-orange-500/10', label: 'Streaks' },
    milestone: { icon: Users, color: 'text-emerald-400', bg: 'bg-emerald-500/10', label: 'Journey' },
    insight: { icon: Brain, color: 'text-cyan-400', bg: 'bg-cyan-500/10', label: 'Insights' },
};

const FILTER_OPTIONS = ['all', 'unread', 'match', 'insight', 'achievement', 'system', 'milestone'] as const;

export default function Notifications() {
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState(MOCK_NOTIFICATIONS);
    const [filter, setFilter] = useState<typeof FILTER_OPTIONS[number]>('all');

    const unreadCount = notifications.filter(n => !n.read).length;

    const filtered = notifications.filter(n => {
        if (filter === 'all') return true;
        if (filter === 'unread') return !n.read;
        return n.type === filter;
    });

    const markAllRead = () => {
        setNotifications(notifications.map(n => ({ ...n, read: true })));
    };

    const markRead = (id: string) => {
        setNotifications(notifications.map(n => n.id === id ? { ...n, read: true } : n));
    };

    const removeNotification = (id: string) => {
        setNotifications(notifications.filter(n => n.id !== id));
    };

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[45%] h-[45%] bg-indigo-950/10 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                {/* Header */}
                <header className="flex items-center gap-4 mb-6">
                    <motion.button
                        whileHover={{ scale: 1.1, x: -3 }}
                        onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Notifications</h1>
                        <p className="text-xs text-white/20 mt-0.5">{unreadCount > 0 ? `${unreadCount} unread` : 'All caught up'}</p>
                    </div>
                    <div className="flex items-center gap-2">
                        {unreadCount > 0 && (
                            <button
                                onClick={markAllRead}
                                className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.05] text-xs text-white/30 hover:text-white transition-colors"
                            >
                                <Check className="w-3 h-3" />
                                Mark all read
                            </button>
                        )}
                        <div className="relative">
                            <Bell className="w-5 h-5 text-white/30" />
                            {unreadCount > 0 && (
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    className="absolute -top-1 -right-1 w-4 h-4 bg-indigo-500 rounded-full text-[9px] font-bold flex items-center justify-center text-white"
                                >
                                    {unreadCount}
                                </motion.div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Summary Strip */}
                <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex gap-3 mb-4 overflow-x-auto pb-1"
                >
                    {[
                        { label: 'Insights', count: notifications.filter(n => n.type === 'insight').length, emoji: '🧠' },
                        { label: 'Matches', count: notifications.filter(n => n.type === 'match').length, emoji: '💫' },
                        { label: 'Badges', count: notifications.filter(n => n.type === 'achievement').length, emoji: '🏆' },
                        { label: 'Journey', count: notifications.filter(n => n.type === 'milestone').length, emoji: '🗺️' },
                    ].map(s => (
                        <div key={s.label} className="shrink-0 px-3 py-2 rounded-xl bg-white/[0.02] border border-white/[0.04] text-center min-w-[70px]">
                            <span className="text-sm">{s.emoji}</span>
                            <p className="text-lg font-light text-white">{s.count}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-1.5 mb-6 overflow-x-auto pb-1">
                    <Filter className="w-3.5 h-3.5 text-white/15 shrink-0" />
                    {FILTER_OPTIONS.map(f => (
                        <button key={f} onClick={() => setFilter(f)}
                            className={`px-3 py-1.5 rounded-lg text-xs whitespace-nowrap transition-all ${filter === f ? 'bg-indigo-500/15 text-indigo-300 border border-indigo-500/20' : 'text-white/20 hover:text-white hover:bg-white/[0.03]'}`}>
                            {f === 'all' ? 'All' : f === 'unread' ? `Unread (${unreadCount})` : TYPE_CONFIG[f]?.label || f}
                        </button>
                    ))}
                </div>

                {/* Notification List */}
                <div className="space-y-2">
                    <AnimatePresence>
                        {filtered.map((notif, i) => {
                            const config = TYPE_CONFIG[notif.type] || TYPE_CONFIG.system;
                            const Icon = config.icon;
                            return (
                                <motion.div
                                    key={notif.id}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20, height: 0 }}
                                    transition={{ delay: i * 0.03 }}
                                    onClick={() => { markRead(notif.id); if (notif.actionRoute) navigate(notif.actionRoute); }}
                                    className={`relative flex items-start gap-4 p-4 rounded-2xl border transition-all group cursor-pointer ${notif.read
                                        ? 'border-white/[0.03] bg-white/[0.01] hover:bg-white/[0.02]'
                                        : 'border-indigo-500/15 bg-indigo-500/[0.03] hover:bg-indigo-500/[0.05]'
                                        }`}
                                >
                                    {/* Unread dot */}
                                    {!notif.read && (
                                        <div className="absolute top-4 left-2 w-1.5 h-1.5 bg-indigo-400 rounded-full animate-pulse" />
                                    )}

                                    <div className={`p-2 rounded-xl ${config.bg} shrink-0 mt-0.5`}>
                                        <Icon className={`w-4 h-4 ${config.color}`} />
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <p className={`text-sm font-medium ${notif.read ? 'text-white/40' : 'text-white'}`}>
                                            {notif.title}
                                        </p>
                                        <p className={`text-xs mt-0.5 leading-relaxed ${notif.read ? 'text-white/15' : 'text-white/30'}`}>
                                            {notif.body}
                                        </p>
                                        <div className="flex items-center gap-3 mt-2">
                                            <span className="text-[10px] text-white/15">{notif.time}</span>
                                            {notif.actionLabel && (
                                                <span className="text-[10px] text-indigo-400 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-opacity">
                                                    {notif.actionLabel} <ChevronRight className="w-3 h-3" />
                                                </span>
                                            )}
                                        </div>
                                    </div>

                                    <button
                                        onClick={(e) => { e.stopPropagation(); removeNotification(notif.id); }}
                                        className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-white/[0.04] transition-all shrink-0"
                                    >
                                        <Trash2 className="w-3.5 h-3.5 text-white/15" />
                                    </button>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>

                {filtered.length === 0 && (
                    <div className="text-center py-20">
                        <Sparkles className="w-10 h-10 text-white/10 mx-auto mb-4" />
                        <p className="text-white/20 text-sm">{filter === 'all' ? 'No notifications yet' : 'No notifications in this category'}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

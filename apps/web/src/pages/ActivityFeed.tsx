import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    ArrowLeft, Sparkles, Heart, TrendingUp, Shield, Eye, MessageCircle,
    ChevronRight, ThumbsUp, Bookmark, Share2, Filter, Bell, Zap
} from 'lucide-react';

interface FeedItem {
    id: string;
    type: 'milestone' | 'insight' | 'connection' | 'community' | 'challenge';
    avatar: string;
    user?: string;
    title: string;
    body: string;
    time: string;
    action?: { label: string; route: string };
    likes: number;
    saved: boolean;
}

const FEED: FeedItem[] = [
    {
        id: 'f1', type: 'insight', avatar: '🧠', title: 'Mirror AI Insight',
        body: 'Users who engage with Shadow Work before journaling produce 40% deeper reflections. You might benefit from this sequence in your Daily Ritual.',
        time: '12m ago', action: { label: 'Update Ritual', route: '/daily-ritual' }, likes: 42, saved: false,
    },
    {
        id: 'f2', type: 'connection', avatar: '💕', user: 'Sarah K.',
        title: 'Connection Deepened',
        body: 'Your connection with Sarah K. moved from Deep to Soul-Level this week. Your vulnerability reciprocity reached 95% — rare and beautiful.',
        time: '2h ago', action: { label: 'View Connection', route: '/connection-depth' }, likes: 18, saved: true,
    },
    {
        id: 'f3', type: 'community', avatar: '🌍',
        title: 'Community Milestone',
        body: '10,000 users have now completed the Moral Compass. The most common leading value globally: Authenticity (34%), followed by Accountability (22%).',
        time: '5h ago', action: { label: 'Take Compass', route: '/moral-compass' }, likes: 156, saved: false,
    },
    {
        id: 'f4', type: 'milestone', avatar: '🏆', user: 'You',
        title: 'Personal Milestone: 50 Reflections',
        body: 'You\'ve written 50 reflections in your Truth Journal. Your average depth has increased from 42 words to 147 words. That\'s not just quantity — it\'s courage.',
        time: '1d ago', action: { label: 'View Journal', route: '/truth-journal' }, likes: 7, saved: false,
    },
    {
        id: 'f5', type: 'challenge', avatar: '⚡',
        title: 'Weekly Growth Challenge',
        body: 'This week\'s challenge: Complete 3 tools you\'ve never used before. Currently explored: 42/67 tools. Can you reach 45?',
        time: '1d ago', action: { label: 'Explore', route: '/explore' }, likes: 89, saved: false,
    },
    {
        id: 'f6', type: 'insight', avatar: '🪞',
        title: 'Behavioral Pattern Update',
        body: 'Your consistency score has been stable at 82% for 2 weeks. Mirror suggests trying the Cognitive Restructuring tool to identify potential blind spots holding you at this plateau.',
        time: '2d ago', action: { label: 'Try It', route: '/cognitive-restructuring' }, likes: 33, saved: false,
    },
    {
        id: 'f7', type: 'community', avatar: '🤝',
        title: 'Anonymous Shared Insight',
        body: '"I realized that my need to control outcomes is just fear wearing a productivity mask." — A user with 89% behavioral alignment with you.',
        time: '3d ago', likes: 214, saved: true,
    },
    {
        id: 'f8', type: 'connection', avatar: '✨', user: 'Leila M.',
        title: 'New Match Insight',
        body: 'Your moral compass alignment with Leila M. increased to 88% after this week\'s dilemma responses. You both value accountability and authenticity above all else.',
        time: '3d ago', action: { label: 'View Match', route: '/match-profile' }, likes: 12, saved: false,
    },
];

const TYPE_ICONS: Record<string, React.ReactNode> = {
    milestone: <TrendingUp className="w-3.5 h-3.5 text-amber-400" />,
    insight: <Sparkles className="w-3.5 h-3.5 text-cyan-400" />,
    connection: <Heart className="w-3.5 h-3.5 text-pink-400" />,
    community: <Shield className="w-3.5 h-3.5 text-emerald-400" />,
    challenge: <Eye className="w-3.5 h-3.5 text-purple-400" />,
};

const TYPE_BORDERS: Record<string, string> = {
    milestone: 'border-amber-500/10',
    insight: 'border-cyan-500/10',
    connection: 'border-pink-500/10',
    community: 'border-emerald-500/10',
    challenge: 'border-purple-500/10',
};

const TYPE_LABELS: Record<string, { label: string; color: string }> = {
    milestone: { label: 'Milestone', color: 'text-amber-400 bg-amber-500/10' },
    insight: { label: 'AI Insight', color: 'text-cyan-400 bg-cyan-500/10' },
    connection: { label: 'Connection', color: 'text-pink-400 bg-pink-500/10' },
    community: { label: 'Community', color: 'text-emerald-400 bg-emerald-500/10' },
    challenge: { label: 'Challenge', color: 'text-purple-400 bg-purple-500/10' },
};

const FILTER_TABS = ['All', 'Insights', 'Connections', 'Community', 'Milestones', 'Challenges'] as const;

export default function ActivityFeed() {
    const navigate = useNavigate();
    const [activeFilter, setActiveFilter] = useState(0);
    const [feedState, setFeedState] = useState(FEED);

    const toggleSaved = (id: string) => {
        setFeedState(prev => prev.map(item =>
            item.id === id ? { ...item, saved: !item.saved } : item
        ));
    };

    const toggleLike = (id: string) => {
        setFeedState(prev => prev.map(item =>
            item.id === id ? { ...item, likes: item.likes + 1 } : item
        ));
    };

    const filteredFeed = activeFilter === 0
        ? feedState
        : feedState.filter(item => {
            const filterMap: Record<number, string> = { 1: 'insight', 2: 'connection', 3: 'community', 4: 'milestone', 5: 'challenge' };
            return item.type === filterMap[activeFilter];
        });

    const stats = {
        total: feedState.length,
        unread: 3,
        connections: feedState.filter(i => i.type === 'connection').length,
        insights: feedState.filter(i => i.type === 'insight').length,
    };

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-emerald-950/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-15%] right-[-10%] w-[40%] h-[40%] bg-indigo-950/10 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Activity Feed</h1>
                        <p className="text-xs text-white/20 mt-0.5">Your growth, connections, and community — in real time</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <motion.button whileHover={{ scale: 1.1 }}
                            className="relative p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                            <Bell className="w-4 h-4 text-white/30" />
                            {stats.unread > 0 && (
                                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-indigo-500 text-[8px] text-white flex items-center justify-center font-bold">
                                    {stats.unread}
                                </span>
                            )}
                        </motion.button>
                        <MessageCircle className="w-5 h-5 text-emerald-400/40" />
                    </div>
                </header>

                {/* Stats Summary */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { label: 'Total', value: String(stats.total), accent: 'text-white' },
                        { label: 'Unread', value: String(stats.unread), accent: 'text-indigo-400' },
                        { label: 'Connections', value: String(stats.connections), accent: 'text-pink-400' },
                        { label: 'AI Insights', value: String(stats.insights), accent: 'text-cyan-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <p className={`text-lg font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Filter Tabs */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
                    className="flex gap-2 mb-6 overflow-x-auto pb-1">
                    {FILTER_TABS.map((tab, i) => (
                        <button key={tab}
                            onClick={() => setActiveFilter(i)}
                            className={`shrink-0 px-3 py-1.5 rounded-lg text-[10px] font-medium transition-all flex items-center gap-1.5 ${activeFilter === i
                                    ? 'bg-indigo-500/15 border border-indigo-500/25 text-indigo-300'
                                    : 'bg-white/[0.02] border border-white/[0.04] text-white/20 hover:text-white hover:bg-white/[0.03]'
                                }`}
                        >
                            {i === 0 && <Filter className="w-2.5 h-2.5" />}
                            {tab}
                        </button>
                    ))}
                </motion.div>

                {/* Feed */}
                <AnimatePresence mode="wait">
                    <motion.div key={activeFilter} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}
                        className="space-y-3">
                        {filteredFeed.map((item, i) => {
                            const typeLabel = TYPE_LABELS[item.type];
                            return (
                                <motion.div key={item.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.04 }}
                                    className={`rounded-2xl border bg-white/[0.015] p-5 hover:bg-white/[0.025] transition-all ${TYPE_BORDERS[item.type] || 'border-white/[0.04]'}`}
                                >
                                    <div className="flex items-start gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-white/[0.03] border border-white/[0.04] flex items-center justify-center text-lg shrink-0">
                                            {item.avatar}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                {TYPE_ICONS[item.type]}
                                                <span className="text-xs font-medium text-white">{item.title}</span>
                                                <span className={`ml-auto px-1.5 py-0.5 rounded-md text-[8px] font-bold uppercase tracking-wider ${typeLabel.color}`}>
                                                    {typeLabel.label}
                                                </span>
                                            </div>
                                            <p className="text-[11px] text-white/30 leading-relaxed">{item.body}</p>

                                            {/* Action row */}
                                            <div className="flex items-center justify-between mt-3 pt-2 border-t border-white/[0.03]">
                                                <div className="flex items-center gap-3">
                                                    <span className="text-[10px] text-white/15">{item.time}</span>
                                                    <button onClick={() => toggleLike(item.id)}
                                                        className="flex items-center gap-1 text-[10px] text-white/15 hover:text-pink-400 transition-colors">
                                                        <ThumbsUp className="w-3 h-3" /> {item.likes}
                                                    </button>
                                                    <button onClick={() => toggleSaved(item.id)}
                                                        className={`flex items-center gap-1 text-[10px] transition-colors ${item.saved ? 'text-amber-400' : 'text-white/15 hover:text-amber-400'}`}>
                                                        <Bookmark className={`w-3 h-3 ${item.saved ? 'fill-current' : ''}`} />
                                                        {item.saved ? 'Saved' : 'Save'}
                                                    </button>
                                                    <button className="flex items-center gap-1 text-[10px] text-white/15 hover:text-indigo-400 transition-colors">
                                                        <Share2 className="w-3 h-3" />
                                                    </button>
                                                </div>
                                                {item.action && (
                                                    <motion.button
                                                        whileHover={{ x: 2 }}
                                                        onClick={() => navigate(item.action!.route)}
                                                        className="flex items-center gap-1 text-[10px] text-indigo-400 hover:text-indigo-300 transition-colors font-medium"
                                                    >
                                                        {item.action.label} <ChevronRight className="w-3 h-3" />
                                                    </motion.button>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </motion.div>
                </AnimatePresence>

                {/* Weekly Engagement */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                    className="mt-8 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-4">
                        <Zap className="w-3.5 h-3.5 text-amber-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">This Week's Engagement</span>
                    </div>
                    <div className="flex items-end gap-1 h-16">
                        {[45, 62, 38, 78, 55, 90, 72].map((v, i) => (
                            <motion.div key={i}
                                initial={{ height: 0 }}
                                animate={{ height: `${v}%` }}
                                transition={{ duration: 0.8, delay: 0.5 + i * 0.05 }}
                                className={`flex-1 rounded-t-md ${i === 5 ? 'bg-gradient-to-t from-indigo-500/50 to-indigo-400/20' : 'bg-gradient-to-t from-white/10 to-white/5'}`}
                            />
                        ))}
                    </div>
                    <div className="grid grid-cols-7 mt-1.5">
                        {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => (
                            <span key={i} className="text-center text-[8px] text-white/10">{d}</span>
                        ))}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

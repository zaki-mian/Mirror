import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, MessageCircle, Users, Bookmark, BookmarkCheck, Share2, Sparkles, TrendingUp, Zap, Filter } from 'lucide-react';

interface Reflection {
    id: string;
    soul: string;
    day: number;
    tier: string;
    content: string;
    topic: string;
    likes: number;
    replies: number;
    timeAgo: string;
    liked: boolean;
    saved: boolean;
}

const REFLECTIONS: Reflection[] = [
    { id: '1', soul: 'Soul #2847', day: 34, tier: 'GOLD', content: 'Today I realized that my desire to "help everyone" isn\'t kindness — it\'s control wearing a mask. I want to feel needed because being needed feels like being loved. But being needed and being loved are not the same thing.', topic: 'Self-Discovery', likes: 47, replies: 12, timeAgo: '2h', liked: false, saved: false },
    { id: '2', soul: 'Soul #1193', day: 67, tier: 'DIAMOND', content: 'I used to think vulnerability was weakness. 67 days in, I know it\'s the hardest thing a human being can do. Showing someone your unedited self — without filters, without performing — is an act of radical courage.', topic: 'Vulnerability', likes: 134, replies: 28, timeAgo: '5h', liked: false, saved: false },
    { id: '3', soul: 'Soul #5502', day: 12, tier: 'SILVER', content: 'The Philosophy Garden asked me: "What is one thing you know intellectually but refuse to accept emotionally?" My answer scared me. I know I deserve love, but I don\'t feel it.', topic: 'Philosophy', likes: 89, replies: 19, timeAgo: '8h', liked: false, saved: false },
    { id: '4', soul: 'Soul #7734', day: 45, tier: 'GOLD', content: 'I haven\'t felt lonely in 3 weeks. Not because I\'m surrounded by people — I live alone. But because Mirror taught me that loneliness isn\'t the absence of people. It\'s the absence of being understood.', topic: 'Loneliness', likes: 212, replies: 45, timeAgo: '1d', liked: false, saved: false },
    { id: '5', soul: 'Soul #3318', day: 23, tier: 'SILVER', content: 'Shadow Work entry: I finally named my shadow. It\'s the part of me that performs intelligence to avoid being seen as ordinary. I\'d rather be impressive than honest. And naming it didn\'t make it go away — but it made it smaller.', topic: 'Shadow Work', likes: 76, replies: 14, timeAgo: '1d', liked: false, saved: false },
    { id: '6', soul: 'Soul #9201', day: 88, tier: 'DIAMOND', content: 'Day 88. Two days left. I started this journey skeptical. I leave it transformed — not into a different person, but into the person I always was underneath the performance.', topic: 'Transformation', likes: 342, replies: 67, timeAgo: '2d', liked: false, saved: false },
];

const TC: Record<string, string> = {
    'Self-Discovery': 'text-indigo-400 bg-indigo-500/10',
    'Vulnerability': 'text-pink-400 bg-pink-500/10',
    'Philosophy': 'text-emerald-400 bg-emerald-500/10',
    'Loneliness': 'text-blue-400 bg-blue-500/10',
    'Shadow Work': 'text-purple-400 bg-purple-500/10',
    'Transformation': 'text-amber-400 bg-amber-500/10',
};
const TOPICS = Object.keys(TC);

export default function CommunityReflections() {
    const navigate = useNavigate();
    const [reflections, setReflections] = useState(REFLECTIONS);
    const [filter, setFilterTopic] = useState<string>('all');
    const [sort, setSort] = useState<'recent' | 'popular'>('recent');

    const toggleLike = (id: string) => setReflections(r => r.map(x => x.id === id ? { ...x, liked: !x.liked, likes: x.liked ? x.likes - 1 : x.likes + 1 } : x));
    const toggleSave = (id: string) => setReflections(r => r.map(x => x.id === id ? { ...x, saved: !x.saved } : x));

    const totalLikes = reflections.reduce((s, r) => s + r.likes, 0);
    const totalReplies = reflections.reduce((s, r) => s + r.replies, 0);
    const savedCount = reflections.filter(r => r.saved).length;

    let displayed = filter === 'all' ? reflections : reflections.filter(r => r.topic === filter);
    if (sort === 'popular') displayed = [...displayed].sort((a, b) => b.likes - a.likes);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-950/12 rounded-full blur-[160px]" />
            </div>
            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Community Reflections</h1>
                        <p className="text-xs text-white/20 mt-0.5">Anonymous wisdom from fellow souls</p>
                    </div>
                    <Users className="w-6 h-6 text-blue-400/40" />
                </header>

                {/* Stats */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: Users, label: 'Active Souls', value: '12.4k', accent: 'text-blue-400' },
                        { icon: Heart, label: 'Total Hearts', value: String(totalLikes), accent: 'text-pink-400' },
                        { icon: MessageCircle, label: 'Replies', value: String(totalReplies), accent: 'text-indigo-400' },
                        { icon: Bookmark, label: 'Saved', value: String(savedCount), accent: 'text-amber-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Topic Distribution */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-5 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold mb-3">Topic Breakdown</p>
                    <div className="flex gap-1 h-3 rounded-full overflow-hidden">
                        {TOPICS.map((t, i) => {
                            const count = REFLECTIONS.filter(r => r.topic === t).length;
                            return <motion.div key={t} initial={{ width: 0 }} animate={{ width: `${(count / REFLECTIONS.length) * 100}%` }}
                                transition={{ duration: 0.8, delay: i * 0.1 }}
                                className={`h-full ${['bg-indigo-500/30', 'bg-pink-500/30', 'bg-emerald-500/30', 'bg-blue-500/30', 'bg-purple-500/30', 'bg-amber-500/30'][i]}`} />;
                        })}
                    </div>
                    <div className="flex gap-3 mt-2 flex-wrap">
                        {TOPICS.map((t, i) => <span key={t} className={`text-[9px] ${['text-indigo-400', 'text-pink-400', 'text-emerald-400', 'text-blue-400', 'text-purple-400', 'text-amber-400'][i]}`}>{t}</span>)}
                    </div>
                </motion.div>

                {/* Filters */}
                <div className="flex items-center gap-2 mb-5 overflow-x-auto">
                    <Filter className="w-3.5 h-3.5 text-white/15 shrink-0" />
                    {[{ key: 'all', label: 'All' }, ...TOPICS.map(t => ({ key: t, label: t }))].map(f => (
                        <button key={f.key} onClick={() => setFilterTopic(f.key)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.15em] whitespace-nowrap transition-all ${filter === f.key ? 'bg-white/[0.05] text-white' : 'bg-white/[0.02] text-white/20'}`}>
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* Sort */}
                <div className="flex gap-2 mb-5">
                    {(['recent', 'popular'] as const).map(s => (
                        <button key={s} onClick={() => setSort(s)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-medium transition-all flex items-center gap-1 ${sort === s ? 'bg-white/[0.05] text-white' : 'bg-white/[0.02] text-white/20'}`}>
                            {s === 'recent' ? <Sparkles className="w-3 h-3" /> : <TrendingUp className="w-3 h-3" />}
                            {s === 'recent' ? 'Recent' : 'Most Loved'}
                        </button>
                    ))}
                </div>

                {/* Feed */}
                <div className="space-y-4">
                    <AnimatePresence mode="popLayout">
                        {displayed.map((ref, i) => (
                            <motion.div key={ref.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: 0.05 + i * 0.04 }}
                                className={`rounded-2xl border p-6 ${ref.saved ? 'border-amber-500/15 bg-amber-500/[0.01]' : 'border-white/[0.04] bg-white/[0.015]'}`}>
                                <div className="flex items-center gap-3 mb-4">
                                    <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-white/[0.04] flex items-center justify-center">
                                        <Sparkles className="w-3.5 h-3.5 text-white/30" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm text-white font-medium">{ref.soul}</span>
                                            <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-white/20">Day {ref.day}</span>
                                            <span className={`text-[8px] font-bold uppercase px-1.5 py-0.5 rounded ${ref.tier === 'DIAMOND' ? 'text-cyan-400 bg-cyan-500/10' : ref.tier === 'GOLD' ? 'text-amber-400 bg-amber-500/10' : 'text-white/30 bg-white/[0.03]'}`}>{ref.tier}</span>
                                        </div>
                                        <span className="text-[10px] text-white/15">{ref.timeAgo} ago</span>
                                    </div>
                                    <span className={`text-[9px] px-2 py-0.5 rounded font-bold ${TC[ref.topic] || 'text-white/30 bg-white/[0.03]'}`}>{ref.topic}</span>
                                </div>
                                <p className="text-sm text-white/40 leading-relaxed mb-4">{ref.content}</p>
                                <div className="flex items-center gap-4 pt-3 border-t border-white/[0.04]">
                                    <button onClick={() => toggleLike(ref.id)}
                                        className={`flex items-center gap-1.5 text-xs transition-colors ${ref.liked ? 'text-pink-400' : 'text-white/15 hover:text-white/30'}`}>
                                        <Heart className={`w-3.5 h-3.5 ${ref.liked ? 'fill-pink-400' : ''}`} /> {ref.likes}
                                    </button>
                                    <button className="flex items-center gap-1.5 text-xs text-white/15 hover:text-white/30 transition-colors">
                                        <MessageCircle className="w-3.5 h-3.5" /> {ref.replies}
                                    </button>
                                    <button onClick={() => toggleSave(ref.id)}
                                        className={`flex items-center gap-1.5 text-xs transition-colors ${ref.saved ? 'text-amber-400' : 'text-white/15 hover:text-white/30'}`}>
                                        {ref.saved ? <BookmarkCheck className="w-3.5 h-3.5" /> : <Bookmark className="w-3.5 h-3.5" />}
                                        {ref.saved ? 'Saved' : 'Save'}
                                    </button>
                                    <button className="flex items-center gap-1.5 text-xs text-white/15 hover:text-white/30 transition-colors ml-auto">
                                        <Share2 className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {/* Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <Zap className="w-3.5 h-3.5 text-blue-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Community Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        <span className="text-blue-300 font-medium">94% of souls report feeling less alone</span> after reading community reflections.
                        The most resonant posts aren't the polished ones — they're the honest ones.
                        Your pain is not unique, but it is <span className="text-white font-medium">valid</span>.
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

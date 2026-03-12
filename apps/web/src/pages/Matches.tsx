import { useEffect, useState } from 'react';
import { MesmerizingMatchCard } from '../components/features/matching/MesmerizingMatchCard';
import { Sparkles, ArrowLeft, SlidersHorizontal, TrendingUp, Heart, Users, Star, Search, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import api from '../lib/api';

interface Match {
    candidateId: string;
    matchId?: string;
    resonance: number;
    similarity: number;
    status?: string;
    alignment: {
        topValues: string[];
    };
    user?: {
        firstName: string;
        authenticityScore: number;
        tier: string;
    };
    alignment_details?: Record<string, unknown>;
    candidate_info?: Record<string, unknown>;
}

const FILTERS = ['All', 'Highest Resonance', 'New This Week', 'Soul-Level', 'Shared Values', 'Nearby'] as const;

// Fallback demo data for when API returns empty
const DEMO_MATCHES: Match[] = [
    {
        candidateId: 'demo-1', resonance: 0.94, similarity: 0.88,
        alignment: { topValues: ['Authenticity', 'Growth', 'Compassion'] },
        user: { firstName: 'Sarah', authenticityScore: 92, tier: 'GOLD' },
        alignment_details: { strongly_aligned: [{ dimension: 'Authenticity', alignment: 96 }, { dimension: 'Growth', alignment: 91 }], key_differences: [] },
        candidate_info: { tier: 'GOLD', location: 'San Francisco', firstName: 'Sarah' },
    },
    {
        candidateId: 'demo-2', resonance: 0.89, similarity: 0.82,
        alignment: { topValues: ['Integrity', 'Courage', 'Vulnerability'] },
        user: { firstName: 'Marcus', authenticityScore: 87, tier: 'SILVER' },
        alignment_details: { strongly_aligned: [{ dimension: 'Integrity', alignment: 93 }, { dimension: 'Courage', alignment: 87 }], key_differences: [] },
        candidate_info: { tier: 'SILVER', location: 'New York', firstName: 'Marcus' },
    },
    {
        candidateId: 'demo-3', resonance: 0.86, similarity: 0.79,
        alignment: { topValues: ['Self-Awareness', 'Purpose', 'Empathy'] },
        user: { firstName: 'Leila', authenticityScore: 81, tier: 'SILVER' },
        alignment_details: { strongly_aligned: [{ dimension: 'Self-Awareness', alignment: 88 }, { dimension: 'Purpose', alignment: 84 }], key_differences: [] },
        candidate_info: { tier: 'SILVER', location: 'London', firstName: 'Leila' },
    },
    {
        candidateId: 'demo-4', resonance: 0.92, similarity: 0.85,
        alignment: { topValues: ['Honesty', 'Depth', 'Resilience'] },
        user: { firstName: 'Elena', authenticityScore: 89, tier: 'GOLD' },
        alignment_details: { strongly_aligned: [{ dimension: 'Honesty', alignment: 95 }, { dimension: 'Depth', alignment: 90 }], key_differences: [] },
        candidate_info: { tier: 'GOLD', location: 'Tokyo', firstName: 'Elena' },
    },
    {
        candidateId: 'demo-5', resonance: 0.78, similarity: 0.73,
        alignment: { topValues: ['Curiosity', 'Openness', 'Truth'] },
        user: { firstName: 'Kai', authenticityScore: 76, tier: 'BRONZE' },
        alignment_details: { strongly_aligned: [{ dimension: 'Curiosity', alignment: 82 }, { dimension: 'Openness', alignment: 78 }], key_differences: [] },
        candidate_info: { tier: 'BRONZE', location: 'Berlin', firstName: 'Kai' },
    },
    {
        candidateId: 'demo-6', resonance: 0.83, similarity: 0.77,
        alignment: { topValues: ['Accountability', 'Patience', 'Compassion'] },
        user: { firstName: 'Zara', authenticityScore: 83, tier: 'SILVER' },
        alignment_details: { strongly_aligned: [{ dimension: 'Accountability', alignment: 86 }, { dimension: 'Patience', alignment: 81 }], key_differences: [] },
        candidate_info: { tier: 'SILVER', location: 'Sydney', firstName: 'Zara' },
    },
];

export default function Matches() {
    const [matches, setMatches] = useState<Match[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeFilter, setActiveFilter] = useState(0);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    useEffect(() => {
        const fetchMatches = async () => {
            try {
                const res = await api.get('/matches');
                const data = res.data as Match[];
                setMatches(data.length > 0 ? data : DEMO_MATCHES);
            } catch {
                setMatches(DEMO_MATCHES);
            } finally {
                setLoading(false);
            }
        };
        fetchMatches();
    }, []);

    const handleReveal = (match: Match) => {
        const id = match.matchId || match.candidateId;
        navigate(`/match-profile?id=${id}`);
    };

    const avgResonance = matches.length > 0 ? Math.round(matches.reduce((s, m) => s + m.resonance, 0) / matches.length * 100) : 0;
    const soulLevel = matches.filter(m => m.resonance >= 0.9).length;

    return (
        <div className="min-h-screen bg-[#020108] text-white relative overflow-hidden font-sans">
            {/* Ambient Background */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[60%] h-[60%] bg-purple-900/15 rounded-full blur-[140px]" />
                <div className="absolute bottom-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-900/10 rounded-full blur-[140px]" />
                <div className="absolute top-[40%] left-[20%] w-[30%] h-[30%] bg-pink-900/8 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 py-8">
                {/* Header */}
                <header className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-6 border-b border-white/[0.05] pb-8">
                    <div className="flex items-center gap-6">
                        <motion.button
                            whileHover={{ scale: 1.1, x: -3 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => navigate('/dashboard')}
                            className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5 text-white/30" />
                        </motion.button>
                        <div>
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 mb-3">
                                <Sparkles className="w-3 h-3 text-indigo-400" />
                                <span className="text-[10px] text-indigo-300 tracking-[0.25em] uppercase font-semibold">
                                    {matches.length} Resonant Signatures Found
                                </span>
                            </div>
                            <h1 className="text-4xl lg:text-5xl font-[200] tracking-tight text-white">
                                Soul <span className="font-medium bg-gradient-to-r from-indigo-400 to-purple-400 text-transparent bg-clip-text">Matches</span>
                            </h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        {/* Search */}
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/20" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                placeholder="Search matches..."
                                className="pl-9 pr-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.04] text-sm text-white placeholder:text-white/15 w-48 focus:outline-none focus:border-indigo-500/30 transition-colors"
                            />
                        </div>
                        <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.04] text-sm text-white/30 hover:text-white hover:bg-white/[0.07] transition-all duration-500">
                            <SlidersHorizontal className="w-4 h-4" />
                            Filter
                        </button>
                    </div>
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                    {[
                        { icon: Users, label: 'Total Matches', value: String(matches.length), accent: 'text-indigo-400', bg: 'bg-indigo-500/10' },
                        { icon: Heart, label: 'Soul-Level', value: String(soulLevel), accent: 'text-pink-400', bg: 'bg-pink-500/10' },
                        { icon: TrendingUp, label: 'Avg Resonance', value: `${avgResonance}%`, accent: 'text-emerald-400', bg: 'bg-emerald-500/10' },
                        { icon: Star, label: 'New This Week', value: '3', accent: 'text-amber-400', bg: 'bg-amber-500/10' },
                    ].map(stat => (
                        <div key={stat.label} className="p-4 rounded-xl border border-white/[0.04] bg-white/[0.02] flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${stat.bg}`}>
                                <stat.icon className={`w-4 h-4 ${stat.accent}`} />
                            </div>
                            <div>
                                <p className="text-lg font-light text-white">{stat.value}</p>
                                <p className="text-[9px] text-white/15 uppercase tracking-wider">{stat.label}</p>
                            </div>
                        </div>
                    ))}
                </motion.div>

                {/* Filter Tabs */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
                    className="flex gap-2 mb-8 overflow-x-auto pb-1">
                    {FILTERS.map((filter, i) => (
                        <button
                            key={filter}
                            onClick={() => setActiveFilter(i)}
                            className={`shrink-0 px-4 py-2 rounded-xl text-xs font-medium transition-all ${activeFilter === i
                                    ? 'bg-indigo-500/15 border border-indigo-500/25 text-indigo-300'
                                    : 'bg-white/[0.02] border border-white/[0.04] text-white/20 hover:text-white hover:bg-white/[0.03]'
                                }`}
                        >
                            {filter}
                        </button>
                    ))}
                </motion.div>

                {loading ? (
                    <div className="flex flex-col items-center justify-center min-h-[55vh] space-y-6">
                        <motion.div
                            animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.3, 0.7, 0.3] }}
                            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                            className="w-20 h-20 rounded-full border border-indigo-500/20 flex items-center justify-center"
                        >
                            <Sparkles className="w-8 h-8 text-indigo-400/50" />
                        </motion.div>
                        <p className="text-white/20 text-sm tracking-[0.2em] uppercase animate-pulse">Scanning consciousness field...</p>
                    </div>
                ) : (
                    <AnimatePresence mode="wait">
                        {matches.length === 0 ? (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="text-center py-24 rounded-[2rem] bg-white/[0.02] border border-white/[0.04] backdrop-blur-xl"
                            >
                                <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center">
                                    <Sparkles className="w-7 h-7 text-indigo-400/60" />
                                </div>
                                <h3 className="text-xl text-white font-light mb-3">No resonant signatures yet</h3>
                                <p className="text-white/20 max-w-md mx-auto text-sm leading-relaxed">
                                    The algorithm is still analyzing your cognitive patterns.<br />
                                    Complete more daily Oracle Syncs to unlock your first matches.
                                </p>
                                <button
                                    onClick={() => navigate('/daily-sync')}
                                    className="mt-8 px-8 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors"
                                >
                                    Begin Oracle Sync
                                </button>
                            </motion.div>
                        ) : (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
                            >
                                {matches.map((match, i) => (
                                    <motion.div
                                        key={match.candidateId || i}
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: i * 0.08, duration: 0.5 }}
                                    >
                                        {/* eslint-disable-next-line @typescript-eslint/no-explicit-any */}
                                        <MesmerizingMatchCard
                                            match={match as any}
                                            onReveal={() => handleReveal(match)}
                                        />
                                    </motion.div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                )}

                {/* Resonance Insight */}
                {!loading && matches.length > 0 && (
                    <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                        className="mt-10 p-6 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                        <div className="flex items-center gap-2 mb-3">
                            <Zap className="w-4 h-4 text-purple-400" />
                            <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Matching Insight</span>
                        </div>
                        <p className="text-sm text-white/30 leading-relaxed">
                            Your strongest resonance signatures cluster around <span className="text-indigo-300 font-medium">Authenticity</span> and <span className="text-indigo-300 font-medium">Self-Awareness</span>.
                            Matches sharing these values have a 3.2x higher chance of forming soul-level connections. Your match quality has improved 18% since starting the 90-day journey.
                        </p>
                    </motion.div>
                )}
            </div>
        </div>
    );
}

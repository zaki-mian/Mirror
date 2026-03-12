import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { ArrowLeft, Heart, Shield, Scale, Eye, TrendingUp, MessageCircle, Sparkles, ChevronRight, Loader2 } from 'lucide-react';
import api from '../lib/api';

interface MatchDimension {
    label: string;
    icon: string;
    yourScore: number;
    theirScore: number;
    compatibility: number;
}

interface MatchDetail {
    id: string;
    resonance: number;
    similarity: number;
    status: string;
    candidate: {
        id: string;
        name: string;
        initial: string;
        tier: string;
        authenticityScore: number;
    };
    me: {
        id: string;
        name: string;
        authenticityScore: number;
    };
    sharedValues: string[];
    dimensions: MatchDimension[];
    avgCompatibility: number;
    createdAt: string;
    revealedAt: string | null;
}

const ICON_MAP: Record<string, React.ReactNode> = {
    'eye': <Eye className="w-4 h-4 text-emerald-400" />,
    'scale': <Scale className="w-4 h-4 text-amber-400" />,
    'trending-up': <TrendingUp className="w-4 h-4 text-cyan-400" />,
    'shield': <Shield className="w-4 h-4 text-indigo-400" />,
    'message-circle': <MessageCircle className="w-4 h-4 text-pink-400" />,
};

const DIMENSION_INSIGHTS: Record<string, string> = {
    'Vulnerability Openness': 'You both engage with difficult prompts at depth. This is the strongest predictor of meaningful connection.',
    'Moral Framework': 'Your ethical frameworks align closely. In conflict, you both tend to own your part rather than deflect.',
    'Growth Trajectory': 'You\'re both in active growth phases. Mirror places you close enough to understand each other\'s struggles without one outpacing the other.',
    'Behavioral Consistency': 'Your behavioral patterns show predictability alignment — essential for building sustained trust over time.',
    'Conflict Style': 'Your approaches to disagreement complement each other, enabling productive resolution rather than avoidance.',
};

const TIER_COLOR: Record<string, string> = {
    DIAMOND: 'text-cyan-300',
    GOLD: 'text-amber-300',
    SILVER: 'text-white/40',
    BRONZE: 'text-orange-400',
};

export default function MatchProfile() {
    const navigate = useNavigate();
    const [searchParams] = useSearchParams();
    const matchId = searchParams.get('id');
    const [match, setMatch] = useState<MatchDetail | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (!matchId) {
            setError('No match ID provided');
            setLoading(false);
            return;
        }

        const fetchMatch = async () => {
            try {
                const res = await api.get(`/matches/${matchId}`);
                setMatch(res.data);
            } catch {
                setError('Could not load match details');
            } finally {
                setLoading(false);
            }
        };
        fetchMatch();
    }, [matchId]);

    if (loading) {
        return (
            <div className="min-h-screen bg-[#020108] flex flex-col items-center justify-center gap-4">
                <motion.div
                    animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-16 h-16 rounded-full border border-pink-500/20 flex items-center justify-center"
                >
                    <Loader2 className="w-7 h-7 text-pink-400/50 animate-spin" />
                </motion.div>
                <span className="text-pink-400/30 text-sm tracking-[0.2em] uppercase animate-pulse">Analyzing resonance...</span>
            </div>
        );
    }

    if (error || !match) {
        return (
            <div className="min-h-screen bg-[#020108] flex flex-col items-center justify-center gap-4">
                <p className="text-white/30 text-sm">{error || 'Match not found'}</p>
                <button onClick={() => navigate('/matches')} className="text-indigo-400 text-sm hover:underline">
                    ← Back to Matches
                </button>
            </div>
        );
    }

    const avgCompatibility = match.avgCompatibility;

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-pink-950/15 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-15%] left-[-10%] w-[40%] h-[40%] bg-indigo-950/10 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/matches')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Match Analysis</h1>
                        <p className="text-xs text-white/20 mt-0.5">Why Mirror connected you — based on behavior, not profiles</p>
                    </div>
                    <Heart className="w-6 h-6 text-pink-400/40" />
                </header>

                {/* Match Card */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-7 mb-6"
                >
                    <div className="flex items-center gap-5">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-pink-500/20 to-purple-500/20 border-2 border-pink-500/30 flex items-center justify-center text-2xl font-light">
                            {match.candidate.initial}
                        </div>
                        <div className="flex-1">
                            <h2 className="text-xl font-light text-white">{match.candidate.name}</h2>
                            <div className="flex items-center gap-2 mt-0.5">
                                <span className={`text-[9px] ${TIER_COLOR[match.candidate.tier] || 'text-white/30'} bg-white/[0.03] border border-white/[0.04] px-1.5 py-0.5 rounded font-bold uppercase tracking-wider`}>
                                    {match.candidate.tier}
                                </span>
                                <span className="text-xs text-white/20">Authenticity: {match.candidate.authenticityScore}%</span>
                            </div>
                        </div>
                        <div className="text-center">
                            <div className="relative w-14 h-14">
                                <svg className="w-full h-full -rotate-90" viewBox="0 0 50 50">
                                    <circle cx="25" cy="25" r="20" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="3" />
                                    <motion.circle
                                        cx="25" cy="25" r="20" fill="none"
                                        stroke="#f472b6" strokeWidth="3" strokeLinecap="round"
                                        strokeDasharray={`${match.resonance * 1.257} ${125.7 - match.resonance * 1.257}`}
                                        initial={{ strokeDasharray: '0 125.7' }}
                                        animate={{ strokeDasharray: `${match.resonance * 1.257} ${125.7 - match.resonance * 1.257}` }}
                                        transition={{ duration: 1.2 }}
                                    />
                                </svg>
                                <span className="absolute inset-0 flex items-center justify-center text-sm font-light text-white">{match.resonance}</span>
                            </div>
                            <span className="text-[9px] text-white/15 block mt-0.5">resonance</span>
                        </div>
                    </div>
                </motion.div>

                {/* Why This Match */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="rounded-2xl border border-pink-500/10 bg-pink-500/[0.02] p-6 mb-6"
                >
                    <div className="flex items-center gap-2 mb-3">
                        <Sparkles className="w-4 h-4 text-pink-400" />
                        <h3 className="text-xs font-bold text-pink-400 uppercase tracking-[0.2em]">Why Mirror Connected You</h3>
                    </div>
                    <p className="text-sm text-white/40 leading-relaxed mb-4">
                        This isn't a "like" based on photos or a bio. Mirror matched you because your <span className="text-white font-medium">behavioral patterns under pressure</span> align with high compatibility.
                        Your moral compass outputs overlap in {match.sharedValues.length} key areas, and your overall compatibility is <span className="text-pink-300 font-medium">{avgCompatibility}%</span>.
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-3">
                        {match.sharedValues.map(v => (
                            <span key={v} className="text-[9px] text-emerald-400 bg-emerald-500/10 border border-emerald-500/15 px-2 py-0.5 rounded capitalize">{v}</span>
                        ))}
                    </div>
                </motion.div>

                {/* Compatibility Dimensions */}
                <div className="space-y-4 mb-6">
                    <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Compatibility Breakdown</h3>
                    {match.dimensions.map((dim, i) => (
                        <motion.div
                            key={dim.label}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15 + i * 0.06 }}
                            className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-5"
                        >
                            <div className="flex items-center gap-3 mb-3">
                                {ICON_MAP[dim.icon] || <Shield className="w-4 h-4 text-white/30" />}
                                <span className="text-sm font-medium text-white flex-1">{dim.label}</span>
                                <span className={`text-sm font-light ${dim.compatibility >= 90 ? 'text-emerald-400' : dim.compatibility >= 80 ? 'text-indigo-400' : 'text-amber-400'}`}>
                                    {dim.compatibility}%
                                </span>
                            </div>

                            {/* Score comparison */}
                            <div className="grid grid-cols-2 gap-3 mb-3">
                                <div>
                                    <span className="text-[9px] text-white/15 uppercase tracking-wider block mb-1">You</span>
                                    <div className="h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${dim.yourScore}%` }}
                                            transition={{ duration: 1, delay: 0.2 + i * 0.05 }}
                                            className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-indigo-400"
                                        />
                                    </div>
                                    <span className="text-[10px] text-white/15 font-mono">{dim.yourScore}</span>
                                </div>
                                <div>
                                    <span className="text-[9px] text-white/15 uppercase tracking-wider block mb-1">{match.candidate.name}</span>
                                    <div className="h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${dim.theirScore}%` }}
                                            transition={{ duration: 1, delay: 0.3 + i * 0.05 }}
                                            className="h-full rounded-full bg-gradient-to-r from-pink-500 to-pink-400"
                                        />
                                    </div>
                                    <span className="text-[10px] text-white/15 font-mono">{dim.theirScore}</span>
                                </div>
                            </div>

                            <p className="text-[10px] text-white/20 leading-relaxed">
                                {DIMENSION_INSIGHTS[dim.label] || 'Compatibility assessed from behavioral response patterns.'}
                            </p>
                        </motion.div>
                    ))}
                </div>

                {/* Overall */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6 mb-6 text-center"
                >
                    <p className="text-xs text-white/20 mb-2">Overall Behavioral Compatibility</p>
                    <p className="text-4xl font-light text-white mb-1">{avgCompatibility}<span className="text-xl text-white/15">%</span></p>
                    <p className="text-[10px] text-emerald-400">
                        {avgCompatibility >= 85 ? 'Exceptional match — top 5%' : avgCompatibility >= 75 ? 'Strong match — top 15%' : 'Good compatibility'}
                    </p>
                </motion.div>

                {/* CTA */}
                <div className="flex gap-3">
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        onClick={() => navigate('/connection-depth')}
                        className="flex-1 py-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium flex items-center justify-center gap-2 hover:bg-indigo-500/15 transition-all duration-500"
                    >
                        Connection Depth <ChevronRight className="w-4 h-4" />
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.02 }}
                        onClick={() => navigate('/trust-score')}
                        className="flex-1 py-3 rounded-xl bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium flex items-center justify-center gap-2 hover:bg-purple-500/15 transition-all duration-500"
                    >
                        Your Trust Score <ChevronRight className="w-4 h-4" />
                    </motion.button>
                </div>
            </div>
        </div>
    );
}

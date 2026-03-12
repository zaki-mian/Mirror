import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Shield, CheckCircle, Clock, ThumbsUp, ThumbsDown, User, ChevronRight } from 'lucide-react';

interface VouchRequest {
    id: string;
    name: string;
    initials: string;
    tier: string;
    mutualConnections: number;
    requestedDaysAgo: number;
    status: 'pending' | 'approved' | 'declined';
    statement: string;
}

const MOCK_VOUCHES: VouchRequest[] = [
    { id: '1', name: 'Mira P.', initials: 'MP', tier: 'GOLD', mutualConnections: 4, requestedDaysAgo: 0, status: 'pending', statement: 'I want to be part of a network that values truth over convenience.' },
    { id: '2', name: 'Ren W.', initials: 'RW', tier: 'SILVER', mutualConnections: 2, requestedDaysAgo: 1, status: 'pending', statement: 'Authenticity isn\'t easy, but it\'s always worth it.' },
    { id: '3', name: 'Luna S.', initials: 'LS', tier: 'DIAMOND', mutualConnections: 7, requestedDaysAgo: 3, status: 'approved', statement: 'In a world of filters, I choose to be real.' },
    { id: '4', name: 'Sage D.', initials: 'SD', tier: 'SILVER', mutualConnections: 1, requestedDaysAgo: 5, status: 'approved', statement: 'Trust is earned one honest day at a time.' },
    { id: '5', name: 'Echo V.', initials: 'EV', tier: 'BRONZE', mutualConnections: 0, requestedDaysAgo: 7, status: 'declined', statement: 'Looking for genuine connections based on shared values.' },
];

export default function Vouch() {
    const navigate = useNavigate();
    const [vouches, setVouches] = useState(MOCK_VOUCHES);
    const [tab, setTab] = useState<'pending' | 'history'>('pending');
    const [expandedId, setExpandedId] = useState<string | null>(null);

    const handleVouch = (id: string, decision: 'approved' | 'declined') => {
        setVouches(vouches.map(v => v.id === id ? { ...v, status: decision } : v));
    };

    const pending = vouches.filter(v => v.status === 'pending');
    const history = vouches.filter(v => v.status !== 'pending');

    const getTierColor = (tier: string) => {
        const map: Record<string, string> = { DIAMOND: 'text-cyan-300', GOLD: 'text-amber-300', SILVER: 'text-white/40', BRONZE: 'text-orange-400' };
        return map[tier] || 'text-white/30';
    };

    const displayed = tab === 'pending' ? pending : history;

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[45%] h-[45%] bg-blue-950/15 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                {/* Header */}
                <header className="flex items-center gap-4 mb-8">
                    <motion.button
                        whileHover={{ scale: 1.1, x: -3 }}
                        onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Trust Verification</h1>
                        <p className="text-xs text-white/20 mt-0.5">Vouch for people you believe are authentic</p>
                    </div>
                    <Shield className="w-6 h-6 text-blue-400/40" />
                </header>

                {/* Explainer */}
                <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-blue-500/10 bg-blue-500/[0.03] p-5 mb-8"
                >
                    <p className="text-sm text-white/30 leading-relaxed">
                        When you <span className="text-white font-medium">vouch</span> for someone, you're confirming their authenticity with your own reputation.
                        Your vouch weight increases as your tier and streak grow.
                        <span className="text-blue-400"> Choose wisely — your trust matters.</span>
                    </p>
                </motion.div>

                {/* Tab Toggle */}
                <div className="flex gap-1 p-1 rounded-xl bg-white/[0.03] border border-white/[0.05] mb-6 w-fit">
                    {(['pending', 'history'] as const).map((t) => (
                        <button
                            key={t}
                            onClick={() => setTab(t)}
                            className={`px-5 py-2 rounded-lg text-xs font-medium tracking-wide transition-all flex items-center gap-2 ${tab === t ? 'bg-white/[0.05] text-white' : 'text-white/20 hover:text-white/40'
                                }`}
                        >
                            {t === 'pending' ? <Clock className="w-3 h-3" /> : <CheckCircle className="w-3 h-3" />}
                            {t === 'pending' ? `Pending (${pending.length})` : 'History'}
                        </button>
                    ))}
                </div>

                {/* Vouch List */}
                <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                        {displayed.map((vouch, i) => (
                            <motion.div
                                key={vouch.id}
                                layout
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                transition={{ delay: i * 0.04 }}
                                className="rounded-2xl border border-white/[0.04] bg-white/[0.015] overflow-hidden"
                            >
                                <button
                                    onClick={() => setExpandedId(expandedId === vouch.id ? null : vouch.id)}
                                    className="w-full p-5 flex items-center gap-4 text-left hover:bg-white/[0.02] transition-colors"
                                >
                                    <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border border-white/[0.04] flex items-center justify-center text-sm text-white font-medium shrink-0">
                                        {vouch.initials}
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-medium text-white">{vouch.name}</span>
                                            <span className={`text-[9px] font-bold uppercase tracking-[0.15em] ${getTierColor(vouch.tier)}`}>{vouch.tier}</span>
                                        </div>
                                        <div className="flex items-center gap-3 mt-0.5 text-[10px] text-white/20">
                                            <span className="flex items-center gap-1"><User className="w-2.5 h-2.5" /> {vouch.mutualConnections} mutual</span>
                                            <span>{vouch.requestedDaysAgo === 0 ? 'Today' : `${vouch.requestedDaysAgo}d ago`}</span>
                                        </div>
                                    </div>
                                    {vouch.status === 'approved' && <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />}
                                    {vouch.status === 'declined' && <ThumbsDown className="w-4 h-4 text-rose-400/50 shrink-0" />}
                                    {vouch.status === 'pending' && <ChevronRight className={`w-4 h-4 text-white/15 transition-transform ${expandedId === vouch.id ? 'rotate-90' : ''}`} />}
                                </button>

                                <AnimatePresence>
                                    {expandedId === vouch.id && (
                                        <motion.div
                                            initial={{ height: 0, opacity: 0 }}
                                            animate={{ height: 'auto', opacity: 1 }}
                                            exit={{ height: 0, opacity: 0 }}
                                            className="overflow-hidden"
                                        >
                                            <div className="px-5 pb-5 border-t border-white/[0.04] pt-4">
                                                <p className="text-sm text-white/30 italic leading-relaxed mb-4">
                                                    "{vouch.statement}"
                                                </p>
                                                {vouch.status === 'pending' && (
                                                    <div className="flex gap-3">
                                                        <motion.button
                                                            whileHover={{ scale: 1.03 }}
                                                            whileTap={{ scale: 0.97 }}
                                                            onClick={() => handleVouch(vouch.id, 'approved')}
                                                            className="flex-1 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-medium flex items-center justify-center gap-2 hover:bg-emerald-500/15 transition-colors"
                                                        >
                                                            <ThumbsUp className="w-4 h-4" /> Vouch
                                                        </motion.button>
                                                        <motion.button
                                                            whileHover={{ scale: 1.03 }}
                                                            whileTap={{ scale: 0.97 }}
                                                            onClick={() => handleVouch(vouch.id, 'declined')}
                                                            className="flex-1 py-2.5 rounded-xl bg-white/[0.03] border border-white/[0.04] text-white/30 text-sm font-medium flex items-center justify-center gap-2 hover:bg-white/[0.04] transition-colors"
                                                        >
                                                            <ThumbsDown className="w-4 h-4" /> Decline
                                                        </motion.button>
                                                    </div>
                                                )}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>

                {displayed.length === 0 && (
                    <div className="text-center py-20">
                        <Shield className="w-10 h-10 text-white/10 mx-auto mb-4" />
                        <p className="text-white/20 text-sm">{tab === 'pending' ? 'No pending requests' : 'No vouch history yet'}</p>
                    </div>
                )}
            </div>
        </div>
    );
}

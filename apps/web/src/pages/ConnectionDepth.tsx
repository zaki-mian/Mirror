import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Layers, Heart, MessageCircle, Shield, AlertTriangle, ChevronRight } from 'lucide-react';

interface Connection {
    id: string;
    name: string;
    initial: string;
    depthScore: number;
    depthLevel: 'surface' | 'developing' | 'deep' | 'soul';
    metrics: {
        vulnerability: number;
        consistency: number;
        reciprocity: number;
        conflictResolution: number;
    };
    sharedValues: string[];
    lastInteraction: string;
    timeKnown: string;
    insight: string;
}

const CONNECTIONS: Connection[] = [
    {
        id: 'c1', name: 'Sarah K.', initial: 'S', depthScore: 92, depthLevel: 'soul',
        metrics: { vulnerability: 95, consistency: 90, reciprocity: 88, conflictResolution: 94 },
        sharedValues: ['authenticity', 'integrity', 'growth'],
        lastInteraction: '2 hours ago', timeKnown: '4 years',
        insight: 'Your highest-depth connection. You share core values of authenticity and integrity, and your conflict resolution pattern is remarkably healthy — you both lean into discomfort rather than away from it.'
    },
    {
        id: 'c2', name: 'James M.', initial: 'J', depthScore: 78, depthLevel: 'deep',
        metrics: { vulnerability: 72, consistency: 85, reciprocity: 80, conflictResolution: 74 },
        sharedValues: ['accountability', 'justice'],
        lastInteraction: '1 day ago', timeKnown: '2 years',
        insight: 'Strong behavioral consistency but room for deeper vulnerability. Your Moral Compass results align on accountability — you both take full responsibility under pressure.'
    },
    {
        id: 'c3', name: 'Aisha R.', initial: 'A', depthScore: 65, depthLevel: 'developing',
        metrics: { vulnerability: 55, consistency: 75, reciprocity: 62, conflictResolution: 68 },
        sharedValues: ['protection', 'loyalty'],
        lastInteraction: '3 days ago', timeKnown: '8 months',
        insight: 'A connection with strong potential. You both value loyalty, but Mirror detects a reciprocity imbalance — you share more vulnerably than they do. This isn\'t a red flag, but worth noticing.'
    },
    {
        id: 'c4', name: 'Daniel T.', initial: 'D', depthScore: 41, depthLevel: 'surface',
        metrics: { vulnerability: 30, consistency: 55, reciprocity: 40, conflictResolution: 38 },
        sharedValues: ['pragmatism'],
        lastInteraction: '2 weeks ago', timeKnown: '1 year',
        insight: 'Mostly transactional interactions so far. Low vulnerability on both sides. This connection is comfortable but hasn\'t been tested under pressure — Mirror can\'t verify depth without stress data.'
    },
];

const DEPTH_CONFIG = {
    surface: { label: 'Surface', color: 'text-white/30', bg: 'bg-slate-500/10', border: 'border-slate-500/15', ring: 'rgba(148,163,184,0.3)' },
    developing: { label: 'Developing', color: 'text-blue-400', bg: 'bg-blue-500/10', border: 'border-blue-500/15', ring: 'rgba(96,165,250,0.5)' },
    deep: { label: 'Deep', color: 'text-purple-400', bg: 'bg-purple-500/10', border: 'border-purple-500/15', ring: 'rgba(168,85,247,0.6)' },
    soul: { label: 'Soul-Level', color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/15', ring: 'rgba(251,191,36,0.7)' },
};

export default function ConnectionDepth() {
    const navigate = useNavigate();

    const avgDepth = Math.round(CONNECTIONS.reduce((s, c) => s + c.depthScore, 0) / CONNECTIONS.length);
    const soulCount = CONNECTIONS.filter(c => c.depthLevel === 'soul').length;
    const deepCount = CONNECTIONS.filter(c => c.depthLevel === 'deep' || c.depthLevel === 'soul').length;

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-950/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-15%] left-[-10%] w-[40%] h-[40%] bg-pink-950/10 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Connection Depth</h1>
                        <p className="text-xs text-white/20 mt-0.5">Quality over quantity — how deep do your relationships really go?</p>
                    </div>
                    <Layers className="w-6 h-6 text-purple-400/40" />
                </header>

                {/* Philosophy */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-purple-500/10 bg-purple-500/[0.02] p-6 mb-6">
                    <p className="text-sm text-white/30 leading-relaxed">
                        <span className="text-purple-300 font-medium">Most people have 500+ connections but less than 5 real relationships.</span> Mirror measures connection depth across 4 dimensions: mutual vulnerability, behavioral consistency, emotional reciprocity, and conflict resolution quality. A single soul-level connection is worth more than a thousand surface ones.
                    </p>
                </motion.div>

                {/* Overview Stats */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-3 gap-3 mb-6"
                >
                    <div className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-5 text-center">
                        <p className="text-2xl font-light text-white">{CONNECTIONS.length}</p>
                        <p className="text-[10px] text-white/20 uppercase tracking-wider mt-1">Verified</p>
                    </div>
                    <div className="rounded-2xl border border-purple-500/10 bg-purple-500/[0.02] p-5 text-center">
                        <p className="text-2xl font-light text-purple-400">{deepCount}</p>
                        <p className="text-[10px] text-white/20 uppercase tracking-wider mt-1">Deep+</p>
                    </div>
                    <div className="rounded-2xl border border-amber-500/10 bg-amber-500/[0.02] p-5 text-center">
                        <p className="text-2xl font-light text-amber-400">{avgDepth}</p>
                        <p className="text-[10px] text-white/20 uppercase tracking-wider mt-1">Avg Depth</p>
                    </div>
                </motion.div>

                {/* Loneliness vs. Connection insight */}
                {soulCount > 0 && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.15 }}
                        className="rounded-xl border border-emerald-500/10 bg-emerald-500/[0.02] p-4 mb-6 text-center"
                    >
                        <p className="text-xs text-emerald-300">
                            You have {soulCount} soul-level connection{soulCount > 1 ? 's' : ''}. Research shows that even one deep connection reduces chronic loneliness by 60%.
                        </p>
                    </motion.div>
                )}

                {/* Connection Cards */}
                <div className="space-y-4">
                    {CONNECTIONS.map((conn, i) => {
                        const dc = DEPTH_CONFIG[conn.depthLevel];
                        return (
                            <motion.div
                                key={conn.id}
                                initial={{ opacity: 0, y: 15 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + i * 0.06 }}
                                className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6"
                            >
                                {/* Header */}
                                <div className="flex items-center gap-4 mb-4">
                                    <div className="w-12 h-12 rounded-full flex items-center justify-center text-lg font-light" style={{ border: `2px solid ${dc.ring}`, backgroundColor: 'rgba(255,255,255,0.02)' }}>
                                        {conn.initial}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2">
                                            <h4 className="text-sm font-medium text-white">{conn.name}</h4>
                                            <span className={`text-[9px] font-bold uppercase tracking-[0.15em] ${dc.color} ${dc.bg} border ${dc.border} px-2 py-0.5 rounded`}>
                                                {dc.label}
                                            </span>
                                        </div>
                                        <div className="flex items-center gap-3 mt-0.5">
                                            <span className="text-[10px] text-white/15">{conn.timeKnown}</span>
                                            <span className="text-[10px] text-white/10">•</span>
                                            <span className="text-[10px] text-white/15">{conn.lastInteraction}</span>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-xl font-light text-white">{conn.depthScore}</span>
                                        <span className="text-[10px] text-white/15 block">depth</span>
                                    </div>
                                </div>

                                {/* 4 Metrics */}
                                <div className="grid grid-cols-2 gap-2 mb-4">
                                    {[
                                        { label: 'Vulnerability', value: conn.metrics.vulnerability, icon: <Heart className="w-3 h-3" />, color: 'text-pink-400' },
                                        { label: 'Consistency', value: conn.metrics.consistency, icon: <Shield className="w-3 h-3" />, color: 'text-indigo-400' },
                                        { label: 'Reciprocity', value: conn.metrics.reciprocity, icon: <MessageCircle className="w-3 h-3" />, color: 'text-cyan-400' },
                                        { label: 'Conflict', value: conn.metrics.conflictResolution, icon: <AlertTriangle className="w-3 h-3" />, color: 'text-amber-400' },
                                    ].map(m => (
                                        <div key={m.label} className="flex items-center gap-2 p-2 rounded-lg bg-white/[0.02]">
                                            <span className={m.color}>{m.icon}</span>
                                            <span className="text-[10px] text-white/20 flex-1">{m.label}</span>
                                            <div className="w-12 h-1 bg-white/[0.03] rounded-full overflow-hidden">
                                                <motion.div
                                                    initial={{ width: 0 }}
                                                    animate={{ width: `${m.value}%` }}
                                                    transition={{ duration: 1, delay: 0.3 + i * 0.05 }}
                                                    className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
                                                />
                                            </div>
                                            <span className="text-[9px] text-white/15 font-mono w-6 text-right">{m.value}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Shared values */}
                                <div className="flex items-center gap-1.5 mb-3">
                                    <span className="text-[10px] text-white/15">Shared values:</span>
                                    {conn.sharedValues.map(v => (
                                        <span key={v} className="text-[9px] text-indigo-400 bg-indigo-500/10 border border-indigo-500/15 px-1.5 py-0.5 rounded capitalize">{v}</span>
                                    ))}
                                </div>

                                {/* AI Insight */}
                                <div className="p-3 rounded-lg bg-white/[0.01] border border-white/[0.03]">
                                    <p className="text-[10px] text-white/20 leading-relaxed">{conn.insight}</p>
                                </div>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Depth layers explanation */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 }}
                    className="mt-6 rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6"
                >
                    <h3 className="text-sm font-medium text-white mb-4">The 4 Depth Layers</h3>
                    <div className="space-y-3">
                        {[
                            { level: 'Surface', range: '0–40', desc: 'Comfortable but untested. No conflict data, low vulnerability sharing. Most social media "friends" live here.', color: 'text-white/30', dot: 'bg-slate-500' },
                            { level: 'Developing', range: '41–65', desc: 'Growing beyond small talk. Some vulnerability shared. Conflict has occurred at least once and was partially resolved.', color: 'text-blue-400', dot: 'bg-blue-500' },
                            { level: 'Deep', range: '66–85', desc: 'Genuine trust built through shared adversity. Both parties have been vulnerable AND had it received well. Reciprocity is balanced.', color: 'text-purple-400', dot: 'bg-purple-500' },
                            { level: 'Soul-Level', range: '86–100', desc: 'The rarest form of connection. Full mutual vulnerability. Conflict makes the relationship stronger. You are fully seen and fully accepted.', color: 'text-amber-400', dot: 'bg-amber-500' },
                        ].map(layer => (
                            <div key={layer.level} className="flex items-start gap-3">
                                <div className={`w-2 h-2 rounded-full ${layer.dot} mt-1.5 shrink-0`} />
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className={`text-xs font-medium ${layer.color}`}>{layer.level}</span>
                                        <span className="text-[10px] text-white/10 font-mono">{layer.range}</span>
                                    </div>
                                    <p className="text-[10px] text-white/20 mt-0.5 leading-relaxed">{layer.desc}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* CTA */}
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => navigate('/trust-score')}
                    className="w-full mt-6 py-3 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 text-sm font-medium flex items-center justify-center gap-2 hover:bg-indigo-500/15 transition-all duration-500"
                >
                    View Trust Score Breakdown <ChevronRight className="w-4 h-4" />
                </motion.button>
            </div>
        </div>
    );
}

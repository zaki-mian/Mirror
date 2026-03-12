import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Users, Link2, Shield, TrendingUp, Search, Zap } from 'lucide-react';
import api from '../lib/api';
import { TrustGraph } from '../components/features/network/TrustGraph';

interface ApiNode {
    id: string;
    firstName: string;
    val: number;
    tier: string;
}

interface GraphNode {
    id: string;
    name: string;
    val: number;
    group: number;
    authenticityTier: 'BRONZE' | 'SILVER' | 'GOLD' | 'DIAMOND';
}

const TIER_COLOR: Record<string, string> = {
    DIAMOND: 'text-cyan-300',
    GOLD: 'text-amber-300',
    SILVER: 'text-white/40',
    BRONZE: 'text-orange-400',
};

export default function Network() {
    const navigate = useNavigate();
    const [graphData, setGraphData] = useState<{ nodes: GraphNode[], links: any[] }>({ nodes: [], links: [] });
    const [rawNodes, setRawNodes] = useState<ApiNode[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedUser, setSelectedUser] = useState<ApiNode | null>(null);
    const [vouchWeight, setVouchWeight] = useState(50);
    const [vouchContext, setVouchContext] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const [viewMode, setViewMode] = useState<'GRAPH' | 'LIST'>('GRAPH');
    const [searchQuery, setSearchQuery] = useState('');

    useEffect(() => { fetchGraph(); }, []);

    const fetchGraph = async () => {
        try {
            const res = await api.get('/vouch/graph');
            const nodes = res.data.nodes.map((n: ApiNode) => ({
                id: n.id,
                name: n.firstName,
                val: n.val,
                group: 1,
                authenticityTier: n.tier as any
            }));
            setGraphData({ nodes, links: res.data.links || [] });
            setRawNodes(res.data.nodes);
        } catch (err) {
            console.error('Error fetching graph', err);
        } finally {
            setLoading(false);
        }
    };

    const handleVouch = async () => {
        if (!selectedUser) return;
        try {
            await api.post('/vouch', {
                voucheeId: selectedUser.id,
                weight: vouchWeight,
                context: vouchContext,
            });
            setSuccessMsg(`Bond forged with ${selectedUser.firstName}`);
            setSelectedUser(null);
            setVouchContext('');
            setVouchWeight(50);
            fetchGraph();
            setTimeout(() => setSuccessMsg(''), 3000);
        } catch {
            alert('Failed to vouch');
        }
    };

    const handleNodeClick = (node: GraphNode) => {
        const originalNode = rawNodes.find(n => n.id === node.id);
        if (originalNode) setSelectedUser(originalNode);
    };

    const filteredNodes = rawNodes.filter(n =>
        n.firstName.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const connectionCount = graphData.links.length;
    const diamondCount = rawNodes.filter(n => n.tier === 'DIAMOND').length;
    const goldCount = rawNodes.filter(n => n.tier === 'GOLD').length;

    if (loading) {
        return (
            <div className="min-h-screen bg-[#020108] flex flex-col items-center justify-center gap-4">
                <motion.div
                    animate={{ scale: [0.95, 1.08, 0.95], opacity: [0.3, 0.7, 0.3] }}
                    transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
                    className="w-16 h-16 rounded-full border border-indigo-500/20 flex items-center justify-center"
                >
                    <Users className="w-7 h-7 text-indigo-400/50" />
                </motion.div>
                <span className="text-indigo-400/30 text-sm tracking-[0.2em] uppercase animate-pulse">Mapping soul constellation...</span>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            {/* Ambient Background */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-15%] w-[50%] h-[50%] bg-blue-950/12 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[40%] h-[40%] bg-purple-950/10 rounded-full blur-[140px]" />
                <div className="absolute top-[30%] right-[10%] w-[25%] h-[25%] bg-cyan-950/8 rounded-full blur-[140px]" />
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
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 mb-3">
                                <div className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
                                <span className="text-[10px] text-blue-300 tracking-[0.25em] uppercase font-semibold">
                                    Live Network
                                </span>
                            </div>
                            <h1 className="text-4xl lg:text-5xl font-[200] tracking-tight text-white">
                                Soul <span className="font-medium bg-gradient-to-r from-blue-400 to-purple-400 text-transparent bg-clip-text">Constellation</span>
                            </h1>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-white/20" />
                            <input
                                type="text"
                                value={searchQuery}
                                onChange={e => setSearchQuery(e.target.value)}
                                placeholder="Search souls..."
                                className="pl-9 pr-4 py-2 rounded-xl bg-white/[0.03] border border-white/[0.04] text-sm text-white placeholder:text-white/15 w-48 focus:outline-none focus:border-indigo-500/30 transition-colors"
                            />
                        </div>
                        <div className="flex bg-white/[0.02] p-1 rounded-xl border border-white/[0.04]">
                            <button
                                onClick={() => setViewMode('GRAPH')}
                                className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all duration-500 ${viewMode === 'GRAPH' ? 'bg-white/[0.05] text-white' : 'text-white/20 hover:text-white'}`}
                            >
                                Stellar Map
                            </button>
                            <button
                                onClick={() => setViewMode('LIST')}
                                className={`px-4 py-1.5 rounded-lg text-xs font-medium transition-all duration-500 ${viewMode === 'LIST' ? 'bg-white/[0.05] text-white' : 'text-white/20 hover:text-white'}`}
                            >
                                Matrix
                            </button>
                        </div>
                    </div>
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-8">
                    {[
                        { icon: Users, label: 'Total Souls', value: String(rawNodes.length), accent: 'text-blue-400', bg: 'bg-blue-500/10' },
                        { icon: Link2, label: 'Connections', value: String(connectionCount), accent: 'text-purple-400', bg: 'bg-purple-500/10' },
                        { icon: Shield, label: 'Diamond Tier', value: String(diamondCount), accent: 'text-cyan-400', bg: 'bg-cyan-500/10' },
                        { icon: TrendingUp, label: 'Gold Tier', value: String(goldCount), accent: 'text-amber-400', bg: 'bg-amber-500/10' },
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

                {/* Success Message */}
                <AnimatePresence>
                    {successMsg && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            className="mb-6 p-4 rounded-xl bg-emerald-500/[0.04] border border-emerald-500/15 flex items-center gap-3"
                        >
                            <Link2 className="w-4 h-4 text-emerald-400" />
                            <span className="text-sm text-emerald-300">{successMsg}</span>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Vouch Modal */}
                <AnimatePresence>
                    {selectedUser && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 bg-black/80 backdrop-blur-xl flex items-center justify-center z-50 p-4"
                        >
                            <motion.div
                                initial={{ scale: 0.95, y: 20 }}
                                animate={{ scale: 1, y: 0 }}
                                exit={{ scale: 0.95, y: 20 }}
                                className="w-full max-w-md rounded-2xl border border-white/[0.05] bg-[#0a0a12] overflow-hidden shadow-2xl"
                            >
                                <div className="h-1 bg-gradient-to-r from-blue-500 to-purple-500" />
                                <div className="p-6">
                                    <div className="flex items-center justify-between mb-8">
                                        <h2 className="text-xl font-[200] text-white">
                                            Vouch for <span className="font-medium text-amber-300">{selectedUser.firstName}</span>
                                        </h2>
                                        <span className={`text-[9px] px-2 py-0.5 rounded-full border border-white/[0.04] font-bold uppercase tracking-wider ${TIER_COLOR[selectedUser.tier] || 'text-white/30'}`}>
                                            {selectedUser.tier}
                                        </span>
                                    </div>

                                    <div className="space-y-6">
                                        <div>
                                            <div className="flex justify-between text-[10px] uppercase tracking-[0.15em] text-white/20 mb-2">
                                                <span>Trust Weight</span>
                                                <span className="text-amber-400 font-mono">{vouchWeight}%</span>
                                            </div>
                                            <input
                                                type="range"
                                                min="0"
                                                max="100"
                                                value={vouchWeight}
                                                onChange={(e) => setVouchWeight(Number(e.target.value))}
                                                className="w-full h-1 bg-white/[0.05] rounded-lg appearance-none cursor-pointer accent-amber-400"
                                            />
                                            <div className="flex justify-between text-[8px] text-white/10 font-mono mt-1">
                                                <span>CASUAL</span>
                                                <span>ABSOLUTE</span>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="text-white/20 text-[10px] uppercase tracking-[0.15em] block mb-2">Social Context</label>
                                            <input
                                                placeholder="e.g. Colleague, Mentor, Childhood Friend..."
                                                value={vouchContext}
                                                onChange={(e) => setVouchContext(e.target.value)}
                                                className="w-full bg-white/[0.02] border border-white/[0.04] text-white placeholder:text-white/10 rounded-xl px-4 py-2.5 text-sm focus:outline-none focus:border-indigo-500/30 transition-colors"
                                            />
                                        </div>
                                    </div>

                                    <div className="flex gap-3 justify-end pt-8">
                                        <button onClick={() => setSelectedUser(null)}
                                            className="px-4 py-2 rounded-xl text-sm text-white/30 hover:text-white hover:bg-white/[0.03] transition-all">
                                            Cancel
                                        </button>
                                        <button onClick={handleVouch}
                                            className="px-6 py-2 rounded-xl bg-amber-500/20 border border-amber-500/25 text-amber-300 text-sm font-medium hover:bg-amber-500/30 transition-all">
                                            Confirm Vouch
                                        </button>
                                    </div>
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Graph / List Area */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="relative min-h-[65vh] rounded-2xl overflow-hidden border border-white/[0.04] bg-white/[0.015]"
                >
                    {viewMode === 'GRAPH' ? (
                        <div className="absolute inset-0">
                            <TrustGraph
                                data={graphData}
                                onNodeClick={(node: any) => handleNodeClick(node)}
                            />
                        </div>
                    ) : (
                        <div className="p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                            {filteredNodes.map((user, i) => (
                                <motion.div
                                    key={user.id}
                                    initial={{ opacity: 0, y: 12 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: i * 0.04 }}
                                    onClick={() => setSelectedUser(user)}
                                    className="group relative p-5 rounded-2xl bg-white/[0.015] border border-white/[0.04] hover:bg-white/[0.03] hover:border-white/[0.06] transition-all duration-500 cursor-pointer"
                                >
                                    <div className="absolute top-4 right-4 w-2 h-2 rounded-full bg-emerald-500/60" />
                                    <div className="mb-4">
                                        <h3 className="text-base font-light text-white group-hover:text-blue-300 transition-colors duration-500">{user.firstName}</h3>
                                        <div className="text-white/10 text-[10px] font-mono mt-0.5">{user.id.slice(0, 8)}</div>
                                    </div>
                                    <div className="flex justify-between items-end border-t border-white/[0.04] pt-3">
                                        <div>
                                            <div className="text-[8px] uppercase tracking-[0.2em] text-white/15 mb-1">Tier</div>
                                            <span className={`text-xs font-bold ${TIER_COLOR[user.tier] || 'text-white/30'}`}>{user.tier}</span>
                                        </div>
                                        <div className="text-right">
                                            <div className="text-[8px] uppercase tracking-[0.2em] text-white/15 mb-1">Value</div>
                                            <div className="text-xl font-[200] text-white">{user.val.toFixed(0)}</div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </div>
                    )}
                </motion.div>

                {/* Network Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                    className="mt-8 p-6 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <Zap className="w-4 h-4 text-blue-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Network Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        Your soul constellation has <span className="text-blue-300 font-medium">{rawNodes.length} connected souls</span> across {connectionCount} trust bonds.
                        Trust propagation means vouching for someone links your authenticity score to theirs — choose your connections wisely.
                        {diamondCount > 0 && <> Your network includes <span className="text-cyan-300 font-medium">{diamondCount} Diamond-tier</span> soul{diamondCount > 1 ? 's' : ''}.</>}
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

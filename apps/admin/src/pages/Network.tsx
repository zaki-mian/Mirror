import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import api from '../lib/api';
import { TrustGraph } from '../components/features/network/TrustGraph';

interface ApiNode {
    id: string;
    firstName: string;
    val: number;
    tier: string;
}

// Mapped node for TrustGraph
interface GraphNode {
    id: string;
    name: string;
    val: number;
    group: number;
    authenticityTier: 'BRONZE' | 'SILVER' | 'GOLD' | 'DIAMOND';
}

export default function Network() {
    const [graphData, setGraphData] = useState<{ nodes: GraphNode[], links: any[] }>({ nodes: [], links: [] });
    const [rawNodes, setRawNodes] = useState<ApiNode[]>([]);
    const [loading, setLoading] = useState(true);
    const [selectedUser, setSelectedUser] = useState<ApiNode | null>(null);
    const [vouchWeight, setVouchWeight] = useState(50);
    const [vouchContext, setVouchContext] = useState('');
    const [vouchStake, setVouchStake] = useState(0);
    const [successMsg, setSuccessMsg] = useState('');
    const [viewMode, setViewMode] = useState<'GRAPH' | 'LIST'>('GRAPH');

    useEffect(() => {
        fetchGraph();
    }, []);

    const fetchGraph = async () => {
        try {
            const res = await api.get('/vouch/graph');
            // Transform data for TrustGraph
            const nodes = res.data.nodes.map((n: ApiNode) => ({
                id: n.id,
                name: n.firstName,
                val: n.val,
                group: 1, // Default group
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
        } catch (err) {
            console.error(err);
            alert('Failed to vouch');
        }
    };

    const handleNodeClick = (node: GraphNode) => {
        // Find original API node to set selectedUser
        const originalNode = rawNodes.find(n => n.id === node.id);
        if (originalNode) {
            setSelectedUser(originalNode);
        }
    };

    if (loading) return <div className="text-white p-8 animate-pulse">Initializing Neural Link...</div>;

    return (
        <div className="min-h-screen bg-mirror-900 p-4 md:p-8">
            <div className="max-w-6xl mx-auto space-y-6">
                <header className="flex justify-between items-end border-b border-mirror-800 pb-4">
                    <div>
                        <h1 className="text-4xl font-thin text-white tracking-tight">The Network</h1>
                        <p className="text-mirror-400 text-sm mt-1">Trust Propagation & Reputation Graph</p>
                    </div>
                    <div className="flex gap-2">
                        <Button
                            variant={viewMode === 'GRAPH' ? 'default' : 'outline'}
                            onClick={() => setViewMode('GRAPH')}
                            size="sm"
                        >
                            Graph View
                        </Button>
                        <Button
                            variant={viewMode === 'LIST' ? 'default' : 'outline'}
                            onClick={() => setViewMode('LIST')}
                            size="sm"
                        >
                            List View
                        </Button>
                    </div>
                </header>

                {successMsg && (
                    <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 p-4 rounded-lg flex items-center gap-2">
                        <span className="text-xl">🔗</span> {successMsg}
                    </div>
                )}

                {/* Vouching Modal */}
                {selectedUser && (
                    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm flex items-center justify-center z-50 p-4">
                        <Card className="w-full max-w-md bg-mirror-900 border-mirror-700 shadow-2xl">
                            <CardHeader>
                                <CardTitle className="text-white flex items-center justify-between">
                                    <span>Vouch for <span className="text-amber-400">{selectedUser.firstName}</span></span>
                                    <span className="text-xs px-2 py-0.5 rounded border border-mirror-600 text-mirror-400">{selectedUser.tier}</span>
                                </CardTitle>
                            </CardHeader>
                            <CardContent className="space-y-6">
                                <div className="space-y-4">
                                    <div>
                                        <label className="text-mirror-400 text-xs uppercase tracking-wider block mb-2">Trust Weight</label>
                                        <div className="flex items-center gap-4">
                                            <input
                                                type="range"
                                                min="0"
                                                max="100"
                                                value={vouchWeight}
                                                onChange={(e) => setVouchWeight(Number(e.target.value))}
                                                className="w-full h-2 bg-mirror-800 rounded-lg appearance-none cursor-pointer accent-amber-400"
                                            />
                                            <span className="text-white font-mono w-8 text-right">{vouchWeight}</span>
                                        </div>
                                    </div>

                                    <div>
                                        <label className="text-mirror-400 text-xs uppercase tracking-wider block mb-2">Social Context</label>
                                        <Input
                                            placeholder="e.g. Colleague, Mentor, Childhood Friend..."
                                            value={vouchContext}
                                            onChange={(e) => setVouchContext(e.target.value)}
                                            className="bg-mirror-800 border-mirror-700 text-white"
                                        />
                                    </div>

                                    <div>
                                        <label className="text-mirror-400 text-xs uppercase tracking-wider block mb-2">Reputation Stake (Optional)</label>
                                        <div className="flex items-center gap-2">
                                            <Input
                                                type="number"
                                                placeholder="Amount to stake..."
                                                value={vouchStake}
                                                onChange={(e) => setVouchStake(Number(e.target.value))}
                                                className="bg-mirror-800 border-mirror-700 text-white"
                                            />
                                            <span className="text-xs text-mirror-500">Staking links your score to theirs.</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex gap-3 justify-end pt-2">
                                    <Button variant="ghost" onClick={() => setSelectedUser(null)} className="text-mirror-400 hover:text-white">Cancel</Button>
                                    <Button onClick={handleVouch} className="bg-amber-500 hover:bg-amber-600 text-black font-medium">Confirm Vouch</Button>
                                </div>
                            </CardContent>
                        </Card>
                    </div>
                )}

                {/* Graph Area */}
                <div className="relative">
                    {viewMode === 'GRAPH' ? (
                        <TrustGraph
                            data={graphData}
                            onNodeClick={(node: any) => handleNodeClick(node)}
                        />
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            {rawNodes.map((user: ApiNode) => (
                                <Card key={user.id} className="border-mirror-700 bg-mirror-800/30 hover:bg-mirror-800/50 transition-colors cursor-pointer" onClick={() => setSelectedUser(user)}>
                                    <CardContent className="p-6">
                                        <div className="flex justify-between items-start mb-4">
                                            <div>
                                                <div className="text-white font-medium text-lg">{user.firstName}</div>
                                                <div className="text-mirror-500 text-xs">ID: {user.id.slice(0, 8)}...</div>
                                            </div>
                                            <div className="text-amber-400 font-mono font-bold text-xl">{user.val.toFixed(0)}</div>
                                        </div>
                                        <div className="text-xs text-mirror-400 uppercase tracking-widest">{user.tier}</div>
                                    </CardContent>
                                </Card>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

import { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { User, Shield, Zap } from 'lucide-react';
import api from '../lib/api';

interface Match {
    candidateId: string;
    resonance: number;
    similarity: number;
    alignment: {
        topValues: string[];
    };
    user?: {
        firstName: string;
        authenticityScore: number;
        tier: string;
    };
}

export default function Matches() {
    const [matches, setMatches] = useState<Match[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchMatches = async () => {
            try {
                // In a real app, we'd fetch candidates details too.
                // Since our verification script only made users, names might be generic.
                const res = await api.get('/matches'); // Ensure endpoint exists
                setMatches(res.data);
            } catch (err) {
                console.error("Failed to load matches", err);
            } finally {
                setLoading(false);
            }
        };
        fetchMatches();
    }, []);

    if (loading) return <div className="p-8 text-center text-mirror-500">Scanning for resonance...</div>;

    return (
        <div className="min-h-screen bg-mirror-900 text-mirror-100 p-6 md:p-12">
            <header className="mb-12 max-w-4xl mx-auto">
                <h1 className="text-4xl font-light mb-2">Resonance</h1>
                <p className="text-mirror-400">Connections aligned by value, not appearance.</p>
            </header>

            <div className="max-w-4xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
                {matches.length === 0 ? (
                    <div className="col-span-full text-center py-20 bg-mirror-800/20 rounded-xl border border-mirror-800 text-mirror-500">
                        <User className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p>No matches found yet. Continue building your value profile.</p>
                    </div>
                ) : (
                    matches.map((match) => (
                        <Card key={match.candidateId} className="bg-mirror-800/40 border-mirror-700/50 hover:border-mirror-500/50 transition-all backdrop-blur-md group">
                            <CardHeader className="pb-2">
                                <div className="flex justify-between items-start">
                                    <div className="flex items-center space-x-3">
                                        <div className="w-12 h-12 rounded-full bg-mirror-700 flex items-center justify-center text-lg font-bold">
                                            {match.user?.firstName?.[0] || '?'}
                                        </div>
                                        <div>
                                            <CardTitle className="text-lg">{match.user?.firstName || 'Anonymous'}</CardTitle>
                                            <div className="flex items-center text-xs text-mirror-400 mt-1 space-x-2">
                                                <Shield className="w-3 h-3 text-mirror-gold" />
                                                <span>{match.user?.tier || 'Bronze'}</span>
                                                <span>•</span>
                                                <span>Auth: {Math.round(match.user?.authenticityScore || 0)}</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <div className="flex items-center space-x-1 text-mirror-gold">
                                            <Zap className="w-4 h-4 fill-current" />
                                            <span className="text-xl font-bold">{Math.round(match.resonance * 100)}%</span>
                                        </div>
                                        <div className="text-[10px] uppercase tracking-wider text-mirror-500">Resonance</div>
                                    </div>
                                </div>
                            </CardHeader>
                            <CardContent className="pt-4 space-y-4">
                                <div>
                                    <p className="text-xs text-mirror-500 uppercase tracking-widest mb-2">Aligned Values</p>
                                    <div className="flex flex-wrap gap-2">
                                        {match.alignment.topValues.map(val => (
                                            <span key={val} className="px-2 py-1 rounded bg-mirror-500/20 border border-mirror-500/30 text-xs text-mirror-200 capitalize">
                                                {val}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                                <Button className="w-full bg-mirror-100 text-mirror-900 hover:bg-white mt-2 opacity-80 group-hover:opacity-100 transition-opacity">
                                    Connect
                                </Button>
                            </CardContent>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Heart, Users, Zap, Shield, MessageCircle, Eye } from 'lucide-react';

interface RelationshipStyle {
    category: string;
    label: string;
    description: string;
    strengths: string[];
    blindSpots: string[];
    score: number;
    color: string;
}

const CONFLICT_STYLE = {
    primary: 'Avoidant-Accommodating',
    description: 'You avoid conflict by accommodating others. On the surface, this looks like diplomacy. Underneath, it\'s fear that honest disagreement will destroy the relationship. Over time, unspoken resentment accumulates — and eventually explodes in ways that seem disproportionate to the trigger.',
    strategies: [
        'Practice naming disagreements in real-time, before resentment builds',
        'Remember: conflict doesn\'t destroy strong relationships — avoidance does',
        'Start with low-stakes disagreements to build your "conflict muscle"',
    ],
};

const LOVE_LANGUAGES: { language: string; score: number; emoji: string; note: string }[] = [
    { language: 'Words of Affirmation', score: 85, emoji: '💬', note: 'You light up when someone articulates specific appreciation. A genuine "I see how hard you work" means more to you than any gift.' },
    { language: 'Quality Time', score: 72, emoji: '⏳', note: 'Undivided attention makes you feel valued. Phones down, eyes meeting — that\'s your definition of love.' },
    { language: 'Acts of Service', score: 58, emoji: '🤝', note: 'When someone handles a task you dread without being asked, you feel deeply cared for. Actions prove intentions.' },
    { language: 'Physical Touch', score: 45, emoji: '🫂', note: 'Touch matters but isn\'t your primary need. A hand on your shoulder grounds you; extended physical closeness can feel overwhelming.' },
    { language: 'Receiving Gifts', score: 32, emoji: '🎁', note: 'Material gifts are your lowest priority. You value thoughtfulness over expense — a meaningful note outweighs an expensive gift.' },
];

const RELATIONSHIP_PATTERNS: RelationshipStyle[] = [
    { category: 'Close Friends', label: 'Deep but Few', description: 'You prefer 2-3 deep friendships over wide social networks. You invest heavily in chosen few, sometimes to the point of emotional dependency.', strengths: ['Loyal to the core', 'Creates safe emotional space', 'Remembers meaningful details'], blindSpots: ['Over-relies on small circle', 'Feels abandoned if friends socialize widely', 'Can become possessive of attention'], score: 88, color: 'rgba(99,102,241,0.8)' },
    { category: 'Acquaintances', label: 'Charming but Guarded', description: 'You\'re socially adept on the surface — warm, funny, engaging. But few people get past the performance. You decide within minutes who gets the "real" you.', strengths: ['Excellent first impressions', 'Reads rooms intuitively', 'Makes others feel comfortable'], blindSpots: ['Uses charm as a shield', 'Exhausted by social performance', 'People think they know you when they don\'t'], score: 72, color: 'rgba(251,191,36,0.8)' },
    { category: 'Romantic Partners', label: 'Intense then Distant', description: 'You fall fast and hard — then pull back when things get too real. The push-pull cycle confuses partners, but it\'s actually your attachment system protecting you from the vulnerability of genuine intimacy.', strengths: ['Deeply passionate', 'Emotionally intelligent', 'Creates memorable experiences'], blindSpots: ['Withdrawal under vulnerability', 'Tests partners unconsciously', 'Confuses intensity with depth'], score: 65, color: 'rgba(244,63,94,0.8)' },
    { category: 'Authority Figures', label: 'Respectful Rebel', description: 'You follow rules publicly but question them privately. You need to understand WHY before you comply. Arbitrary authority frustrates you deeply.', strengths: ['Independent thinker', 'Questions outdated norms', 'Leads through example'], blindSpots: ['Passive resistance to reasonable authority', 'Difficulty with hierarchy', 'Can be perceived as arrogant'], score: 55, color: 'rgba(52,211,153,0.8)' },
];

export default function RelationshipMap() {
    const navigate = useNavigate();
    const [expandedIndex, setExpandedIndex] = useState<number | null>(null);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-pink-950/12 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Relationship Map</h1>
                        <p className="text-xs text-white/20 mt-0.5">How you connect, protect, and relate to others</p>
                    </div>
                    <Users className="w-6 h-6 text-pink-400/40" />
                </header>

                {/* ─── RELATIONSHIP PATTERNS ─── */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-8 mb-8">
                    <div className="flex items-center gap-3 mb-6">
                        <Eye className="w-5 h-5 text-indigo-400/60" />
                        <h2 className="text-lg font-light text-white">How You Relate to Different People</h2>
                    </div>
                    <div className="space-y-3">
                        {RELATIONSHIP_PATTERNS.map((rp, i) => (
                            <motion.div key={rp.category} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.1 + i * 0.06 }}
                                className="rounded-2xl border border-white/[0.04] bg-white/[0.01] overflow-hidden">
                                <button onClick={() => setExpandedIndex(expandedIndex === i ? null : i)}
                                    className="w-full p-5 flex items-center gap-4 text-left hover:bg-white/[0.02] transition-colors">
                                    <div className="w-2 h-12 rounded-full shrink-0" style={{ backgroundColor: rp.color }} />
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 mb-0.5">
                                            <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-white/20">{rp.category}</span>
                                        </div>
                                        <span className="text-sm font-medium text-white">{rp.label}</span>
                                    </div>
                                    <span className="text-xs font-mono text-white/20">{rp.score}%</span>
                                </button>
                                {expandedIndex === i && (
                                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                        className="overflow-hidden">
                                        <div className="px-5 pb-5 border-t border-white/[0.04] pt-4 space-y-4">
                                            <p className="text-sm text-white/30 leading-relaxed">{rp.description}</p>
                                            <div className="grid grid-cols-2 gap-3">
                                                <div className="rounded-xl bg-emerald-500/[0.04] border border-emerald-500/10 p-4">
                                                    <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-[0.2em] mb-2">Strengths</p>
                                                    {rp.strengths.map((s, si) => (
                                                        <p key={si} className="text-xs text-white/30 flex items-center gap-1.5 mb-1">
                                                            <span className="w-1 h-1 rounded-full bg-emerald-400/50" />{s}
                                                        </p>
                                                    ))}
                                                </div>
                                                <div className="rounded-xl bg-rose-500/[0.04] border border-rose-500/10 p-4">
                                                    <p className="text-[9px] font-bold text-rose-400 uppercase tracking-[0.2em] mb-2">Blind Spots</p>
                                                    {rp.blindSpots.map((b, bi) => (
                                                        <p key={bi} className="text-xs text-white/30 flex items-center gap-1.5 mb-1">
                                                            <span className="w-1 h-1 rounded-full bg-rose-400/50" />{b}
                                                        </p>
                                                    ))}
                                                </div>
                                            </div>
                                        </div>
                                    </motion.div>
                                )}
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* ─── CONFLICT STYLE ─── */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}
                    className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-8 mb-8">
                    <div className="flex items-center gap-3 mb-2">
                        <Zap className="w-5 h-5 text-amber-400/60" />
                        <h2 className="text-lg font-light text-white">Conflict Style</h2>
                    </div>
                    <span className="text-sm text-amber-300 font-medium">{CONFLICT_STYLE.primary}</span>
                    <p className="text-sm text-white/30 leading-relaxed mt-3 mb-5">{CONFLICT_STYLE.description}</p>
                    <div className="rounded-xl bg-amber-500/[0.04] border border-amber-500/10 p-5">
                        <p className="text-[9px] font-bold text-amber-400 uppercase tracking-[0.2em] mb-3">Growth Strategies</p>
                        {CONFLICT_STYLE.strategies.map((s, i) => (
                            <p key={i} className="text-xs text-white/30 leading-relaxed mb-2 flex items-start gap-2">
                                <Shield className="w-3 h-3 text-amber-400/50 shrink-0 mt-0.5" /> {s}
                            </p>
                        ))}
                    </div>
                </motion.div>

                {/* ─── LOVE LANGUAGES ─── */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}
                    className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-8 mb-12">
                    <div className="flex items-center gap-3 mb-2">
                        <Heart className="w-5 h-5 text-pink-400/60" />
                        <h2 className="text-lg font-light text-white">Love Languages</h2>
                    </div>
                    <p className="text-xs text-white/20 mb-6">How you give and receive love — ranked by what your behavior actually responds to.</p>
                    <div className="space-y-5">
                        {LOVE_LANGUAGES.map((ll, i) => (
                            <motion.div key={ll.language} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.4 + i * 0.05 }}>
                                <div className="flex items-center gap-3 mb-2">
                                    <span className="text-xl">{ll.emoji}</span>
                                    <span className="text-sm font-medium text-white flex-1">{ll.language}</span>
                                    <span className="text-lg font-light text-white">{ll.score}%</span>
                                </div>
                                <div className="h-2 bg-white/[0.03] rounded-full overflow-hidden mb-2">
                                    <motion.div initial={{ width: 0 }} animate={{ width: `${ll.score}%` }}
                                        transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                                        className="h-full rounded-full bg-gradient-to-r from-pink-500/50 to-rose-500/50" />
                                </div>
                                <p className="text-xs text-white/20 leading-relaxed">{ll.note}</p>
                            </motion.div>
                        ))}
                    </div>
                    <div className="mt-6 pt-4 border-t border-white/[0.04] text-center">
                        <MessageCircle className="w-4 h-4 text-white/10 mx-auto mb-2" />
                        <p className="text-xs text-white/15 italic">"We don't love in the same language. Learning your partner's language is the first act of real love."</p>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

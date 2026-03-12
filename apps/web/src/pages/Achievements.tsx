import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Crown, Flame, Diamond, Heart, Zap, Award, Target, Lock, CheckCircle, Users, Filter, TrendingUp } from 'lucide-react';

interface BadgeData {
    id: string;
    icon: React.ComponentType<{ className?: string }>;
    name: string;
    description: string;
    requirement: string;
    unlocked: boolean;
    rarity: 'common' | 'rare' | 'epic' | 'legendary';
    unlockedAt?: string;
}

const BADGES: BadgeData[] = [
    { id: 'first-sync', icon: Star, name: 'First Reflection', description: 'Completed your first Oracle Sync', requirement: 'Complete 1 daily sync', unlocked: true, rarity: 'common', unlockedAt: '2026-02-11' },
    { id: 'streak-3', icon: Flame, name: 'Three-Day Fire', description: 'Maintained a 3-day streak', requirement: '3 consecutive daily syncs', unlocked: true, rarity: 'common', unlockedAt: '2026-02-13' },
    { id: 'streak-7', icon: Flame, name: 'Week Warrior', description: 'An entire week of honesty', requirement: '7 consecutive daily syncs', unlocked: true, rarity: 'rare', unlockedAt: '2026-02-17' },
    { id: 'first-match', icon: Heart, name: 'Soul Resonance', description: 'Your first match above 70% resonance', requirement: 'Get matched with score ≥ 70%', unlocked: true, rarity: 'common', unlockedAt: '2026-02-14' },
    { id: 'pattern', icon: Zap, name: 'Pattern Awakened', description: 'AI detected your first behavioral pattern', requirement: 'Complete 14 daily syncs', unlocked: false, rarity: 'rare' },
    { id: 'streak-21', icon: Target, name: 'Habit Master', description: '21 days forms a habit. You formed truth.', requirement: '21 consecutive daily syncs', unlocked: false, rarity: 'epic' },
    { id: 'silver', icon: Award, name: 'Silver Ascended', description: 'Promoted to Silver tier', requirement: 'Reach Silver tier', unlocked: false, rarity: 'rare' },
    { id: 'voucher', icon: Users, name: 'Trust Builder', description: 'Vouched for 5 connections in your network', requirement: 'Vouch for 5 people', unlocked: false, rarity: 'rare' },
    { id: 'gold', icon: Crown, name: 'Golden Soul', description: 'Top 10% consistency across all users', requirement: 'Reach Gold tier', unlocked: false, rarity: 'epic' },
    { id: 'streak-60', icon: Crown, name: 'Unbreakable', description: '60 days. Your commitment is extraordinary.', requirement: '60 consecutive daily syncs', unlocked: false, rarity: 'epic' },
    { id: 'diamond', icon: Diamond, name: 'Diamond Soul', description: 'The rarest tier. You are the real you.', requirement: 'Complete the full 90-day journey', unlocked: false, rarity: 'legendary' },
    { id: 'deep-writer', icon: Star, name: 'Deep Thinker', description: 'Wrote over 200 words in a single reflection', requirement: 'Single reflection ≥ 200 words', unlocked: false, rarity: 'rare' },
    { id: 'explorer-10', icon: Target, name: 'First Explorer', description: 'You\'ve tried 10 different self-discovery tools', requirement: 'Explore 10 different tools', unlocked: true, rarity: 'common', unlockedAt: '2026-02-18' },
    { id: 'explorer-30', icon: Target, name: 'Deep Diver', description: '30 tools explored — you\'re serious about this', requirement: 'Explore 30 different tools', unlocked: true, rarity: 'rare', unlockedAt: '2026-02-21' },
    { id: 'explorer-60', icon: Diamond, name: 'Total Self-Archaeologist', description: 'Every tool explored. You\'ve mapped the full terrain.', requirement: 'Explore all 60+ tools', unlocked: false, rarity: 'legendary' },
    { id: 'ritual-7', icon: Award, name: 'Ritual Keeper', description: 'Completed the Daily Ritual 7 times', requirement: 'Complete 7 Daily Rituals', unlocked: false, rarity: 'rare' },
    { id: 'shadow-deep', icon: Zap, name: 'Shadow Integrator', description: 'Completed all shadow work modules', requirement: 'Use Shadow Work, Inner Critic, Projections, and Archetypes', unlocked: false, rarity: 'epic' },
    { id: 'breath-master', icon: Heart, name: 'Breath Master', description: '30 breathwork sessions completed', requirement: 'Complete 30 breathwork sessions', unlocked: false, rarity: 'epic' },
];

const rarityConfig = {
    common: { bg: 'bg-slate-500/10', border: 'border-slate-500/15', text: 'text-white/30', label: 'Common', glow: '' },
    rare: { bg: 'bg-blue-500/10', border: 'border-blue-500/15', text: 'text-blue-400', label: 'Rare', glow: '' },
    epic: { bg: 'bg-purple-500/10', border: 'border-purple-500/15', text: 'text-purple-400', label: 'Epic', glow: 'shadow-[0_0_20px_rgba(147,51,234,0.1)]' },
    legendary: { bg: 'bg-amber-500/10', border: 'border-amber-500/15', text: 'text-amber-400', label: 'Legendary', glow: 'shadow-[0_0_25px_rgba(245,158,11,0.15)]' },
};

export default function Achievements() {
    const navigate = useNavigate();
    const [filter, setFilter] = useState<string>('all');

    const unlocked = BADGES.filter(b => b.unlocked).length;
    const total = BADGES.length;
    const progress = (unlocked / total) * 100;
    const rare = BADGES.filter(b => b.unlocked && b.rarity !== 'common').length;
    const nextBadge = BADGES.find(b => !b.unlocked);

    const displayed = filter === 'all' ? BADGES : filter === 'unlocked' ? BADGES.filter(b => b.unlocked) : filter === 'locked' ? BADGES.filter(b => !b.unlocked) : BADGES.filter(b => b.rarity === filter);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-purple-950/20 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-15%] right-[-10%] w-[40%] h-[40%] bg-amber-950/10 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-4xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div>
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Achievements</h1>
                        <p className="text-xs text-white/20 mt-0.5">Your badges of authenticity</p>
                    </div>
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: Award, label: 'Unlocked', value: `${unlocked}/${total}`, accent: 'text-indigo-400' },
                        { icon: Star, label: 'Rare+', value: String(rare), accent: 'text-blue-400' },
                        { icon: TrendingUp, label: 'Progress', value: `${progress.toFixed(0)}%`, accent: 'text-emerald-400' },
                        { icon: Target, label: 'Next', value: nextBadge?.name.split(' ')[0] || '—', accent: 'text-amber-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Progress Bar */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-6 mb-6">
                    <div className="flex items-center justify-between mb-3">
                        <div>
                            <span className="text-3xl font-light text-white">{unlocked}</span>
                            <span className="text-sm text-white/20 ml-1">/ {total} unlocked</span>
                        </div>
                        <span className="text-xs text-indigo-400 font-semibold">{progress.toFixed(0)}%</span>
                    </div>
                    <div className="h-2 bg-white/[0.03] rounded-full overflow-hidden">
                        <motion.div initial={{ width: 0 }} animate={{ width: `${progress}%` }}
                            transition={{ duration: 1.5, ease: 'easeOut' }}
                            className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500" />
                    </div>
                </motion.div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-2 mb-5 flex-wrap">
                    <Filter className="w-3.5 h-3.5 text-white/15 shrink-0" />
                    {[{ key: 'all', label: 'All' }, { key: 'unlocked', label: 'Unlocked' }, { key: 'locked', label: 'Locked' }, { key: 'rare', label: 'Rare' }, { key: 'epic', label: 'Epic' }, { key: 'legendary', label: 'Legendary' }].map(f => (
                        <button key={f.key} onClick={() => setFilter(f.key)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.15em] whitespace-nowrap transition-all ${filter === f.key ? 'bg-white/[0.05] text-white' : 'bg-white/[0.02] text-white/20'}`}>
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* Badge Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <AnimatePresence mode="popLayout">
                        {displayed.map((badge, i) => {
                            const rc = rarityConfig[badge.rarity];
                            return (
                                <motion.div key={badge.id} layout initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: 0.03 * i }}
                                    className={`relative rounded-2xl border p-5 transition-all ${badge.unlocked
                                        ? `${rc.border} bg-white/[0.02] hover:bg-white/[0.03] ${rc.glow}`
                                        : 'border-white/[0.03] bg-white/[0.005] opacity-50'
                                        }`}>
                                    <div className="flex items-start gap-3">
                                        <div className={`p-2.5 rounded-xl ${badge.unlocked ? rc.bg : 'bg-white/[0.03]'}`}>
                                            {badge.unlocked ? (
                                                <badge.icon className={`w-5 h-5 ${rc.text}`} />
                                            ) : (
                                                <Lock className="w-5 h-5 text-white/15" />
                                            )}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1">
                                                <h4 className={`text-sm font-medium ${badge.unlocked ? 'text-white' : 'text-white/15'}`}>
                                                    {badge.name}
                                                </h4>
                                                {badge.unlocked && <CheckCircle className="w-3.5 h-3.5 text-emerald-400 shrink-0" />}
                                            </div>
                                            <p className={`text-xs leading-relaxed ${badge.unlocked ? 'text-white/30' : 'text-white/15'}`}>
                                                {badge.unlocked ? badge.description : badge.requirement}
                                            </p>
                                            <div className="flex items-center gap-2 mt-2">
                                                <span className={`text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-0.5 rounded-md border ${rc.bg} ${rc.border} ${rc.text}`}>
                                                    {rc.label}
                                                </span>
                                                {badge.unlockedAt && (
                                                    <span className="text-[10px] text-white/15">
                                                        {new Date(badge.unlockedAt).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>

                {/* Achievement Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <TrendingUp className="w-3.5 h-3.5 text-purple-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Achievement Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        You've unlocked <span className="text-indigo-300 font-medium">{unlocked} of {total}</span> achievements ({progress.toFixed(0)}%), including <span className="text-blue-300 font-medium">{rare} rare+</span> badges.
                        {nextBadge
                            ? <> Next up: <span className="text-amber-300 font-medium">{nextBadge.name}</span> — {nextBadge.requirement}.</>
                            : <> <span className="text-white font-medium">You've completed them all. Legendary.</span></>
                        }
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

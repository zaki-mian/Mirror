import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ShieldCheck, ShieldAlert, ShieldOff, AlertTriangle, TrendingUp, ChevronDown, Zap, CheckCircle2 } from 'lucide-react';

interface BoundaryArea {
    area: string;
    emoji: string;
    strength: 'strong' | 'porous' | 'rigid';
    score: number;
    description: string;
    behaviors: string[];
    improvement: string;
}

const BOUNDARIES: BoundaryArea[] = [
    { area: 'Time & Energy', emoji: '⏰', strength: 'porous', score: 35, description: 'You say yes to protect relationships, then resent the commitments.', behaviors: ['Agreeing to meetings you don\'t want to attend', 'Checking work messages during personal time', 'Over-explaining when you decline'], improvement: 'Practice the "Let me check my calendar" response. Buy yourself 24 hours before committing.' },
    { area: 'Emotional', emoji: '💧', strength: 'porous', score: 42, description: 'You absorb other people\'s emotions like a sponge. Their anxiety becomes yours.', behaviors: ['Feeling responsible for others\' moods', 'Unable to enjoy yourself if someone nearby is upset', 'Taking on others\' problems as personal projects'], improvement: 'Practice asking: "Is this feeling mine?" before reacting.' },
    { area: 'Intellectual', emoji: '🧠', strength: 'strong', score: 78, description: 'You know what you think and you\'re comfortable disagreeing. Your intellectual boundaries are healthy.', behaviors: ['Holding your position in debates without aggression', 'Acknowledging when someone changes your mind', 'Not personalizing intellectual disagreements'], improvement: 'Continue strengthening this. Your intellectual confidence can model emotional boundaries.' },
    { area: 'Material / Financial', emoji: '💰', strength: 'strong', score: 72, description: 'You\'re clear about money. You lend rarely and with intention.', behaviors: ['Splitting bills without awkwardness', 'Saying no to lending without guilt', 'Not using gifts as relationship insurance'], improvement: 'Watch for using financial generosity as a substitute for emotional vulnerability.' },
    { area: 'Physical', emoji: '🤝', strength: 'strong', score: 68, description: 'You\'re generally comfortable with physical boundaries. You know your space requirements.', behaviors: ['Clear about personal space', 'Can say no to unwanted physical contact', 'Good at reading others\' boundary signals'], improvement: 'Move from non-verbal to verbal boundary setting.' },
    { area: 'Digital', emoji: '📱', strength: 'porous', score: 30, description: 'Your weakest boundary. You\'re always available, always reachable, always responsive.', behaviors: ['Responding to messages within minutes', 'Feeling anxious when unable to check notifications', 'Allowing work communication to bleed into every hour'], improvement: 'Set phone-free zones (bedroom, meals, first hour of morning).' },
    { area: 'Sexual / Intimate', emoji: '❤️‍🔥', strength: 'rigid', score: 55, description: 'Rigid, not strong. You\'ve built walls instead of filters.', behaviors: ['All-or-nothing approach to physical intimacy', 'Difficulty communicating preferences', 'Using withdrawal as a boundary instead of words'], improvement: 'Practice verbalizing preferences in small ways before large ones.' },
];

const SC = {
    strong: { label: 'Strong', color: 'text-emerald-400', bg: 'bg-emerald-500/10', border: 'border-emerald-500/15', Icon: ShieldCheck },
    porous: { label: 'Porous', color: 'text-amber-400', bg: 'bg-amber-500/10', border: 'border-amber-500/15', Icon: ShieldAlert },
    rigid: { label: 'Rigid', color: 'text-rose-400', bg: 'bg-rose-500/10', border: 'border-rose-500/15', Icon: ShieldOff },
};
type FK = 'all' | 'strong' | 'porous' | 'rigid';

export default function BoundaryMap() {
    const navigate = useNavigate();
    const [filter, setFilter] = useState<FK>('all');
    const [exp, setExp] = useState<string | null>(null);
    const [improved, setImproved] = useState<Set<string>>(new Set());

    const avg = Math.round(BOUNDARIES.reduce((s, b) => s + b.score, 0) / BOUNDARIES.length);
    const counts = { strong: BOUNDARIES.filter(b => b.strength === 'strong').length, porous: BOUNDARIES.filter(b => b.strength === 'porous').length, rigid: BOUNDARIES.filter(b => b.strength === 'rigid').length };
    const filtered = filter === 'all' ? BOUNDARIES : BOUNDARIES.filter(b => b.strength === filter);
    const toggle = (a: string) => setImproved(p => { const n = new Set(p); n.has(a) ? n.delete(a) : n.add(a); return n; });

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-cyan-950/10 rounded-full blur-[160px]" />
            </div>
            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Boundary Map</h1>
                        <p className="text-xs text-white/20 mt-0.5">Where you're protected, exposed, or walled off</p>
                    </div>
                    <ShieldCheck className="w-6 h-6 text-cyan-400/40" />
                </header>

                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: ShieldCheck, label: 'Avg Score', value: `${avg}%`, accent: 'text-cyan-400' },
                        { icon: ShieldCheck, label: 'Strong', value: String(counts.strong), accent: 'text-emerald-400' },
                        { icon: ShieldAlert, label: 'Porous', value: String(counts.porous), accent: 'text-amber-400' },
                        { icon: ShieldOff, label: 'Rigid', value: String(counts.rigid), accent: 'text-rose-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mb-6 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold mb-3">Boundary Health</p>
                    <div className="flex gap-1 h-3 rounded-full overflow-hidden">
                        {(['strong', 'porous', 'rigid'] as const).map((k, i) => (
                            <motion.div key={k} initial={{ width: 0 }} animate={{ width: `${(counts[k] / BOUNDARIES.length) * 100}%` }}
                                transition={{ duration: 0.8, delay: i * 0.1 }}
                                className={`h-full ${k === 'strong' ? 'bg-emerald-500/30' : k === 'porous' ? 'bg-amber-500/30' : 'bg-rose-500/30'}`} />
                        ))}
                    </div>
                    <div className="flex gap-4 mt-2">
                        <span className="text-[9px] text-emerald-400">Strong {counts.strong}</span>
                        <span className="text-[9px] text-amber-400">Porous {counts.porous}</span>
                        <span className="text-[9px] text-rose-400">Rigid {counts.rigid}</span>
                    </div>
                </motion.div>

                <div className="flex gap-2 mb-5">
                    {([{ key: 'all' as FK, label: 'All' }, { key: 'strong' as FK, label: 'Strong' }, { key: 'porous' as FK, label: 'Porous' }, { key: 'rigid' as FK, label: 'Rigid' }]).map(f => (
                        <button key={f.key} onClick={() => setFilter(f.key)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-medium transition-all ${filter === f.key ? 'bg-white/[0.1] text-white border border-white/[0.1]' : 'bg-white/[0.02] text-white/20 border border-white/[0.04]'}`}>
                            {f.label}
                        </button>
                    ))}
                </div>

                <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                        {filtered.map((b, i) => {
                            const c = SC[b.strength]; const isExp = exp === b.area; const isImp = improved.has(b.area);
                            return (
                                <motion.div key={b.area} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: 0.05 + i * 0.04 }}
                                    className={`rounded-2xl border overflow-hidden ${isImp ? 'border-emerald-500/15 bg-emerald-500/[0.01]' : `${c.border} bg-white/[0.015]`}`}>
                                    <button onClick={() => setExp(isExp ? null : b.area)} className="w-full p-5 text-left hover:bg-white/[0.02] transition-colors">
                                        <div className="flex items-center gap-3 mb-2">
                                            <span className="text-xl">{b.emoji}</span>
                                            <div className="flex-1"><div className="flex items-center gap-2 flex-wrap">
                                                <span className="text-sm font-medium text-white">{b.area}</span>
                                                <span className={`text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-0.5 rounded ${c.color} ${c.bg}`}>{c.label}</span>
                                                {isImp && <span className="text-[8px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-bold uppercase">Practicing</span>}
                                            </div></div>
                                            <c.Icon className={`w-5 h-5 ${c.color} shrink-0`} />
                                            <ChevronDown className={`w-4 h-4 text-white/15 shrink-0 transition-transform ${isExp ? 'rotate-180' : ''}`} />
                                        </div>
                                        <div className="h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
                                            <motion.div initial={{ width: 0 }} animate={{ width: `${b.score}%` }} transition={{ duration: 1, delay: 0.2 + i * 0.1 }}
                                                className="h-full rounded-full" style={{ backgroundColor: b.strength === 'strong' ? 'rgba(52,211,153,0.5)' : b.strength === 'porous' ? 'rgba(251,191,36,0.5)' : 'rgba(244,63,94,0.5)' }} />
                                        </div>
                                    </button>
                                    <AnimatePresence>
                                        {isExp && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                                <div className="px-5 pb-5 border-t border-white/[0.04] pt-4 space-y-3">
                                                    <p className="text-xs text-white/30 leading-relaxed">{b.description}</p>
                                                    <div><div className="flex items-center gap-2 mb-1"><AlertTriangle className="w-3 h-3 text-white/20" /><p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.15em]">Behavioral Signs</p></div>
                                                        <div className="space-y-1">{b.behaviors.map((bh, bi) => (<p key={bi} className="text-[10px] text-white/20 flex items-start gap-1.5"><span className="w-1 h-1 rounded-full bg-white/10 shrink-0 mt-1" />{bh}</p>))}</div></div>
                                                    <div className="rounded-xl bg-emerald-500/[0.04] border border-emerald-500/10 p-3">
                                                        <div className="flex items-center gap-1.5 mb-1"><TrendingUp className="w-3 h-3 text-emerald-400" /><p className="text-[9px] font-bold text-emerald-400 uppercase tracking-[0.15em]">Growth Direction</p></div>
                                                        <p className="text-[10px] text-white/30 leading-relaxed">{b.improvement}</p>
                                                    </div>
                                                    <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} onClick={(e) => { e.stopPropagation(); toggle(b.area); }}
                                                        className={`w-full py-2 rounded-xl border text-[10px] font-medium flex items-center justify-center gap-1.5 transition-all ${isImp ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400' : 'border-white/[0.04] bg-white/[0.02] text-white/20 hover:text-white'}`}>
                                                        <CheckCircle2 className="w-3 h-3" />{isImp ? 'Practicing ✓' : 'Start Practicing'}
                                                    </motion.button>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>

                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <Zap className="w-3.5 h-3.5 text-cyan-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Boundary Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        Your <span className="text-amber-300 font-medium">porous boundaries</span> (Time, Emotional, Digital) share a pattern:
                        you prioritize others' needs over your own. Your <span className="text-emerald-300 font-medium">strong boundaries</span> exist where stakes feel impersonal.
                        The growth edge: applying the same firmness to <span className="text-white font-medium">emotional</span> territory.
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

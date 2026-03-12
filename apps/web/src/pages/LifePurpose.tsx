import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Compass, Star, Flame, Eye, Target, CheckCircle2, Sparkles, Heart, Zap } from 'lucide-react';

export default function LifePurpose() {
    const navigate = useNavigate();
    const [activePillars, setActivePillars] = useState<Set<string>>(new Set());

    const synthesisData = {
        coreValues: ['Authenticity', 'Depth', 'Growth', 'Connection', 'Truth'],
        archetypeGifts: ['Seeker\'s hunger for meaning', 'Sage\'s love of understanding', 'Creator\'s drive to make'],
        peakPatterns: ['Flow states during creative work', 'Aliveness peaks during radical honesty', 'Transcendence in ego dissolution'],
        fearReveals: ['Fear of Rejection → authentic connection', 'Fear of Meaninglessness → purpose', 'Fear of Being Ordinary → significance'],
        shadowGifts: ['Envy → unexplored creative potential', 'Anger → deepest values violated', 'Sadness → what you truly love'],
    };

    const purposeStatement = '"I exist to explore the depths of human experience and translate that into connection, creation, and truth."';

    const lifeMission = [
        { pillar: 'Create', emoji: '🎨', description: 'Turn inner experience into outer expression — creation is how you process being alive.', alignment: 78 },
        { pillar: 'Connect', emoji: '🤝', description: 'Build relationships of radical depth. Be the person who makes others feel safe enough to be honest.', alignment: 85 },
        { pillar: 'Seek', emoji: '🔍', description: 'Never stop asking the uncomfortable questions. Follow the curiosity, especially into darkness.', alignment: 92 },
        { pillar: 'Embody', emoji: '🧘', description: 'Close the gap between knowing and being. Wisdom is not what you learn — it\'s what you live.', alignment: 67 },
    ];

    const overallAlignment = Math.round(lifeMission.reduce((s, p) => s + p.alignment, 0) / lifeMission.length);

    const togglePillar = (p: string) => {
        setActivePillars(prev => { const n = new Set(prev); n.has(p) ? n.delete(p) : n.add(p); return n; });
    };

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-amber-950/10 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Life Purpose</h1>
                        <p className="text-xs text-white/20 mt-0.5">Everything you've discovered — synthesized into why you're here</p>
                    </div>
                    <motion.div animate={{ rotate: [0, 360] }} transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}>
                        <Compass className="w-6 h-6 text-amber-400/40" />
                    </motion.div>
                </header>

                {/* Stats */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: Target, label: 'Pillars', value: '4', accent: 'text-amber-400' },
                        { icon: Star, label: 'Values', value: '5', accent: 'text-indigo-400' },
                        { icon: Heart, label: 'Alignment', value: `${overallAlignment}%`, accent: 'text-pink-400' },
                        { icon: Sparkles, label: 'Active', value: `${activePillars.size}/4`, accent: 'text-emerald-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Purpose Statement */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-[2rem] border border-amber-500/15 bg-amber-500/[0.02] p-10 mb-8 text-center">
                    <motion.div animate={{ scale: [1, 1.05, 1] }} transition={{ duration: 4, repeat: Infinity }}>
                        <Flame className="w-8 h-8 text-amber-400/50 mx-auto mb-4" />
                    </motion.div>
                    <p className="text-[10px] text-amber-400 font-bold uppercase tracking-[0.3em] mb-4">Your Purpose Statement</p>
                    <p className="text-lg font-light text-white leading-relaxed italic max-w-xl mx-auto">{purposeStatement}</p>
                    <p className="text-[10px] text-white/15 mt-4">Synthesized from values, archetypes, fears, peak experiences, and shadow work</p>
                    <div className="mt-6 flex items-center justify-center gap-4">
                        <div className="relative w-16 h-16">
                            <svg viewBox="0 0 100 100" className="w-full h-full -rotate-90">
                                <circle cx="50" cy="50" r="42" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="6" />
                                <motion.circle cx="50" cy="50" r="42" fill="none" stroke="#f59e0b" strokeWidth="6" strokeLinecap="round"
                                    strokeDasharray={`${2 * Math.PI * 42}`}
                                    initial={{ strokeDashoffset: 2 * Math.PI * 42 }}
                                    animate={{ strokeDashoffset: 2 * Math.PI * 42 * (1 - overallAlignment / 100) }}
                                    transition={{ duration: 1.5, delay: 0.3 }} />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <span className="text-sm font-light text-amber-300">{overallAlignment}%</span>
                            </div>
                        </div>
                        <div className="text-left">
                            <p className="text-xs text-amber-300 font-medium">Purpose Alignment</p>
                            <p className="text-[10px] text-white/15">How closely you're living your purpose</p>
                        </div>
                    </div>
                </motion.div>

                {/* Source Data */}
                <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-4 px-1 flex items-center gap-2">
                    <Eye className="w-3.5 h-3.5" /> How We Arrived Here
                </h3>
                <div className="grid grid-cols-2 gap-3 mb-8">
                    {[
                        { title: 'Core Values', color: 'text-indigo-400', items: synthesisData.coreValues, tags: true },
                        { title: 'Archetype Gifts', color: 'text-violet-400', items: synthesisData.archetypeGifts, tags: false },
                        { title: 'Peak Patterns', color: 'text-amber-400', items: synthesisData.peakPatterns, tags: false },
                        { title: 'Fear Reveals', color: 'text-rose-400', items: synthesisData.fearReveals, tags: false },
                    ].map((sec, idx) => (
                        <motion.div key={sec.title} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 + idx * 0.05 }}
                            className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-4">
                            <p className={`text-[9px] font-bold ${sec.color} uppercase tracking-[0.2em] mb-2`}>{sec.title}</p>
                            {sec.tags
                                ? <div className="flex flex-wrap gap-1">{sec.items.map(v => <span key={v} className="text-[9px] px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300">{v}</span>)}</div>
                                : sec.items.map(item => <p key={item} className="text-[10px] text-white/30 mb-1">• {item}</p>)
                            }
                        </motion.div>
                    ))}
                </div>

                {/* Mission Pillars */}
                <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-4 px-1 flex items-center gap-2">
                    <Target className="w-3.5 h-3.5" /> Mission Pillars
                </h3>
                <div className="space-y-3">
                    {lifeMission.map((pillar, i) => {
                        const isActive = activePillars.has(pillar.pillar);
                        return (
                            <motion.div key={pillar.pillar} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + i * 0.06 }}
                                className={`rounded-2xl border p-5 ${isActive ? 'border-emerald-500/15 bg-emerald-500/[0.02]' : 'border-amber-500/10 bg-amber-500/[0.02]'}`}>
                                <div className="flex items-start gap-4">
                                    <span className="text-2xl">{pillar.emoji}</span>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <h4 className="text-sm font-medium text-amber-300">{pillar.pillar}</h4>
                                            {isActive && <span className="text-[8px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-bold uppercase">Active</span>}
                                        </div>
                                        <p className="text-xs text-white/30 leading-relaxed mb-3">{pillar.description}</p>
                                        <div className="flex items-center gap-2">
                                            <div className="flex-1 h-1.5 bg-white/[0.03] rounded-full overflow-hidden">
                                                <motion.div initial={{ width: 0 }} animate={{ width: `${pillar.alignment}%` }}
                                                    transition={{ duration: 0.8, delay: 0.4 + i * 0.1 }}
                                                    className="h-full rounded-full bg-gradient-to-r from-amber-500/50 to-orange-400/30" />
                                            </div>
                                            <span className="text-[10px] text-white/20 font-mono w-8 text-right">{pillar.alignment}%</span>
                                        </div>
                                    </div>
                                </div>
                                <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }} onClick={() => togglePillar(pillar.pillar)}
                                    className={`mt-3 w-full py-2 rounded-xl border text-[10px] font-medium flex items-center justify-center gap-1.5 transition-all ${isActive ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400' : 'border-white/[0.04] bg-white/[0.02] text-white/20 hover:text-white'}`}>
                                    <CheckCircle2 className="w-3 h-3" /> {isActive ? 'Actively Pursuing ✓' : 'Mark as Active Focus'}
                                </motion.button>
                            </motion.div>
                        );
                    })}
                </div>

                {/* Shadow Gifts */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-5 mt-6">
                    <div className="flex items-center gap-2 mb-3"><Star className="w-3.5 h-3.5 text-white/20" /><p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.2em]">Hidden in Your Shadows</p></div>
                    {synthesisData.shadowGifts.map(g => <p key={g} className="text-xs text-white/30 leading-relaxed mb-1">• {g}</p>)}
                </motion.div>

                {/* Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3"><Zap className="w-3.5 h-3.5 text-amber-400" /><span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Purpose Insight</span></div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        Strongest pillar: <span className="text-amber-300 font-medium">Seek (92%)</span>. Weakest: <span className="text-amber-300 font-medium">Embody (67%)</span> — the gap between knowing and being is your growth edge.
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

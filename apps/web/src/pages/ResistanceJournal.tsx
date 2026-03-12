import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ShieldOff, ChevronRight, Send, Pen, Zap, AlertTriangle, CheckCircle2, TrendingUp, Target } from 'lucide-react';

interface ResistanceEntry {
    id: string;
    area: string;
    emoji: string;
    resistanceLevel: number;
    whatYouReResisting: string;
    howItManifests: string;
    whatResistanceProtects: string;
    whatsBeneathIt: string;
}

const RESISTANCES: ResistanceEntry[] = [
    { id: 'vulnerability', area: 'Emotional Vulnerability', emoji: '🛡️', resistanceLevel: 85, whatYouReResisting: 'Showing your real feelings to the people who matter most. Asking for what you need directly instead of hinting. Admitting when something hurts.', howItManifests: 'You deflect with humor. You change the subject. You say "I\'m fine" on autopilot. Your throat constricts when truth approaches your lips.', whatResistanceProtects: 'Against the possibility of being seen and then rejected. If you don\'t show the real you, the real you can\'t get hurt.', whatsBeneathIt: 'A desperate desire to be truly known. The resistance is proportional to how much you want the very thing you\'re blocking. You resist vulnerability because you want connection so badly that losing it would be devastating.' },
    { id: 'rest', area: 'Rest & Stillness', emoji: '😴', resistanceLevel: 78, whatYouReResisting: 'Doing nothing. Sitting with yourself without distraction. Taking a day off without guilt. Sleeping enough.', howItManifests: 'You check your phone the moment you sit down. You add items to your to-do list while "relaxing." You feel anxious during unscheduled time. Vacation feels like a word for someone else.', whatResistanceProtects: 'Against the feelings that surface in quiet. When you stop moving, the emotions you\'ve been outrunning catch up. Busyness is the most socially acceptable form of emotional avoidance.', whatsBeneathIt: 'Deep exhaustion and a longing for permission. You want to rest but believe you haven\'t earned it yet. The paradox: you\'re too tired to stop.' },
    { id: 'commitment', area: 'Deep Commitment', emoji: '💍', resistanceLevel: 72, whatYouReResisting: 'Fully committing to one path, one person, one identity. Keeping your options open feels like freedom but functions as avoidance.', howItManifests: 'You research endlessly before deciding. You keep one foot out of every door. You\'re attracted to novelty and bored by consistency.', whatResistanceProtects: 'Against the death of possibility. Choosing one thing means mourning all the things you didn\'t choose. Commitment means accepting that your life can\'t contain everything.', whatsBeneathIt: 'A desire for ONE thing to matter completely. You resist commitment because finding it would mean no more searching — and searching has become your identity.' },
    { id: 'success', area: 'Visible Success', emoji: '🏆', resistanceLevel: 65, whatYouReResisting: 'Being noticed for your accomplishments. Accepting praise without deflecting. Allowing yourself to succeed visibly.', howItManifests: 'You downplay achievements. You self-deprecate before anyone else can. You unconsciously sabotage when things start going well. You attribute success to luck, never skill.', whatResistanceProtects: 'Against the exposure that comes with success. Failure is private. Success is public. Public means visible. Visible means judgeable.', whatsBeneathIt: 'A desire to be recognized AND a terror of what recognition requires — sustained authenticity under observation. You want to be seen but not watched.' },
    { id: 'forgiveness', area: 'Forgiving Yourself', emoji: '🪞', resistanceLevel: 70, whatYouReResisting: 'Releasing guilt for past mistakes. Treating your past self with the compassion you\'d give a friend. Accepting that you did the best you could with what you knew.', howItManifests: 'You replay old conversations. You cringe at past versions of yourself. You hold yourself to current standards for historical decisions. Your mind returns to specific moments with forensic detail.', whatResistanceProtects: 'Against repeating the mistake. Your psyche believes that if you forgive yourself, you\'ll lose the lesson. Self-punishment feels like self-improvement.', whatsBeneathIt: 'A grief for who you could have been. The resistance to self-forgiveness is actually mourning — mourning the version of you that would have existed if you\'d known then what you know now.' },
];

export default function ResistanceJournal() {
    const navigate = useNavigate();
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [journal, setJournal] = useState('');
    const [saved, setSaved] = useState(false);
    const [confrontedIds, setConfrontedIds] = useState<Set<string>>(new Set());

    const handleSave = () => {
        if (journal.trim() && expandedId) {
            setSaved(true);
            setConfrontedIds(prev => new Set(prev).add(expandedId));
            setTimeout(() => setSaved(false), 2000);
        }
    };

    const avgResistance = Math.round(RESISTANCES.reduce((s, r) => s + r.resistanceLevel, 0) / RESISTANCES.length);
    const highResistance = RESISTANCES.filter(r => r.resistanceLevel >= 75).length;

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-white/[0.03]/10 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Resistance Journal</h1>
                        <p className="text-xs text-white/20 mt-0.5">What you resist persists — what you examine dissolves</p>
                    </div>
                    <ShieldOff className="w-6 h-6 text-white/30/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: ShieldOff, label: 'Areas', value: String(RESISTANCES.length), accent: 'text-white/30' },
                        { icon: AlertTriangle, label: 'High', value: String(highResistance), accent: 'text-rose-400' },
                        { icon: Target, label: 'Avg Level', value: `${avgResistance}%`, accent: 'text-amber-400' },
                        { icon: CheckCircle2, label: 'Confronted', value: `${confrontedIds.size}/${RESISTANCES.length}`, accent: 'text-emerald-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Resistance Distribution */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.05 }}
                    className="mb-6 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold mb-3">Resistance Levels</p>
                    <div className="space-y-1.5">
                        {RESISTANCES.map((r, i) => (
                            <div key={r.id} className="flex items-center gap-2">
                                <span className="text-[10px] text-white/20 w-28 truncate">{r.area}</span>
                                <div className="flex-1 h-2 bg-white/[0.03] rounded-full overflow-hidden">
                                    <motion.div initial={{ width: 0 }} animate={{ width: `${r.resistanceLevel}%` }}
                                        transition={{ duration: 0.8, delay: 0.1 + i * 0.08 }}
                                        className="h-full rounded-full"
                                        style={{ backgroundColor: r.resistanceLevel >= 75 ? 'rgba(244,63,94,0.4)' : r.resistanceLevel >= 65 ? 'rgba(251,191,36,0.4)' : 'rgba(148,163,184,0.3)' }} />
                                </div>
                                <span className="text-[9px] text-white/20 w-8 text-right">{r.resistanceLevel}%</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Intro */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.02] p-6 mb-6">
                    <p className="text-sm text-white/30 leading-relaxed">
                        <span className="text-white font-medium">Steven Pressfield calls it "The Resistance"</span> — the invisible force that opposes any act of growth. The areas where you feel the most resistance are precisely the areas where your greatest transformation is waiting.
                    </p>
                </motion.div>

                {/* Resistance Cards */}
                <div className="space-y-3">
                    <AnimatePresence mode="popLayout">
                        {RESISTANCES.map((res, i) => {
                            const expanded = expandedId === res.id;
                            const confronted = confrontedIds.has(res.id);
                            return (
                                <motion.div key={res.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 + i * 0.05 }}
                                    className={`rounded-2xl border overflow-hidden ${confronted ? 'border-emerald-500/15 bg-emerald-500/[0.01]' : 'border-white/[0.04] bg-white/[0.015]'}`}>
                                    <button onClick={() => { setExpandedId(expanded ? null : res.id); setJournal(''); setSaved(false); }}
                                        className="w-full p-5 text-left hover:bg-white/[0.02] transition-colors flex items-center gap-4">
                                        <span className="text-2xl">{res.emoji}</span>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-0.5 flex-wrap">
                                                <span className="text-sm font-medium text-white">{res.area}</span>
                                                <span className={`text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-0.5 rounded ${res.resistanceLevel >= 75 ? 'text-rose-400 bg-rose-500/10' : 'text-amber-400 bg-amber-500/10'}`}>
                                                    {res.resistanceLevel}%
                                                </span>
                                                {confronted && <span className="text-[8px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-bold uppercase">Confronted</span>}
                                            </div>
                                        </div>
                                        <ChevronRight className={`w-5 h-5 text-white/15 shrink-0 transition-transform ${expanded ? 'rotate-90' : ''}`} />
                                    </button>
                                    <AnimatePresence>
                                        {expanded && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                                <div className="px-5 pb-5 border-t border-white/[0.04] pt-5 space-y-3">
                                                    <div className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-4">
                                                        <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.2em] mb-1">What You're Resisting</p>
                                                        <p className="text-xs text-white/30 leading-relaxed">{res.whatYouReResisting}</p>
                                                    </div>
                                                    <div className="rounded-xl bg-rose-500/[0.04] border border-rose-500/10 p-4">
                                                        <div className="flex items-center gap-2 mb-1"><AlertTriangle className="w-3 h-3 text-rose-400" /><p className="text-[9px] font-bold text-rose-400 uppercase tracking-[0.2em]">How It Manifests</p></div>
                                                        <p className="text-xs text-white/30 leading-relaxed">{res.howItManifests}</p>
                                                    </div>
                                                    <div className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-4">
                                                        <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.15em] mb-1">What Resistance Protects</p>
                                                        <p className="text-[10px] text-white/30 leading-relaxed">{res.whatResistanceProtects}</p>
                                                    </div>
                                                    <div className="rounded-xl bg-amber-500/[0.04] border border-amber-500/10 p-4">
                                                        <div className="flex items-center gap-2 mb-1"><Zap className="w-3 h-3 text-amber-400" /><p className="text-[9px] font-bold text-amber-400 uppercase tracking-[0.2em]">What's Beneath It</p></div>
                                                        <p className="text-sm text-white/40 italic leading-relaxed">{res.whatsBeneathIt}</p>
                                                    </div>
                                                    <div>
                                                        <div className="flex items-center gap-1.5 mb-2">
                                                            <Pen className="w-3 h-3 text-white/15" />
                                                            <span className="text-[10px] text-white/15 uppercase tracking-[0.2em]">What would change if you stopped resisting this?</span>
                                                        </div>
                                                        <textarea value={journal} onChange={(e) => { setJournal(e.target.value); setSaved(false); }}
                                                            placeholder="Write freely..."
                                                            className="w-full bg-white/[0.02] border border-white/[0.04] rounded-xl p-4 text-white text-sm min-h-[60px] resize-none focus:outline-none focus:ring-1 focus:ring-slate-500/20 placeholder:text-white/10" />
                                                        <div className="flex justify-end mt-2">
                                                            <button onClick={handleSave} disabled={!journal.trim()}
                                                                className={`px-4 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all disabled:opacity-30 ${saved ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-white/[0.04] text-white border border-white/[0.05]'}`}>
                                                                <Send className="w-3 h-3" /> {saved ? 'Saved ✓' : 'Save'}
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>

                {/* Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <TrendingUp className="w-3.5 h-3.5 text-white/30" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Resistance Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        Your strongest resistance — <span className="text-white font-medium">Emotional Vulnerability (85%)</span> — is
                        also your greatest growth edge. The resistance is a compass: it points directly at the transformation
                        you most need. <span className="text-white font-medium">What you resist, persists. What you confront, transforms.</span>
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

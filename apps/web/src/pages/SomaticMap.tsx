import { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Activity, AlertTriangle, ChevronDown, ChevronUp, CheckCircle2, Zap, Heart } from 'lucide-react';

interface BodyZone {
    zone: string;
    emoji: string;
    location: string;
    emotions: string[];
    sensation: string;
    insight: string;
    release: string;
    intensity: number;
}

const ZONES: BodyZone[] = [
    { zone: 'Jaw & Face', emoji: '😤', location: 'Clenched jaw, tight forehead, pursed lips', emotions: ['Anger', 'Frustration', 'Suppressed expression'], sensation: 'Tightness, grinding, tension headaches', intensity: 72, insight: 'Your jaw carries the words you didn\'t say. Every time you swallowed an honest reaction, your jaw absorbed it.', release: 'Open your mouth wide, stretch your jaw. Make sound — hum, sigh, even yell into a pillow.' },
    { zone: 'Throat', emoji: '🗣️', location: 'Tightness in throat, lump sensation', emotions: ['Fear of speaking truth', 'Grief', 'Unexpressed needs'], sensation: 'Constriction, difficulty swallowing during emotional moments', intensity: 65, insight: 'The "lump in your throat" is real — your body constricting the passage through which truth travels.', release: 'Sing. Chant. Read aloud. The vibration of sound teaches your throat that expression is safe.' },
    { zone: 'Chest & Heart', emoji: '💔', location: 'Center of chest, sternum area', emotions: ['Love', 'Grief', 'Loneliness', 'Betrayal'], sensation: 'Heaviness, aching, pressure, "heartbreak"', intensity: 78, insight: 'Your chest holds your relational history. Every loss, every rejection, every moment of deep love lives here.', release: 'Place your hand on your chest. Breathe into the space beneath it. Let yourself feel without fixing.' },
    { zone: 'Stomach & Gut', emoji: '🤢', location: 'Solar plexus, navel area', emotions: ['Anxiety', 'Dread', 'Intuition', 'Shame'], sensation: 'Butterflies, nausea, knots, "gut feeling"', intensity: 81, insight: 'Your gut has 100 million neurons — it literally thinks. Your "gut feelings" are real intelligence.', release: 'Deep belly breathing. Place both hands on your stomach. Breathe so deeply your hands rise.' },
    { zone: 'Shoulders & Upper Back', emoji: '🏋️', location: 'Trapezius, between shoulder blades', emotions: ['Burden', 'Responsibility', 'Carrying others\' problems'], sensation: 'Chronic tension, tightness, pain between shoulder blades', intensity: 70, insight: 'You carry the world on your shoulders — literally. The pain between your shoulder blades is from bearing weight that isn\'t yours.', release: 'Consciously drop your shoulders right now. Practice: "Is this mine to carry?" If not, let them release.' },
    { zone: 'Hands', emoji: '✊', location: 'Clenched fists, fidgeting fingers', emotions: ['Control', 'Anxiety', 'Helplessness'], sensation: 'Clenching, restlessness, cold hands', intensity: 48, insight: 'Your hands reveal your relationship with control. Clenched = holding on. Cold = blood left for core — threat response.', release: 'Open your hands. Spread your fingers wide. Feel the air between them. Open palms signal safety to your nervous system.' },
    { zone: 'Lower Back & Hips', emoji: '🦴', location: 'Lumbar spine, hip flexors', emotions: ['Fear', 'Financial stress', 'Stored trauma', 'Sexual shame'], sensation: 'Chronic pain, stiffness, feeling "stuck"', intensity: 55, insight: 'The psoas muscle is called the "muscle of the soul." Chronic tightness here means your body is perpetually ready to run.', release: 'Hip-opening stretches. Pigeon pose. Let your hips be heavy. Emotions may surface — let them.' },
];

export default function SomaticMap() {
    const navigate = useNavigate();
    const [expandedZone, setExpandedZone] = useState<string | null>(null);
    const [releasedIds, setReleasedIds] = useState<Set<string>>(new Set());

    const highestIntensity = ZONES.reduce((max, z) => z.intensity > max.intensity ? z : max, ZONES[0]);
    const avgIntensity = Math.round(ZONES.reduce((s, z) => s + z.intensity, 0) / ZONES.length);
    const highZones = ZONES.filter(z => z.intensity >= 70).length;

    const toggleReleased = (zone: string) => {
        setReleasedIds(prev => { const n = new Set(prev); n.has(zone) ? n.delete(zone) : n.add(zone); return n; });
    };

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-rose-950/10 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Somatic Map</h1>
                        <p className="text-xs text-white/20 mt-0.5">Your body keeps the score — here's what it's holding</p>
                    </div>
                    <Activity className="w-6 h-6 text-rose-400/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: Activity, label: 'Zones', value: String(ZONES.length), accent: 'text-rose-400' },
                        { icon: AlertTriangle, label: 'High Tension', value: String(highZones), accent: 'text-amber-400' },
                        { icon: Heart, label: 'Avg Tension', value: `${avgIntensity}%`, accent: 'text-pink-400' },
                        { icon: CheckCircle2, label: 'Released', value: `${releasedIds.size}/${ZONES.length}`, accent: 'text-emerald-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Intro */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-rose-500/10 bg-rose-500/[0.02] p-6 mb-6">
                    <p className="text-sm text-white/30 leading-relaxed">
                        <span className="text-rose-300 font-medium">"The body keeps the score."</span> — Bessel van der Kolk. Every emotion you suppress gets stored somewhere in your body. These are not random pains — they're your emotional history made physical.
                    </p>
                </motion.div>

                {/* Highest alert */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 }}
                    className="rounded-2xl border border-amber-500/10 bg-amber-500/[0.03] p-4 mb-6 flex items-center gap-3">
                    <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0" />
                    <p className="text-xs text-white/30">
                        <span className="text-amber-300 font-medium">Highest tension zone:</span> {highestIntensity.zone} ({highestIntensity.intensity}%). Your {highestIntensity.emotions[0].toLowerCase()} is stored here.
                    </p>
                </motion.div>

                {/* Body Zones */}
                <div className="space-y-3">
                    {ZONES.map((zone, i) => {
                        const isExpanded = expandedZone === zone.zone;
                        const isReleased = releasedIds.has(zone.zone);
                        return (
                            <motion.div key={zone.zone} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.1 + i * 0.05 }}
                                className={`rounded-2xl border overflow-hidden ${isReleased ? 'border-emerald-500/15 bg-emerald-500/[0.01]' : 'border-white/[0.04] bg-white/[0.015]'}`}>

                                <button onClick={() => setExpandedZone(isExpanded ? null : zone.zone)}
                                    className="w-full p-5 text-left hover:bg-white/[0.01] transition-colors">
                                    <div className="flex items-center gap-3">
                                        <span className="text-2xl">{zone.emoji}</span>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-0.5">
                                                <span className="text-sm font-medium text-white">{zone.zone}</span>
                                                <span className={`text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-0.5 rounded ${zone.intensity >= 70 ? 'text-rose-400 bg-rose-500/10' : zone.intensity >= 50 ? 'text-amber-400 bg-amber-500/10' : 'text-white/30 bg-white/[0.03]'}`}>
                                                    {zone.intensity}% tension
                                                </span>
                                                {isReleased && <span className="text-[8px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-bold uppercase">Released</span>}
                                            </div>
                                            <div className="h-1.5 bg-white/[0.03] rounded-full overflow-hidden mt-1.5">
                                                <motion.div initial={{ width: 0 }} animate={{ width: `${zone.intensity}%` }}
                                                    transition={{ duration: 1, delay: 0.2 + i * 0.1 }}
                                                    className="h-full rounded-full"
                                                    style={{ backgroundColor: zone.intensity >= 70 ? 'rgba(244,63,94,0.5)' : zone.intensity >= 50 ? 'rgba(251,191,36,0.5)' : 'rgba(148,163,184,0.3)' }} />
                                            </div>
                                        </div>
                                        {isExpanded ? <ChevronUp className="w-4 h-4 text-white/15 shrink-0" /> : <ChevronDown className="w-4 h-4 text-white/15 shrink-0" />}
                                    </div>
                                </button>

                                {isExpanded && (
                                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                        className="overflow-hidden">
                                        <div className="px-5 pb-5 border-t border-white/[0.04] pt-4 space-y-3">
                                            <div className="flex flex-wrap gap-1 mb-2">
                                                {zone.emotions.map(e => (
                                                    <span key={e} className="text-[9px] px-2 py-0.5 rounded bg-white/[0.03] text-white/30">{e}</span>
                                                ))}
                                            </div>

                                            <p className="text-xs text-white/30 leading-relaxed">{zone.insight}</p>

                                            <div className="rounded-xl bg-white/[0.02] border border-white/[0.04] p-3">
                                                <p className="text-[9px] font-bold text-white/20 uppercase tracking-[0.15em] mb-1">Physical Sensation</p>
                                                <p className="text-[10px] text-white/20">{zone.sensation}</p>
                                            </div>

                                            <div className="rounded-xl bg-emerald-500/[0.04] border border-emerald-500/10 p-3">
                                                <p className="text-[9px] font-bold text-emerald-400 uppercase tracking-[0.15em] mb-1">Release Practice</p>
                                                <p className="text-[10px] text-white/30 leading-relaxed">{zone.release}</p>
                                            </div>

                                            <motion.button whileHover={{ scale: 1.01 }} whileTap={{ scale: 0.98 }}
                                                onClick={(e) => { e.stopPropagation(); toggleReleased(zone.zone); }}
                                                className={`w-full py-2 rounded-xl border text-[10px] font-medium flex items-center justify-center gap-1.5 transition-all ${isReleased
                                                        ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400'
                                                        : 'border-white/[0.04] bg-white/[0.02] text-white/20 hover:text-white'
                                                    }`}>
                                                <CheckCircle2 className="w-3 h-3" />
                                                {isReleased ? 'Release Practiced ✓' : 'Mark as Practiced'}
                                            </motion.button>
                                        </div>
                                    </motion.div>
                                )}
                            </motion.div>
                        );
                    })}
                </div>

                {/* Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <Zap className="w-3.5 h-3.5 text-rose-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Somatic Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        Your highest-tension zones — <span className="text-rose-300 font-medium">Gut ({ZONES[3].intensity}%), Chest ({ZONES[2].intensity}%), Jaw ({ZONES[0].intensity}%)</span> —
                        form a vertical line of suppression: feelings swallowed (jaw), grief held (chest), anxiety stored (gut).
                        Release from the top down — expression first, then emotion, then instinct.
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

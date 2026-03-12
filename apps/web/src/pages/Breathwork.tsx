import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Wind, Play, Pause, RotateCcw } from 'lucide-react';

type Phase = 'inhale' | 'hold' | 'exhale' | 'rest';

interface BreathPattern {
    id: string;
    name: string;
    description: string;
    inhale: number;
    hold: number;
    exhale: number;
    rest: number;
    cycles: number;
    benefit: string;
}

const PATTERNS: BreathPattern[] = [
    { id: '478', name: '4-7-8 Calm', description: 'The "relaxing breath" — activates parasympathetic nervous system', inhale: 4, hold: 7, exhale: 8, rest: 0, cycles: 4, benefit: 'Anxiety relief, sleep preparation' },
    { id: 'box', name: 'Box Breathing', description: 'Used by Navy SEALs for composure under extreme pressure', inhale: 4, hold: 4, exhale: 4, rest: 4, cycles: 4, benefit: 'Stress reduction, focus' },
    { id: 'energize', name: 'Energizing Breath', description: 'Quick revitalizing pattern to boost alertness', inhale: 6, hold: 0, exhale: 2, rest: 0, cycles: 6, benefit: 'Energy boost, mental clarity' },
    { id: 'coherence', name: 'Heart Coherence', description: 'Synchronizes heart and brain rhythms for emotional balance', inhale: 5, hold: 0, exhale: 5, rest: 0, cycles: 6, benefit: 'Emotional regulation, presence' },
];

const PHASE_LABELS: Record<Phase, string> = { inhale: 'Breathe In', hold: 'Hold', exhale: 'Breathe Out', rest: 'Rest' };
const PHASE_COLORS: Record<Phase, string> = { inhale: '#818cf8', hold: '#a78bfa', exhale: '#f472b6', rest: '#64748b' };

export default function Breathwork() {
    const navigate = useNavigate();
    const [selectedPattern, setSelectedPattern] = useState<BreathPattern>(PATTERNS[0]);
    const [isActive, setIsActive] = useState(false);
    const [currentPhase, setCurrentPhase] = useState<Phase>('inhale');
    const [phaseTime, setPhaseTime] = useState(0);
    const [currentCycle, setCurrentCycle] = useState(1);
    const [done, setDone] = useState(false);
    const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

    const getPhaseDuration = useCallback((phase: Phase): number => {
        const map: Record<Phase, number> = { inhale: selectedPattern.inhale, hold: selectedPattern.hold, exhale: selectedPattern.exhale, rest: selectedPattern.rest };
        return map[phase];
    }, [selectedPattern]);

    const getNextPhase = useCallback((phase: Phase): Phase | null => {
        const sequence: Phase[] = ['inhale', 'hold', 'exhale', 'rest'];
        const idx = sequence.indexOf(phase);
        for (let i = 1; i <= 4; i++) {
            const next = sequence[(idx + i) % 4];
            if (getPhaseDuration(next) > 0) return next;
        }
        return null;
    }, [getPhaseDuration]);

    useEffect(() => {
        if (!isActive) {
            if (intervalRef.current) clearInterval(intervalRef.current);
            return;
        }

        intervalRef.current = setInterval(() => {
            setPhaseTime(prev => {
                const duration = getPhaseDuration(currentPhase);
                if (prev + 1 >= duration) {
                    const next = getNextPhase(currentPhase);
                    if (!next || (next === 'inhale' && currentCycle >= selectedPattern.cycles)) {
                        setIsActive(false);
                        setDone(true);
                        return 0;
                    }
                    if (next === 'inhale') setCurrentCycle(c => c + 1);
                    setCurrentPhase(next);
                    return 0;
                }
                return prev + 1;
            });
        }, 1000);

        return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
    }, [isActive, currentPhase, currentCycle, selectedPattern, getPhaseDuration, getNextPhase]);

    const reset = () => {
        setIsActive(false);
        setCurrentPhase('inhale');
        setPhaseTime(0);
        setCurrentCycle(1);
        setDone(false);
    };

    const toggleActive = () => {
        if (done) reset();
        setIsActive(!isActive);
    };

    const phaseDuration = getPhaseDuration(currentPhase);
    const progress = phaseDuration > 0 ? phaseTime / phaseDuration : 0;

    // Circle animation: inhale = expand, exhale = contract, hold/rest = pulse
    const circleScale = currentPhase === 'inhale' ? 0.6 + 0.4 * progress
        : currentPhase === 'exhale' ? 1.0 - 0.4 * progress
            : 0.8;

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] rounded-full blur-[180px] transition-colors duration-[2000ms]"
                    style={{ backgroundColor: `${PHASE_COLORS[currentPhase]}10` }} />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Breathwork</h1>
                        <p className="text-xs text-white/20 mt-0.5">Guided breathing for presence and clarity</p>
                    </div>
                    <Wind className="w-6 h-6 text-indigo-400/40" />
                </header>

                {/* Pattern Selector */}
                <div className="grid grid-cols-2 gap-2 mb-10">
                    {PATTERNS.map((p) => (
                        <button key={p.id} onClick={() => { setSelectedPattern(p); reset(); }}
                            className={`p-4 rounded-2xl border text-left transition-all ${selectedPattern.id === p.id
                                ? 'border-indigo-500/20 bg-indigo-500/[0.05]'
                                : 'border-white/[0.05] bg-white/[0.015] hover:bg-white/[0.03]'
                                }`}>
                            <p className="text-sm font-medium text-white mb-0.5">{p.name}</p>
                            <p className="text-[10px] text-white/20">{p.benefit}</p>
                        </button>
                    ))}
                </div>

                {/* Breathing Circle */}
                <div className="flex flex-col items-center mb-10">
                    <div className="relative w-64 h-64 flex items-center justify-center">
                        {/* Outer ring */}
                        <motion.div
                            animate={{ scale: isActive ? circleScale : 0.8, opacity: isActive ? 0.8 : 0.3 }}
                            transition={{ duration: 1 }}
                            className="absolute inset-0 rounded-full border-2 transition-colors duration-[2000ms]"
                            style={{ borderColor: `${PHASE_COLORS[currentPhase]}40` }}
                        />
                        {/* Inner glow */}
                        <motion.div
                            animate={{ scale: isActive ? circleScale : 0.7, opacity: isActive ? 0.4 : 0.1 }}
                            transition={{ duration: 1 }}
                            className="absolute w-48 h-48 rounded-full transition-colors duration-[2000ms]"
                            style={{ backgroundColor: `${PHASE_COLORS[currentPhase]}15` }}
                        />
                        {/* Core */}
                        <motion.div
                            animate={{ scale: isActive ? circleScale * 0.8 : 0.5, opacity: isActive ? 0.6 : 0.2 }}
                            transition={{ duration: 1 }}
                            className="absolute w-32 h-32 rounded-full transition-colors duration-[2000ms]"
                            style={{ backgroundColor: `${PHASE_COLORS[currentPhase]}25` }}
                        />

                        {/* Center text */}
                        <div className="relative z-10 text-center">
                            <AnimatePresence mode="wait">
                                {done ? (
                                    <motion.div key="done" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                        <p className="text-lg text-white font-light">Complete</p>
                                        <p className="text-xs text-white/20 mt-1">{selectedPattern.cycles} cycles</p>
                                    </motion.div>
                                ) : isActive ? (
                                    <motion.div key={currentPhase} initial={{ opacity: 0, y: 5 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -5 }}>
                                        <p className="text-2xl font-[200] text-white mb-1">{PHASE_LABELS[currentPhase]}</p>
                                        <p className="text-4xl font-light" style={{ color: PHASE_COLORS[currentPhase] }}>
                                            {phaseDuration - phaseTime}
                                        </p>
                                        <p className="text-[10px] text-white/15 mt-2">Cycle {currentCycle}/{selectedPattern.cycles}</p>
                                    </motion.div>
                                ) : (
                                    <motion.div key="idle" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                                        <p className="text-lg text-white/20 font-light">Ready</p>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </div>
                </div>

                {/* Controls */}
                <div className="flex items-center justify-center gap-4 mb-10">
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                        onClick={toggleActive}
                        className="w-16 h-16 rounded-full bg-white/[0.04] border border-white/[0.1] flex items-center justify-center hover:bg-white/[0.1] transition-colors">
                        {isActive ? <Pause className="w-6 h-6 text-white" /> : <Play className="w-6 h-6 text-white ml-0.5" />}
                    </motion.button>
                    <button onClick={reset}
                        className="p-3 rounded-full bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <RotateCcw className="w-4 h-4 text-white/30" />
                    </button>
                </div>

                {/* Pattern Details */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6 text-center">
                    <p className="text-sm text-white font-medium mb-1">{selectedPattern.name}</p>
                    <p className="text-xs text-white/20 mb-3">{selectedPattern.description}</p>
                    <div className="flex items-center justify-center gap-4 text-[10px] text-white/15">
                        <span>In: {selectedPattern.inhale}s</span>
                        {selectedPattern.hold > 0 && <span>Hold: {selectedPattern.hold}s</span>}
                        <span>Out: {selectedPattern.exhale}s</span>
                        {selectedPattern.rest > 0 && <span>Rest: {selectedPattern.rest}s</span>}
                        <span>×{selectedPattern.cycles} cycles</span>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

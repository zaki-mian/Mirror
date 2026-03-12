import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const MOODS = [
    { emoji: '😌', label: 'Calm', color: 'border-emerald-500/20 bg-emerald-500/[0.05]' },
    { emoji: '😊', label: 'Good', color: 'border-amber-500/20 bg-amber-500/[0.05]' },
    { emoji: '😐', label: 'Neutral', color: 'border-slate-500/20 bg-slate-500/[0.05]' },
    { emoji: '😔', label: 'Low', color: 'border-blue-500/20 bg-blue-500/[0.05]' },
    { emoji: '😤', label: 'Frustrated', color: 'border-rose-500/20 bg-rose-500/[0.05]' },
    { emoji: '🤔', label: 'Reflective', color: 'border-violet-500/20 bg-violet-500/[0.05]' },
    { emoji: '😰', label: 'Anxious', color: 'border-orange-500/20 bg-orange-500/[0.05]' },
    { emoji: '🔥', label: 'Motivated', color: 'border-pink-500/20 bg-pink-500/[0.05]' },
];

const FOLLOW_UPS: Record<string, { prompt: string; tool: string; route: string }> = {
    'Calm': { prompt: 'Perfect state for deep reflection.', tool: 'Truth Journal', route: '/truth-journal' },
    'Good': { prompt: 'Ride this momentum into growth.', tool: 'Growth Challenges', route: '/challenges' },
    'Neutral': { prompt: 'Neutral is a signal. Let\'s explore why.', tool: 'Inner Dialogue', route: '/inner-dialogue' },
    'Low': { prompt: 'Low moments reveal the most. Be gentle.', tool: 'Self-Compassion', route: '/self-compassion' },
    'Frustrated': { prompt: 'Frustration has information. Let\'s decode it.', tool: 'Trigger Map', route: '/triggers' },
    'Reflective': { prompt: 'Your mind is ready. Go deep.', tool: 'Shadow Work', route: '/shadow-work' },
    'Anxious': { prompt: 'Ground yourself first. Then explore.', tool: 'Breathwork', route: '/breathwork' },
    'Motivated': { prompt: 'Channel this energy into discovery.', tool: 'Explore Tools', route: '/explore' },
};

export function EmotionCheck() {
    const [selected, setSelected] = useState<string | null>(null);
    const [dismissed, setDismissed] = useState(false);

    if (dismissed) return null;

    const followUp = selected ? FOLLOW_UPS[selected] : null;

    return (
        <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-5 mb-4"
        >
            <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                    <span className="text-sm">💭</span>
                    <span className="text-[9px] font-bold text-white/20 uppercase tracking-[0.2em]">How are you feeling?</span>
                </div>
                <button onClick={() => setDismissed(true)} className="text-[10px] text-white/15 hover:text-white/30 transition-colors">
                    Skip
                </button>
            </div>

            <div className="flex gap-2 flex-wrap">
                {MOODS.map(mood => (
                    <motion.button key={mood.label}
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setSelected(mood.label)}
                        className={`px-3 py-2 rounded-xl border text-center transition-all ${selected === mood.label ? mood.color : 'border-white/[0.04] bg-white/[0.01] hover:bg-white/[0.03]'
                            }`}
                    >
                        <span className="text-lg block">{mood.emoji}</span>
                        <span className="text-[9px] text-white/20">{mood.label}</span>
                    </motion.button>
                ))}
            </div>

            <AnimatePresence>
                {followUp && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        <div className="mt-3 pt-3 border-t border-white/[0.04] flex items-center justify-between">
                            <p className="text-xs text-white/30 italic">{followUp.prompt}</p>
                            <motion.button
                                whileHover={{ x: 2 }}
                                onClick={() => window.location.href = followUp.route}
                                className="text-[10px] text-indigo-400 hover:text-indigo-300 transition-colors shrink-0 ml-3"
                            >
                                → {followUp.tool}
                            </motion.button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.div>
    );
}

export default EmotionCheck;

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Option {
    id: string;
    text: string;
    weight: number;
}

interface Question {
    id: string;
    text: string;
    options: Option[];
    category: string;
    dayNumber: number;
}

interface QuestionInteractiveCardProps {
    question: Question;
    onSubmit: (answerId: string) => void;
}

export const QuestionInteractiveCard = ({ question, onSubmit }: QuestionInteractiveCardProps) => {
    const [selectedId, setSelectedId] = useState<string | null>(null);
    const [isConfirming, setIsConfirming] = useState(false);

    const handleSelect = (id: string) => {
        if (isConfirming) return;
        setSelectedId(id);
    };

    const handleConfirm = () => {
        if (!selectedId) return;
        setIsConfirming(true);
        // Add a slight delay for the visceral confirmation animation before submitting
        setTimeout(() => {
            onSubmit(selectedId);
        }, 1500);
    };

    return (
        <div className="w-full max-w-2xl mx-auto flex flex-col items-center justify-center p-6 relative z-10">
            {/* Context / Top Bar */}
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 0.5 }}
                className="text-mirror-500 text-sm tracking-[0.3em] uppercase mb-12 flex items-center gap-4"
            >
                <span className="w-8 h-[1px] bg-mirror-700" />
                Sync {question.dayNumber}
                <span className="w-8 h-[1px] bg-mirror-700" />
            </motion.div>

            {/* The Question (Telepathic Text Reveal) */}
            <h2 className="text-3xl md:text-5xl font-light text-white text-center leading-tight mb-16 max-w-3xl">
                {question.text.split(' ').map((word, i) => (
                    <motion.span
                        key={i}
                        initial={{ opacity: 0, filter: 'blur(10px)', y: 10 }}
                        animate={{ opacity: 1, filter: 'blur(0px)', y: 0 }}
                        transition={{ duration: 0.8, delay: i * 0.1 + 0.5, ease: 'easeOut' }}
                        className="inline-block mr-3"
                    >
                        {word}
                    </motion.span>
                ))}
            </h2>

            {/* Options */}
            <div className="w-full space-y-4">
                <AnimatePresence>
                    {!isConfirming && question.options.map((option, i) => {
                        const isSelected = selectedId === option.id;
                        return (
                            <motion.button
                                key={option.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.9, filter: 'blur(5px)' }}
                                transition={{ duration: 0.5, delay: i * 0.1 + 1.5 }}
                                onClick={() => handleSelect(option.id)}
                                whileHover={{ scale: 1.02, backgroundColor: 'rgba(255,255,255,0.05)' }}
                                whileTap={{ scale: 0.98 }}
                                className={`w-full p-6 text-left rounded-2xl border backdrop-blur-md transition-all duration-500 
                                    ${isSelected
                                        ? 'bg-white/10 border-white/30 shadow-[0_0_30px_rgba(255,255,255,0.1)]'
                                        : 'bg-black/20 border-white/5 hover:border-white/10'
                                    }`}
                            >
                                <div className="flex items-center gap-4">
                                    <div className={`w-4 h-4 rounded-full border transition-all duration-500 flex items-center justify-center 
                                        ${isSelected ? 'border-neon-blue bg-neon-blue/20' : 'border-white/20'}`}
                                    >
                                        {isSelected && <motion.div layoutId="selectionDot" className="w-2 h-2 rounded-full bg-neon-blue" />}
                                    </div>
                                    <span className={`text-lg transition-colors duration-500 ${isSelected ? 'text-white font-medium' : 'text-mirror-300 font-light'}`}>
                                        {option.text}
                                    </span>
                                </div>
                            </motion.button>
                        );
                    })}
                </AnimatePresence>
            </div>

            {/* The Quantum Vouch / Confirmation Orb */}
            <AnimatePresence>
                {selectedId && !isConfirming && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0, y: 50 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0 }}
                        transition={{ type: "spring", damping: 20, stiffness: 100 }}
                        className="mt-12"
                    >
                        <motion.button
                            onClick={handleConfirm}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="relative flex items-center justify-center w-24 h-24 rounded-full group"
                        >
                            {/* Glowing Orbs */}
                            <div className="absolute inset-0 rounded-full bg-neon-blue/20 blur-xl group-hover:bg-neon-purple/30 transition-colors duration-700" />
                            <div className="absolute inset-2 rounded-full border border-white/30 group-hover:border-white/60 transition-colors" />
                            <div className="absolute inset-0 border-2 border-dashed border-white/20 animate-[spin_10s_linear_infinite] rounded-full" />

                            <span className="relative z-10 text-xs tracking-widest uppercase font-bold text-white group-hover:text-glow">
                                Sync
                            </span>
                        </motion.button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Submitting State (Visceral Feedback) */}
            <AnimatePresence>
                {isConfirming && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="absolute inset-0 flex items-center justify-center z-50 pointer-events-none"
                    >
                        <motion.div
                            animate={{
                                scale: [1, 50],
                                opacity: [1, 0]
                            }}
                            transition={{ duration: 1.5, ease: "easeIn" }}
                            className="w-32 h-32 rounded-full bg-neon-blue mix-blend-screen blur-xl"
                        />
                        <motion.div
                            initial={{ opacity: 0, scale: 0.5 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            className="absolute text-2xl font-light text-white tracking-[0.5em] uppercase text-glow"
                        >
                            Resonance Recorded
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

        </div>
    );
};

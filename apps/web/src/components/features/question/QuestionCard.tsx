import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { z } from 'zod';
import { Clock, Sparkles, ChevronRight, Check } from 'lucide-react';

const AnswerSchema = z.object({
    selectedOption: z.string().min(1, 'Please select an option'),
    explanation: z.string().optional(),
});

interface Option {
    id: string;
    text: string;
    weight: number;
}

interface QuestionCardProps {
    question: {
        id: string;
        text: string;
        category: string;
        dayNumber: number;
        options: Option[];
        delivered_at?: string;
    };
    onSubmit: (answer: { selectedOption: string; explanation: string; responseTime: number }) => Promise<void>;
}

const CATEGORY_COLORS: Record<string, { bg: string; text: string; border: string }> = {
    IDENTITY: { bg: 'bg-indigo-500/10', text: 'text-indigo-400', border: 'border-indigo-500/15' },
    VALUES: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/15' },
    CONFLICT: { bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/15' },
    SOCIAL: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/15' },
    EMOTIONAL: { bg: 'bg-pink-500/10', text: 'text-pink-400', border: 'border-pink-500/15' },
    DEFAULT: { bg: 'bg-slate-500/10', text: 'text-white/30', border: 'border-slate-500/15' },
};

export const QuestionCard: React.FC<QuestionCardProps> = ({ question, onSubmit }) => {
    const [selectedOption, setSelectedOption] = useState<string>('');
    const [explanation, setExplanation] = useState<string>('');
    const [startTime] = useState<number>(Date.now());
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState<{ [key: string]: string }>({});
    const [elapsed, setElapsed] = useState(0);

    // Live timer
    useEffect(() => {
        const timer = setInterval(() => setElapsed(Math.floor((Date.now() - startTime) / 1000)), 1000);
        return () => clearInterval(timer);
    }, [startTime]);

    const formatTime = (s: number) => {
        const m = Math.floor(s / 60);
        const sec = s % 60;
        return `${m}:${sec.toString().padStart(2, '0')}`;
    };

    // Normalize options to handle legacy string[] data
    const normalizedOptions: Option[] = React.useMemo(() => {
        return question.options.map((opt: any) => {
            if (typeof opt === 'string') return { id: opt, text: opt, weight: 0 };
            return opt;
        });
    }, [question.options]);

    const handleSubmit = async () => {
        try {
            const validatedData = AnswerSchema.parse({ selectedOption, explanation });
            setIsSubmitting(true);
            const responseTime = (Date.now() - startTime) / 1000;
            await onSubmit({
                selectedOption: validatedData.selectedOption,
                explanation: validatedData.explanation || '',
                responseTime,
            });
        } catch (error) {
            if (error instanceof z.ZodError) {
                const fieldErrors: { [key: string]: string } = {};
                (error as any).errors.forEach((err: any) => {
                    if (err.path[0]) fieldErrors[err.path[0] as string] = err.message;
                });
                setErrors(fieldErrors);
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    const catConfig = CATEGORY_COLORS[question.category?.toUpperCase()] || CATEGORY_COLORS.DEFAULT;

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="w-full max-w-2xl mx-auto"
        >
            {/* Top Bar: Day + Category + Timer */}
            <div className="flex items-center justify-between mb-8 px-1">
                <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-lg bg-white/[0.03] border border-white/[0.04] text-[10px] font-bold text-white tracking-[0.2em] uppercase">
                        Day {question.dayNumber}
                    </span>
                    <span className={`px-3 py-1 rounded-lg ${catConfig.bg} ${catConfig.border} border text-[10px] font-bold ${catConfig.text} tracking-[0.15em] uppercase`}>
                        {question.category}
                    </span>
                </div>
                <div className="flex items-center gap-1.5 text-white/20">
                    <Clock className="w-3.5 h-3.5" />
                    <span className="text-xs font-mono tracking-wider">{formatTime(elapsed)}</span>
                </div>
            </div>

            {/* Question */}
            <motion.div
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.2 }}
                className="rounded-2xl border border-white/[0.04] bg-white/[0.02] backdrop-blur-xl p-10 mb-8 text-center"
            >
                <Sparkles className="w-5 h-5 text-indigo-400/60 mx-auto mb-4" />
                <h2 className="text-2xl md:text-3xl leading-relaxed text-white font-light tracking-tight">
                    {question.text}
                </h2>
            </motion.div>

            {/* Options */}
            <div className="space-y-3 mb-8">
                <AnimatePresence>
                    {normalizedOptions.map((choice, index) => {
                        const selected = selectedOption === choice.id;
                        return (
                            <motion.button
                                key={choice.id}
                                initial={{ opacity: 0, x: -15 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.3 + index * 0.08, duration: 0.4 }}
                                onClick={() => setSelectedOption(choice.id)}
                                className={`w-full text-left p-5 rounded-2xl border transition-all duration-500 group flex items-center gap-4 ${selected
                                        ? 'border-indigo-500/30 bg-indigo-500/8 shadow-[0_0_25px_rgba(99,102,241,0.1)]'
                                        : 'border-white/[0.05] bg-white/[0.02] hover:bg-white/[0.03] hover:border-white/[0.1]'
                                    }`}
                            >
                                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all shrink-0 ${selected ? 'border-indigo-400 bg-indigo-500' : 'border-slate-600 group-hover:border-slate-400'
                                    }`}>
                                    {selected && (
                                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 500 }}>
                                            <Check className="w-3.5 h-3.5 text-white" />
                                        </motion.div>
                                    )}
                                </div>
                                <span className={`text-base transition-colors ${selected ? 'text-white font-medium' : 'text-white/30 group-hover:text-white/60'}`}>
                                    {choice.text}
                                </span>
                            </motion.button>
                        );
                    })}
                </AnimatePresence>
            </div>

            {errors.selectedOption && (
                <motion.p
                    initial={{ opacity: 0, y: -5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-rose-400 text-xs mb-6 text-center bg-rose-500/10 py-2.5 rounded-xl border border-rose-500/15"
                >
                    {errors.selectedOption}
                </motion.p>
            )}

            {/* Explanation (appears after selection) */}
            <AnimatePresence>
                {selectedOption && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mb-8 overflow-hidden"
                    >
                        <div className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6">
                            <label className="block text-xs text-white/20 mb-3 uppercase tracking-[0.2em] font-bold">
                                Why did you choose this?
                            </label>
                            <textarea
                                value={explanation}
                                onChange={(e) => setExplanation(e.target.value)}
                                className="w-full p-4 bg-white/[0.03] border border-white/[0.04] rounded-xl resize-none text-white focus:outline-none focus:ring-1 focus:ring-indigo-500/20 focus:border-indigo-500/20 transition-all placeholder:text-white/15"
                                rows={3}
                                placeholder="Share your reasoning (optional)..."
                            />
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Submit */}
            <motion.button
                whileHover={selectedOption && !isSubmitting ? { scale: 1.02, boxShadow: '0 0 30px rgba(255,255,255,0.15)' } : {}}
                whileTap={selectedOption && !isSubmitting ? { scale: 0.98 } : {}}
                onClick={handleSubmit}
                disabled={!selectedOption || isSubmitting}
                className={`w-full py-4.5 text-base font-semibold tracking-wide rounded-2xl transition-all duration-500 flex items-center justify-center gap-2 ${!selectedOption || isSubmitting
                        ? 'bg-white/[0.03] text-white/15 cursor-not-allowed border border-white/[0.04]'
                        : 'bg-white text-black hover:bg-slate-50 shadow-[0_0_25px_rgba(255,255,255,0.15)]'
                    }`}
            >
                {isSubmitting ? (
                    <>
                        <div className="w-5 h-5 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                        Processing...
                    </>
                ) : (
                    <>
                        Confirm Answer <ChevronRight className="w-4 h-4" />
                    </>
                )}
            </motion.button>
        </motion.div>
    );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
// import { Card } from '@/components/ui/Card'; 
// import { Button } from '@/components/ui/Button'; 
import { z } from 'zod';
import { formatDistanceToNow } from 'date-fns';

// Placeholder UI components if not yet present
const Card = ({ children, className }: { children: React.ReactNode; className?: string }) => (
    <div className={`bg-white rounded-xl shadow-sm border border-gray-100 ${className}`}>{children}</div>
);

const Button = ({ children, onClick, disabled, className }: any) => (
    <button
        onClick={onClick}
        disabled={disabled}
        className={`px-4 py-2 rounded-lg font-medium transition-colors ${disabled ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'bg-blue-600 text-white hover:bg-blue-700'
            } ${className}`}
    >
        {children}
    </button>
);

const AnswerSchema = z.object({
    selectedOption: z.string().min(1, 'Please select an option'),
    explanation: z.string().optional(),
});

interface QuestionCardProps {
    question: {
        id: number;
        text: string;
        category: string;
        day_number: number;
        options: {
            choices: Array<{
                id: string;
                text: string;
                weight: number;
            }>;
        };
        delivered_at: string;
    };
    onSubmit: (answer: { selectedOption: string; explanation: string; responseTime: number }) => Promise<void>;
}

export const QuestionCard: React.FC<QuestionCardProps> = ({ question, onSubmit }) => {
    const [selectedOption, setSelectedOption] = useState<string>('');
    const [explanation, setExplanation] = useState<string>('');
    const [startTime] = useState<number>(Date.now());
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [errors, setErrors] = useState<{ [key: string]: string }>({});

    const handleSubmit = async () => {
        try {
            // Validate
            const validatedData = AnswerSchema.parse({ selectedOption, explanation });

            setIsSubmitting(true);

            // Calculate response time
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
                    if (err.path[0]) {
                        fieldErrors[err.path[0] as string] = err.message;
                    }
                });
                setErrors(fieldErrors);
            }
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="max-w-3xl mx-auto"
        >
            {/* Header */}
            <div className="text-center mb-8">
                <div className="text-sm text-gray-500 mb-2">Day {question.day_number}</div>
                <div className="text-xs text-gray-400 uppercase tracking-wide">
                    {question.category}
                </div>
            </div>

            {/* Question Card */}
            <Card className="p-8 mb-6">
                <h2 className="text-2xl leading-relaxed text-gray-900 font-light">
                    {question.text}
                </h2>
            </Card>

            {/* Options */}
            <div className="space-y-3 mb-6">
                <AnimatePresence>
                    {question.options.choices.map((choice, index) => (
                        <motion.button
                            key={choice.id}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: index * 0.1 }}
                            onClick={() => setSelectedOption(choice.id)}
                            className={`
                w-full text-left p-5 rounded-xl border-2 transition-all
                ${selectedOption === choice.id
                                    ? 'border-blue-500 bg-blue-50 shadow-md scale-[1.02]'
                                    : 'border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm'
                                }
              `}
                        >
                            <div className="flex items-center gap-3">
                                <div
                                    className={`
                    w-5 h-5 rounded-full border-2 flex items-center justify-center
                    ${selectedOption === choice.id
                                            ? 'border-blue-500 bg-blue-500'
                                            : 'border-gray-300'
                                        }
                  `}
                                >
                                    {selectedOption === choice.id && (
                                        <motion.div
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="w-2 h-2 bg-white rounded-full"
                                        />
                                    )}
                                </div>
                                <span className="flex-1 text-base">{choice.text}</span>
                            </div>
                        </motion.button>
                    ))}
                </AnimatePresence>
            </div>

            {errors.selectedOption && (
                <p className="text-red-500 text-sm mb-4">{errors.selectedOption}</p>
            )}

            {/* Explanation (Optional) */}
            <AnimatePresence>
                {selectedOption && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mb-6"
                    >
                        <label className="block text-sm text-gray-600 mb-2">
                            Why did you choose this? (Optional but encouraged)
                        </label>
                        <textarea
                            value={explanation}
                            onChange={(e) => setExplanation(e.target.value)}
                            className="
                w-full p-4 border border-gray-200 rounded-xl resize-none
                focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100
                transition-all
              "
                            rows={4}
                            placeholder="Your honest reasoning..."
                        />
                        <div className="text-xs text-gray-500 mt-2">
                            This helps us understand your values better
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Submit Button */}
            <Button
                onClick={handleSubmit}
                disabled={!selectedOption || isSubmitting}
                className="w-full py-4 text-lg"
            >
                {isSubmitting ? (
                    <div className="flex items-center justify-center gap-2">
                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                        Submitting...
                    </div>
                ) : (
                    'Submit Answer'
                )}
            </Button>

            {/* Time Indicator (subtle) */}
            <div className="text-center text-xs text-gray-400 mt-4">
                Delivered {formatDistanceToNow(new Date(question.delivered_at), { addSuffix: true })}
            </div>
        </motion.div>
    );
};

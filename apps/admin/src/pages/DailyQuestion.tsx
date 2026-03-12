import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Lock, CheckCircle, Clock } from 'lucide-react';
import api from '../lib/api';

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

interface DailyState {
    question: Question | null;
    available: boolean;
    answered: boolean;
    nextAvailableAt: string | null;
    streak: number;
    dayNumber: number;
}

export default function DailyQuestion() {
    const [state, setState] = useState<DailyState | null>(null);
    const [selectedOption, setSelectedOption] = useState<string | null>(null);
    const [explanation, setExplanation] = useState('');
    const [loading, setLoading] = useState(true);
    const [submitting, setSubmitting] = useState(false);
    const [startTime, setStartTime] = useState<number>(0);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchQuestion = async () => {
            try {
                const res = await api.get('/questions/daily');
                setState(res.data);
                if (res.data.available && res.data.question) {
                    setStartTime(Date.now());
                }
            } catch (err) {
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchQuestion();
    }, []);

    const handleSubmit = async () => {
        if (!state?.question || !selectedOption) return;

        setSubmitting(true);
        const responseTimeSeconds = (Date.now() - startTime) / 1000;

        try {
            await api.post(`/questions/${state.question.id}/answer`, {
                questionId: state.question.id,
                selectedOption,
                explanation,
                responseTimeSeconds
            });
            // Refresh state to show "Answered" view or navigate
            const res = await api.get('/questions/daily');
            setState(res.data);
        } catch (err) {
            console.error(err);
            alert('Failed to submit answer');
        } finally {
            setSubmitting(false);
        }
    };

    if (loading) {
        return <div className="min-h-screen bg-mirror-900 flex items-center justify-center text-mirror-500 animate-pulse">Seeking truth...</div>;
    }

    if (!state) {
        return <div className="min-h-screen bg-mirror-900 flex items-center justify-center text-mirror-500">System offline.</div>;
    }

    // CASE 1: Question Answered
    if (state.answered) {
        return (
            <div className="min-h-screen bg-mirror-900 flex items-center justify-center p-4">
                <Card className="w-full max-w-md border-mirror-800 bg-mirror-900/50 backdrop-blur-xl shadow-2xl text-center">
                    <CardHeader>
                        <div className="mx-auto bg-green-900/20 p-4 rounded-full mb-4">
                            <CheckCircle className="w-12 h-12 text-green-500" />
                        </div>
                        <CardTitle className="text-2xl text-mirror-100">Reflection Recorded</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <p className="text-mirror-400">
                            You have completed Day {state.dayNumber}. Your streak is now <span className="text-mirror-gold font-bold">{state.streak} days</span>.
                        </p>
                        <div className="bg-mirror-800/50 p-4 rounded-lg flex items-center justify-center space-x-2 text-mirror-300">
                            <Clock className="w-4 h-4" />
                            <span>Next question available in: 24h</span>
                        </div>
                        <Button onClick={() => navigate('/dashboard')} variant="outline" className="w-full border-mirror-700 text-mirror-300 hover:text-mirror-100">
                            Return to Dashboard
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    // CASE 2: Question Not Available Yet (Locked)
    if (!state.available || !state.question) {
        return (
            <div className="min-h-screen bg-mirror-900 flex items-center justify-center p-4">
                <Card className="w-full max-w-md border-mirror-800 bg-mirror-900/50 backdrop-blur-xl shadow-2xl text-center opacity-75">
                    <CardHeader>
                        <div className="mx-auto bg-mirror-800 p-4 rounded-full mb-4">
                            <Lock className="w-12 h-12 text-mirror-500" />
                        </div>
                        <CardTitle className="text-2xl text-mirror-300">Locked</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-mirror-500">
                            Day {state.dayNumber} is not yet available.
                        </p>
                        <Button onClick={() => navigate('/dashboard')} className="mt-6" variant="ghost">
                            Back
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }

    // CASE 3: Active Question
    return (
        <div className="min-h-screen bg-mirror-900 flex items-center justify-center p-4">
            <Card className="w-full max-w-2xl border-mirror-800 bg-mirror-900/50 backdrop-blur-xl shadow-2xl">
                <CardHeader className="text-center space-y-4">
                    <div className="flex justify-between items-center text-xs uppercase tracking-widest text-mirror-500">
                        <span>Day {state.question.dayNumber}</span>
                        <span>{state.question.category}</span>
                    </div>
                    <CardTitle className="text-3xl font-light leading-relaxed text-mirror-50">{state.question.text}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-8">
                    <div className="grid grid-cols-1 gap-4">
                        {state.question.options.map((option) => (
                            <button
                                key={option.id}
                                onClick={() => setSelectedOption(option.id)}
                                className={`p-4 rounded-lg text-left transition-all duration-200 border relative overflow-hidden group ${selectedOption === option.id
                                    ? 'bg-mirror-100 text-mirror-900 border-mirror-100 shadow-[0_0_20px_rgba(255,255,255,0.1)]'
                                    : 'bg-mirror-800/30 border-mirror-700/50 text-mirror-300 hover:border-mirror-500 hover:bg-mirror-800/80'
                                    }`}
                            >
                                <span className={`font-medium ${selectedOption === option.id ? 'text-mirror-900' : 'text-mirror-200'}`}>
                                    {option.text}
                                </span>
                            </button>
                        ))}
                    </div>

                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: selectedOption ? 1 : 0, height: selectedOption ? 'auto' : 0 }}
                        className="overflow-hidden space-y-4"
                    >
                        <div className="space-y-2">
                            <label className="text-sm text-mirror-400 font-medium ml-1">Why did you make this choice?</label>
                            <Input
                                value={explanation}
                                onChange={(e) => setExplanation(e.target.value)}
                                placeholder="Reflect deeply. Your authenticity is being measured."
                                className="bg-mirror-900/50 border-mirror-700 h-14 text-mirror-100 placeholder:text-mirror-600 focus:border-mirror-500 transition-colors"
                            />
                        </div>
                        <Button
                            className="w-full h-12 text-lg bg-mirror-100 text-mirror-900 hover:bg-white transition-all shadow-lg hover:shadow-mirror-100/20"
                            onClick={handleSubmit}
                            disabled={submitting || !explanation || explanation.length < 5}
                        >
                            {submitting ? 'Analyzing...' : 'Commit Answer'}
                        </Button>
                    </motion.div>
                </CardContent>
            </Card>
        </div>
    );
}

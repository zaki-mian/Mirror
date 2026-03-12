import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
    ArrowLeft, BookOpen, ChevronLeft, ChevronRight, Lightbulb, Brain, Heart,
    Target, Users, Shield, Eye, Bookmark, Share2, CheckCircle2, Sparkles, Zap
} from 'lucide-react';

interface InsightCard {
    day: number;
    category: string;
    icon: React.ComponentType<{ className?: string }>;
    title: string;
    body: string;
    exercise: string;
    source: string;
}

const INSIGHTS: InsightCard[] = [
    { day: 1, category: 'Self-Awareness', icon: Eye, title: 'The Spotlight Effect', body: 'You overestimate how much others notice your appearance, behavior, and mistakes. Studies show people notice about 50% less about you than you think.', exercise: 'Today, deliberately do something slightly embarrassing in public. Notice that nobody cares.', source: 'Gilovich, Medvec & Savitsky (2000)' },
    { day: 2, category: 'Honesty', icon: Shield, title: 'Self-Serving Bias', body: 'When something goes right, you take credit. When it goes wrong, you blame circumstances. This is universal — and recognizing it is the first step to radical honesty.', exercise: 'Write down one recent failure. Now honestly assess: what percentage was YOUR fault?', source: 'Miller & Ross (1975)' },
    { day: 3, category: 'Connection', icon: Heart, title: 'The Liking Gap', body: 'After conversations, people consistently underestimate how much others liked them. You are almost certainly more likeable than you believe.', exercise: 'After your next conversation, rate how you think it went. Then ask the person. Compare.', source: 'Boothby, Cooney, et al. (2018)' },
    { day: 4, category: 'Courage', icon: Target, title: 'The End-of-History Illusion', body: 'You can easily see how much you\'ve changed in the past decade, but you underestimate how much you\'ll change in the next one. The person you\'ll be in 10 years is a stranger.', exercise: 'Write a letter to your future self. Be honest about what you hope to outgrow.', source: 'Quoidbach et al. (2013)' },
    { day: 5, category: 'Authenticity', icon: Brain, title: 'Cognitive Dissonance', body: 'When your actions contradict your beliefs, your brain doesn\'t fix the action — it changes the belief. You\'ve been doing this your entire life without knowing.', exercise: 'Identify one thing you do regularly that contradicts a value you claim to hold.', source: 'Leon Festinger (1957)' },
    { day: 6, category: 'Empathy', icon: Users, title: 'The Empathy Gap', body: 'When you\'re calm, you literally cannot predict how you\'ll feel when angry, hungry, or afraid. You judge others in their emotional states using your calm-state logic.', exercise: 'Next time you judge someone\'s reaction, ask: "How would I behave if I\'d had their last 24 hours?"', source: 'Loewenstein (2005)' },
    { day: 7, category: 'Growth', icon: Lightbulb, title: 'The Dunning-Kruger Effect', body: 'Beginners overestimate their knowledge. Experts underestimate theirs. True wisdom lies in knowing what you don\'t know.', exercise: 'Pick a topic you feel confident about. Now list 5 things about it you don\'t actually understand.', source: 'Kruger & Dunning (1999)' },
    { day: 8, category: 'Connection', icon: Heart, title: 'Loneliness as Signal', body: 'Loneliness is not a character flaw — it\'s an evolutionary signal, like hunger. It exists to drive you toward connection. The pain is the messenger, not the problem.', exercise: 'Instead of distracting yourself from loneliness today, sit with it for 5 minutes. What is it asking for?', source: 'Cacioppo & Patrick (2008)' },
    { day: 9, category: 'Self-Awareness', icon: Eye, title: 'Fundamental Attribution Error', body: 'You explain your own bad behavior with context ("I was stressed"). You explain others\' bad behavior with character ("They\'re a bad person"). Everyone does this.', exercise: 'Think of someone who wronged you. Now invent three generous explanations for their behavior.', source: 'Ross (1977)' },
    { day: 10, category: 'Vulnerability', icon: Shield, title: 'The Beautiful Mess Effect', body: 'You view your own vulnerability as weakness, but you view the same vulnerability in others as courage and beauty. You are wrong about yourself.', exercise: 'Share one vulnerable truth with someone today. Notice their response — it won\'t be disgust.', source: 'Bruk, Scholl & Bless (2018)' },
    { day: 11, category: 'Courage', icon: Target, title: 'Hedonic Adaptation', body: 'That thing you think will make you happy forever? It won\'t. Humans adapt to both joy and suffering faster than we predict. Lasting happiness comes from meaning, not milestones.', exercise: 'Write down 3 things that once seemed vital but no longer matter. What does that teach you?', source: 'Frederick & Loewenstein (1999)' },
    { day: 12, category: 'Authenticity', icon: Brain, title: 'Impression Management', body: 'You spend 30-40% of your speech talking about yourself — and even more on social media. Most of it is curated to manage how others perceive you. True authenticity requires dropping the performance.', exercise: 'In your next conversation, share an opinion you\'d normally keep hidden for fear of judgment.', source: 'Tamir & Mitchell (2012)' },
    { day: 13, category: 'Connection', icon: Users, title: 'Mere Exposure Effect', body: 'You don\'t just like people because they\'re good — you like them because they\'re familiar. Repeated exposure literally changes your brain. This is why showing up daily matters.', exercise: 'Reach out to someone you haven\'t spoken to in a while. Familiarity is a gift.', source: 'Zajonc (1968)' },
    { day: 14, category: 'Growth', icon: Lightbulb, title: 'The Zeigarnik Effect', body: 'Unfinished tasks occupy your mind more than completed ones. That nagging feeling? It\'s your subconscious refusing to let go of unfinished business.', exercise: 'Write down every incomplete task bothering you. The act of writing it frees your brain.', source: 'Zeigarnik (1938)' },
];

const CATEGORY_COLORS: Record<string, { bg: string; text: string; border: string; glow: string }> = {
    'Self-Awareness': { bg: 'bg-indigo-500/10', text: 'text-indigo-400', border: 'border-indigo-500/15', glow: 'shadow-[0_0_20px_rgba(99,102,241,0.06)]' },
    'Honesty': { bg: 'bg-emerald-500/10', text: 'text-emerald-400', border: 'border-emerald-500/15', glow: 'shadow-[0_0_20px_rgba(16,185,129,0.06)]' },
    'Connection': { bg: 'bg-pink-500/10', text: 'text-pink-400', border: 'border-pink-500/15', glow: 'shadow-[0_0_20px_rgba(236,72,153,0.06)]' },
    'Courage': { bg: 'bg-amber-500/10', text: 'text-amber-400', border: 'border-amber-500/15', glow: 'shadow-[0_0_20px_rgba(245,158,11,0.06)]' },
    'Authenticity': { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/15', glow: 'shadow-[0_0_20px_rgba(168,85,247,0.06)]' },
    'Empathy': { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/15', glow: 'shadow-[0_0_20px_rgba(59,130,246,0.06)]' },
    'Growth': { bg: 'bg-lime-500/10', text: 'text-lime-400', border: 'border-lime-500/15', glow: 'shadow-[0_0_20px_rgba(132,204,22,0.06)]' },
    'Vulnerability': { bg: 'bg-rose-500/10', text: 'text-rose-400', border: 'border-rose-500/15', glow: 'shadow-[0_0_20px_rgba(244,63,94,0.06)]' },
};

export default function DailyInsight() {
    const navigate = useNavigate();
    const today = new Date().getDate() % INSIGHTS.length;
    const [currentIndex, setCurrentIndex] = useState(today);
    const [showExercise, setShowExercise] = useState(false);
    const [savedInsights, setSavedInsights] = useState<Set<number>>(new Set());
    const [completedExercises, setCompletedExercises] = useState<Set<number>>(new Set());
    const [[page, direction], setPage] = useState([0, 0]);

    const card = INSIGHTS[currentIndex];
    const cat = CATEGORY_COLORS[card.category] || CATEGORY_COLORS['Growth'];

    const goTo = (newIndex: number) => {
        const dir = newIndex > currentIndex ? 1 : -1;
        setCurrentIndex(newIndex);
        setPage([page + dir, dir]);
        setShowExercise(false);
    };

    const toggleSaved = () => {
        setSavedInsights(prev => {
            const next = new Set(prev);
            if (next.has(currentIndex)) next.delete(currentIndex);
            else next.add(currentIndex);
            return next;
        });
    };

    const toggleExerciseComplete = () => {
        setCompletedExercises(prev => {
            const next = new Set(prev);
            if (next.has(currentIndex)) next.delete(currentIndex);
            else next.add(currentIndex);
            return next;
        });
    };

    const variants = {
        enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
        center: { x: 0, opacity: 1 },
        exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
    };

    // Category distribution for streak
    const categoryCount = useMemo(() => {
        const counts: Record<string, number> = {};
        INSIGHTS.slice(0, today + 1).forEach(i => {
            counts[i.category] = (counts[i.category] || 0) + 1;
        });
        return Object.entries(counts).sort((a, b) => b[1] - a[1]).slice(0, 4);
    }, [today]);

    const isSaved = savedInsights.has(currentIndex);
    const isExerciseDone = completedExercises.has(currentIndex);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-950/20 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-15%] right-[-10%] w-[35%] h-[35%] bg-purple-950/8 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Daily Insight</h1>
                        <p className="text-xs text-white/20 mt-0.5">Something new to learn about yourself every day</p>
                    </div>
                    <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 5, repeat: Infinity }}
                    >
                        <BookOpen className="w-6 h-6 text-indigo-400/40" />
                    </motion.div>
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: Sparkles, label: 'Day', value: String(card.day), accent: 'text-indigo-400' },
                        { icon: BookOpen, label: 'Read', value: `${today + 1}/${INSIGHTS.length}`, accent: 'text-cyan-400' },
                        { icon: Bookmark, label: 'Saved', value: String(savedInsights.size), accent: 'text-amber-400' },
                        { icon: CheckCircle2, label: 'Exercises', value: String(completedExercises.size), accent: 'text-emerald-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Navigation */}
                <div className="flex items-center justify-between mb-6">
                    <button onClick={() => currentIndex > 0 && goTo(currentIndex - 1)} disabled={currentIndex === 0}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] disabled:opacity-20 hover:bg-white/[0.05] transition-all duration-500">
                        <ChevronLeft className="w-5 h-5 text-white/30" />
                    </button>
                    <div className="text-center">
                        <span className="text-xs text-white/20 tracking-[0.2em] uppercase">Day {card.day} of 90</span>
                        <div className="h-1 bg-white/[0.03] rounded-full mt-2 w-32 mx-auto overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${(card.day / 90) * 100}%` }}
                                transition={{ duration: 0.6 }}
                                className="h-full rounded-full bg-gradient-to-r from-indigo-500/60 to-purple-500/60"
                            />
                        </div>
                    </div>
                    <button onClick={() => currentIndex < INSIGHTS.length - 1 && goTo(currentIndex + 1)} disabled={currentIndex === INSIGHTS.length - 1}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] disabled:opacity-20 hover:bg-white/[0.05] transition-all duration-500">
                        <ChevronRight className="w-5 h-5 text-white/30" />
                    </button>
                </div>

                {/* Card */}
                <AnimatePresence mode="wait" custom={direction}>
                    <motion.div key={page} custom={direction} variants={variants}
                        initial="enter" animate="center" exit="exit"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className={`rounded-[2rem] border ${cat.border} bg-white/[0.015] backdrop-blur-xl overflow-hidden ${cat.glow}`}
                    >
                        <div className="p-8">
                            {/* Category & Icon */}
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center gap-3">
                                    <motion.div
                                        animate={{ scale: [1, 1.05, 1] }}
                                        transition={{ duration: 3, repeat: Infinity }}
                                        className={`p-2.5 rounded-xl ${cat.bg}`}
                                    >
                                        <card.icon className={`w-5 h-5 ${cat.text}`} />
                                    </motion.div>
                                    <span className={`text-[10px] font-bold uppercase tracking-[0.2em] ${cat.text}`}>{card.category}</span>
                                </div>
                                {/* Save & Share */}
                                <div className="flex items-center gap-2">
                                    <motion.button whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}
                                        onClick={toggleSaved}
                                        className={`p-2 rounded-lg transition-all ${isSaved ? 'bg-amber-500/15 text-amber-400' : 'bg-white/[0.03] text-white/20 hover:text-amber-400'}`}>
                                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
                                    </motion.button>
                                    <motion.button whileHover={{ scale: 1.15 }} whileTap={{ scale: 0.9 }}
                                        className="p-2 rounded-lg bg-white/[0.03] text-white/20 hover:text-indigo-400 transition-all duration-500">
                                        <Share2 className="w-4 h-4" />
                                    </motion.button>
                                </div>
                            </div>

                            {/* Title */}
                            <h2 className="text-2xl md:text-3xl font-light text-white tracking-tight mb-6 leading-snug">
                                {card.title}
                            </h2>

                            {/* Body */}
                            <p className="text-white/30 leading-relaxed text-base mb-6">
                                {card.body}
                            </p>

                            {/* Source */}
                            <p className="text-[10px] text-white/15 tracking-wide mb-6 flex items-center gap-1.5">
                                <BookOpen className="w-3 h-3" />
                                Source: {card.source}
                            </p>

                            {/* Exercise Toggle */}
                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => setShowExercise(!showExercise)}
                                className={`w-full py-3.5 rounded-2xl border text-sm font-medium transition-all flex items-center justify-center gap-2 ${showExercise
                                    ? `${cat.border} ${cat.bg} ${cat.text}`
                                    : 'border-white/[0.04] bg-white/[0.02] text-white hover:bg-white/[0.03]'
                                    }`}
                            >
                                <Lightbulb className="w-4 h-4" />
                                {showExercise ? 'Hide Exercise' : 'Show Today\'s Exercise'}
                            </motion.button>

                            <AnimatePresence>
                                {showExercise && (
                                    <motion.div
                                        initial={{ height: 0, opacity: 0 }}
                                        animate={{ height: 'auto', opacity: 1 }}
                                        exit={{ height: 0, opacity: 0 }}
                                        className="overflow-hidden"
                                    >
                                        <div className={`mt-4 p-5 rounded-2xl ${cat.bg} border ${cat.border}`}>
                                            <p className={`text-sm ${cat.text} opacity-80 leading-relaxed italic`}>{card.exercise}</p>

                                            {/* Mark Complete */}
                                            <motion.button
                                                whileHover={{ scale: 1.02 }}
                                                whileTap={{ scale: 0.95 }}
                                                onClick={toggleExerciseComplete}
                                                className={`mt-4 w-full py-2.5 rounded-xl border text-xs font-medium transition-all flex items-center justify-center gap-2 ${isExerciseDone
                                                        ? 'border-emerald-500/20 bg-emerald-500/10 text-emerald-400'
                                                        : 'border-white/[0.04] bg-white/[0.02] text-white/30 hover:text-white'
                                                    }`}
                                            >
                                                <CheckCircle2 className="w-3.5 h-3.5" />
                                                {isExerciseDone ? 'Exercise Completed ✓' : 'Mark as Completed'}
                                            </motion.button>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </AnimatePresence>

                {/* Progress dots */}
                <div className="flex justify-center gap-1 mt-8 flex-wrap max-w-xs mx-auto">
                    {INSIGHTS.map((_, i) => (
                        <button key={i} onClick={() => goTo(i)}
                            className={`w-2 h-2 rounded-full transition-all ${i === currentIndex ? `${cat.bg.replace('/10', '/60')} scale-125 ring-1 ring-white/10` :
                                    i <= today ? 'bg-white/10 hover:bg-white/20' : 'bg-white/[0.03]'
                                }`}
                        />
                    ))}
                </div>

                {/* Category Breakdown */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
                    className="mt-8 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-4">
                        <Zap className="w-3.5 h-3.5 text-indigo-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Categories Explored</span>
                    </div>
                    <div className="space-y-2.5">
                        {categoryCount.map(([cat, count]) => {
                            const colors = CATEGORY_COLORS[cat] || CATEGORY_COLORS['Growth'];
                            return (
                                <div key={cat}>
                                    <div className="flex items-center justify-between mb-1">
                                        <span className={`text-[10px] ${colors.text} font-medium`}>{cat}</span>
                                        <span className="text-[10px] text-white/15">{count} insights</span>
                                    </div>
                                    <div className="h-1 bg-white/[0.03] rounded-full overflow-hidden">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${(count / (today + 1)) * 100}%` }}
                                            transition={{ duration: 0.8, delay: 0.5 }}
                                            className={`h-full rounded-full ${colors.bg.replace('/10', '/40')}`}
                                        />
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

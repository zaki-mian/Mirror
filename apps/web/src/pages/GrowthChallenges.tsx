import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Target, Check, Lock, Flame, Clock, ChevronRight, Trophy, Filter, TrendingUp, Award } from 'lucide-react';

interface Challenge {
    id: string;
    week: number;
    title: string;
    description: string;
    why: string;
    difficulty: 'Easy' | 'Medium' | 'Hard' | 'Extreme';
    duration: string;
    tasks: { text: string; done: boolean }[];
    unlocked: boolean;
}

const CHALLENGES: Challenge[] = [
    { id: 'w1', week: 1, title: 'The Honesty Experiment', description: 'Spend one full day answering every question with radical honesty — no white lies, no sugarcoating, no diplomatic dodging.', why: 'White lies are the foundation of social performance. Removing them for one day reveals how much of your personality is construction vs truth.', difficulty: 'Medium', duration: '1 day', tasks: [{ text: 'Choose your honesty day', done: false }, { text: 'Track every moment you wanted to lie', done: false }, { text: 'Write 3 insights from the experience', done: false }], unlocked: true },
    { id: 'w2', week: 2, title: 'The Discomfort Dive', description: 'Do one thing each day that makes you genuinely uncomfortable — not dangerous, but emotionally exposed. Eat alone at a restaurant. Compliment a stranger. Admit you don\'t know something you pretended to know.', why: 'Comfort zones are where personality calcifies. Growth only happens at the edge of discomfort. This challenge expands that edge.', difficulty: 'Hard', duration: '7 days', tasks: [{ text: 'Day 1: Eat alone in public', done: false }, { text: 'Day 2: Give a genuine compliment to a stranger', done: false }, { text: 'Day 3: Admit ignorance on something', done: false }, { text: 'Day 4: Ask for help on something you could do alone', done: false }, { text: 'Day 5: Share an unpopular opinion honestly', done: false }, { text: 'Day 6: Apologize for something old', done: false }, { text: 'Day 7: Reflect on what discomfort taught you', done: false }], unlocked: true },
    { id: 'w3', week: 3, title: 'The Digital Detox', description: 'Go 48 hours without social media. Not airplane mode — delete the apps. Notice what emotions surface when you can\'t scroll.', why: 'Social media provides a constant stream of external validation and distraction. Removing it forces you to sit with yourself — the person Mirror is built to reveal.', difficulty: 'Extreme', duration: '48 hours', tasks: [{ text: 'Delete social apps from phone', done: false }, { text: 'Journal each time you reach for your phone', done: false }, { text: 'Complete 48 hours', done: false }, { text: 'Write about what you discovered', done: false }], unlocked: true },
    { id: 'w4', week: 4, title: 'The Empathy Immersion', description: 'Choose someone you disagree with — politically, morally, personally. Spend a week genuinely trying to understand their perspective. Not to agree, but to understand.', why: 'The inability to understand "the other side" reveals the limits of your empathy. True empathy isn\'t agreeing — it\'s understanding.', difficulty: 'Hard', duration: '7 days', tasks: [{ text: 'Choose your person or group', done: false }, { text: 'Read 3 things written from their perspective', done: false }, { text: 'Write their argument as if you believed it', done: false }, { text: 'Identify 1 thing they\'re right about', done: false }], unlocked: false },
    { id: 'w5', week: 5, title: 'The Gratitude Depth', description: 'Go beyond "I\'m grateful for my family." Each day, write about one person and what SPECIFIC thing they did that changed you. Then tell them.', why: 'Surface gratitude is a performance. Deep gratitude — naming the specific, telling the person — is an act of vulnerable connection that transforms both parties.', difficulty: 'Medium', duration: '5 days', tasks: [{ text: 'Day 1: Identify 5 people who shaped you', done: false }, { text: 'Day 2-3: Write specific gratitude for each', done: false }, { text: 'Day 4-5: Tell at least 2 of them directly', done: false }], unlocked: false },
    { id: 'w6', week: 6, title: 'The Fear Inventory', description: 'Write down every fear you have — rational and irrational. Then rank them by how much they control your daily decisions. You\'ll be shocked.', why: 'Unexamined fear is the invisible architect of your life. Most people are living fear-driven lives while believing they\'re making free choices.', difficulty: 'Medium', duration: '3 days', tasks: [{ text: 'List every fear (aim for 20+)', done: false }, { text: 'Rank by daily decision impact', done: false }, { text: 'Choose one to confront this week', done: false }], unlocked: false },
];

const DIFFICULTY_COLORS: Record<string, { text: string; bg: string }> = {
    Easy: { text: 'text-emerald-400', bg: 'bg-emerald-500/10' },
    Medium: { text: 'text-amber-400', bg: 'bg-amber-500/10' },
    Hard: { text: 'text-orange-400', bg: 'bg-orange-500/10' },
    Extreme: { text: 'text-rose-400', bg: 'bg-rose-500/10' },
};

export default function GrowthChallenges() {
    const navigate = useNavigate();
    const [challenges, setChallenges] = useState(CHALLENGES);
    const [expandedId, setExpandedId] = useState<string | null>(null);
    const [filter, setFilter] = useState<string>('all');

    const toggleTask = (challengeId: string, taskIndex: number) => {
        setChallenges(challenges.map(c => {
            if (c.id !== challengeId) return c;
            const newTasks = c.tasks.map((t, i) => i === taskIndex ? { ...t, done: !t.done } : t);
            return { ...c, tasks: newTasks };
        }));
    };

    const unlockedChallenges = challenges.filter(c => c.unlocked);
    const totalTasks = unlockedChallenges.reduce((sum, c) => sum + c.tasks.length, 0);
    const completedTasks = unlockedChallenges.reduce((sum, c) => sum + c.tasks.filter(t => t.done).length, 0);
    const completedChallenges = unlockedChallenges.filter(c => c.tasks.every(t => t.done)).length;

    const displayed = filter === 'all' ? challenges : filter === 'unlocked' ? challenges.filter(c => c.unlocked) : filter === 'locked' ? challenges.filter(c => !c.unlocked) : challenges.filter(c => c.difficulty === filter);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-orange-950/10 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Growth Challenges</h1>
                        <p className="text-xs text-white/20 mt-0.5">Weekly missions that push you past your comfort zone</p>
                    </div>
                    <Target className="w-6 h-6 text-orange-400/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: Target, label: 'Challenges', value: `${unlockedChallenges.length}/${challenges.length}`, accent: 'text-orange-400' },
                        { icon: Trophy, label: 'Completed', value: String(completedChallenges), accent: 'text-emerald-400' },
                        { icon: Check, label: 'Tasks Done', value: `${completedTasks}/${totalTasks}`, accent: 'text-indigo-400' },
                        { icon: TrendingUp, label: 'Progress', value: totalTasks > 0 ? `${Math.round((completedTasks / totalTasks) * 100)}%` : '0%', accent: 'text-amber-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Progress Bar */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-5 mb-6">
                    <div className="flex items-center justify-between mb-3">
                        <span className="text-sm text-white/30">Overall Progress</span>
                        <span className="text-xs font-mono text-white">{completedTasks}/{totalTasks} tasks</span>
                    </div>
                    <div className="h-2 bg-white/[0.03] rounded-full overflow-hidden">
                        <motion.div animate={{ width: totalTasks > 0 ? `${(completedTasks / totalTasks) * 100}%` : '0%' }}
                            className="h-full rounded-full bg-gradient-to-r from-orange-400 to-amber-400" />
                    </div>
                </motion.div>

                {/* Filter Tabs */}
                <div className="flex items-center gap-2 mb-5 flex-wrap">
                    <Filter className="w-3.5 h-3.5 text-white/15 shrink-0" />
                    {[{ key: 'all', label: 'All' }, { key: 'unlocked', label: 'Unlocked' }, { key: 'locked', label: 'Locked' }, { key: 'Medium', label: 'Medium' }, { key: 'Hard', label: 'Hard' }, { key: 'Extreme', label: 'Extreme' }].map(f => (
                        <button key={f.key} onClick={() => setFilter(f.key)}
                            className={`px-3 py-1.5 rounded-lg text-[10px] font-bold uppercase tracking-[0.15em] whitespace-nowrap transition-all ${filter === f.key ? 'bg-white/[0.05] text-white' : 'bg-white/[0.02] text-white/20'}`}>
                            {f.label}
                        </button>
                    ))}
                </div>

                {/* Challenge Cards */}
                <div className="space-y-4">
                    <AnimatePresence mode="popLayout">
                        {displayed.map((challenge, i) => {
                            const expanded = expandedId === challenge.id;
                            const dc = DIFFICULTY_COLORS[challenge.difficulty];
                            const completedCount = challenge.tasks.filter(t => t.done).length;
                            const allDone = completedCount === challenge.tasks.length && challenge.unlocked;

                            return (
                                <motion.div key={challenge.id} layout initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: 0.05 + i * 0.05 }}
                                    className={`rounded-2xl border overflow-hidden ${!challenge.unlocked ? 'border-white/[0.03] bg-white/[0.005] opacity-60' :
                                        allDone ? 'border-emerald-500/15 bg-emerald-500/[0.02]' :
                                            'border-white/[0.04] bg-white/[0.015]'
                                        }`}>
                                    <button onClick={() => challenge.unlocked && setExpandedId(expanded ? null : challenge.id)}
                                        className="w-full p-6 flex items-start gap-4 text-left">
                                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${!challenge.unlocked ? 'bg-white/[0.02]' : allDone ? 'bg-emerald-500/10' : 'bg-orange-500/10'
                                            }`}>
                                            {!challenge.unlocked ? <Lock className="w-4 h-4 text-white/10" /> :
                                                allDone ? <Trophy className="w-4 h-4 text-emerald-400" /> :
                                                    <Flame className="w-4 h-4 text-orange-400" />}
                                        </div>
                                        <div className="flex-1 min-w-0">
                                            <div className="flex items-center gap-2 mb-1 flex-wrap">
                                                <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-white/15">Week {challenge.week}</span>
                                                <span className={`text-[9px] font-bold uppercase tracking-[0.15em] px-2 py-0.5 rounded ${dc.text} ${dc.bg}`}>{challenge.difficulty}</span>
                                                <span className="text-[10px] text-white/15 flex items-center gap-1"><Clock className="w-2.5 h-2.5" /> {challenge.duration}</span>
                                            </div>
                                            <h3 className="text-base font-medium text-white mb-1">{challenge.title}</h3>
                                            <p className="text-xs text-white/20 line-clamp-2">{challenge.description}</p>
                                            {challenge.unlocked && (
                                                <div className="mt-2 h-1 bg-white/[0.03] rounded-full overflow-hidden w-32">
                                                    <div className="h-full rounded-full bg-orange-400/50" style={{ width: `${(completedCount / challenge.tasks.length) * 100}%` }} />
                                                </div>
                                            )}
                                        </div>
                                        {challenge.unlocked && <ChevronRight className={`w-5 h-5 text-white/15 transition-transform shrink-0 mt-1 ${expanded ? 'rotate-90' : ''}`} />}
                                    </button>

                                    <AnimatePresence>
                                        {expanded && challenge.unlocked && (
                                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                                <div className="px-6 pb-6 border-t border-white/[0.04] pt-5 space-y-4">
                                                    <div className="rounded-xl bg-indigo-500/[0.04] border border-indigo-500/10 p-4">
                                                        <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-[0.2em] mb-1">Why This Matters</p>
                                                        <p className="text-xs text-white/30 leading-relaxed">{challenge.why}</p>
                                                    </div>

                                                    <div className="space-y-2">
                                                        {challenge.tasks.map((task, ti) => (
                                                            <button key={ti} onClick={() => toggleTask(challenge.id, ti)}
                                                                className={`w-full flex items-center gap-3 p-3 rounded-xl text-left transition-all ${task.done ? 'bg-emerald-500/[0.04]' : 'hover:bg-white/[0.02]'}`}>
                                                                <div className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 transition-all ${task.done ? 'border-emerald-400 bg-emerald-500' : 'border-slate-600'}`}>
                                                                    {task.done && <Check className="w-3 h-3 text-white" />}
                                                                </div>
                                                                <span className={`text-sm ${task.done ? 'text-white/20 line-through' : 'text-white'}`}>{task.text}</span>
                                                            </button>
                                                        ))}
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

                {/* Growth Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <Award className="w-3.5 h-3.5 text-orange-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Challenge Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        You've completed <span className="text-orange-300 font-medium">{completedTasks} of {totalTasks}</span> tasks across <span className="text-emerald-300 font-medium">{unlockedChallenges.length} unlocked</span> challenges.
                        {completedChallenges > 0
                            ? <> <span className="text-emerald-300 font-medium">{completedChallenges} challenge{completedChallenges > 1 ? 's' : ''}</span> fully completed. <span className="text-white font-medium">Discomfort is the currency of growth — and you're investing.</span></>
                            : <> <span className="text-white font-medium">The challenge isn't the activity itself — it's what surfaces inside you when you try.</span></>
                        }
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Lock, ChevronDown, Star, Sparkles, Zap, TrendingUp, BookMarked } from 'lucide-react';

interface Chapter {
    week: number;
    title: string;
    theme: string;
    summary: string;
    keyRevelation: string;
    quote: string;
    unlocked: boolean;
    emotionalArc: string;
}

const CHAPTERS: Chapter[] = [
    { week: 1, title: 'The Awakening', theme: 'First Contact with Self', summary: 'You arrived skeptical but curious. The first questions felt simple — but they planted seeds. By day 3, something shifted. You started answering not from your head, but from somewhere deeper.', keyRevelation: 'You realized that most of your "opinions" are borrowed from people you admire, not generated from your own experience.', quote: '"The beginning of wisdom is the statement: I do not know."', unlocked: true, emotionalArc: 'Skepticism → Curiosity → First Crack of Honesty' },
    { week: 2, title: 'The Uncomfortable Truth', theme: 'Confronting the Performance', summary: 'This was the hardest week. The questions got personal. You discovered how much of your daily life is performance — smiling when you\'re not happy, agreeing when you disagree, performing success.', keyRevelation: 'Your "authentic self" and your "social self" are two different people. You\'ve been living as the social one for so long you forgot the authentic one exists.', quote: '"We suffer more often in imagination than in reality." — Seneca', unlocked: true, emotionalArc: 'Resistance → Discomfort → Breakthrough' },
    { week: 3, title: 'The Mirror Cracks', theme: 'Shadow Emergence', summary: 'Your shadow appeared — the repressed anger, the hidden envy, the people-pleasing. It wasn\'t comfortable. But you didn\'t look away. That took courage you didn\'t know you had.', keyRevelation: 'The traits you judge most harshly in others are the traits you most strongly deny in yourself.', quote: '"Everything that irritates us about others can lead us to an understanding of ourselves." — Carl Jung', unlocked: true, emotionalArc: 'Fear → Confrontation → Acceptance' },
    { week: 4, title: 'The Unmasking', theme: 'Vulnerability as Strength', summary: 'You wrote your first Soul Letter. You shared something raw. And the response from a stranger proved what you always feared to believe: vulnerability is not weakness. It is the bravest thing.', keyRevelation: 'The wall you built to protect yourself is the same wall that keeps love out.', quote: '"Vulnerability is the birthplace of love, belonging, joy, courage." — Brené Brown', unlocked: false, emotionalArc: 'Guarded → Risking → Connection' },
    { week: 5, title: 'The Reckoning', theme: 'Values vs Behavior', summary: 'The Values Hierarchy revealed a disturbing truth: the things you claim to value most are not the things you actually prioritize.', keyRevelation: 'You don\'t have the values you think you have. You have the values your behavior demonstrates.', quote: '"People may hear your words, but they feel your attitude." — John C. Maxwell', unlocked: false, emotionalArc: 'Shock → Grief → Reconstruction' },
    { week: 6, title: 'The Integration', theme: 'Becoming Whole', summary: 'The contradictions start to make sense. The shadow isn\'t your enemy — it\'s your unlived potential.', keyRevelation: 'You don\'t need to become a different person. You need to become more of who you already are.', quote: '"The privilege of a lifetime is to become who you truly are." — Carl Jung', unlocked: false, emotionalArc: 'Understanding → Acceptance → Peace' },
    { week: 7, title: 'The Connection', theme: 'From Self to Others', summary: 'With a clearer understanding of yourself, your relationships transform. You stop performing. You start connecting.', keyRevelation: 'When you stop trying to be liked, people start to love you.', quote: '"The meeting of two personalities is like the contact of two chemical substances." — Carl Jung', unlocked: false, emotionalArc: 'Openness → Authentic Relating → Depth' },
    { week: 8, title: 'The Emergence', theme: 'Living Without the Mask', summary: 'You go an entire day without performing. No forced smiles. No strategic politeness. Just... you. It feels terrifying. Then freeing. Then natural.', keyRevelation: 'Authenticity is not something you achieve. It\'s something you practice — imperfectly, daily, courageously.', quote: '"Be yourself; everyone else is already taken." — Oscar Wilde', unlocked: false, emotionalArc: 'Practice → Terror → Liberation' },
];

export default function LifeChapters() {
    const navigate = useNavigate();
    const [expandedWeek, setExpandedWeek] = useState<number | null>(null);

    const unlockedCount = CHAPTERS.filter(c => c.unlocked).length;
    const progressPct = Math.round((unlockedCount / CHAPTERS.length) * 100);
    const currentWeek = unlockedCount;

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-indigo-950/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-15%] right-[-10%] w-[30%] h-[30%] bg-violet-950/10 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Life Chapters</h1>
                        <p className="text-xs text-white/20 mt-0.5">Your 90-day journey, told as a story</p>
                    </div>
                    <BookOpen className="w-6 h-6 text-indigo-400/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: BookMarked, label: 'Chapters', value: String(CHAPTERS.length), accent: 'text-indigo-400' },
                        { icon: Star, label: 'Unlocked', value: String(unlockedCount), accent: 'text-amber-400' },
                        { icon: TrendingUp, label: 'Progress', value: `${progressPct}%`, accent: 'text-emerald-400' },
                        { icon: Zap, label: 'Current', value: `Week ${currentWeek}`, accent: 'text-cyan-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Progress Bar */}
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}
                    className="mb-6 p-4 rounded-xl border border-white/[0.04] bg-white/[0.01]">
                    <div className="flex items-center justify-between mb-2">
                        <p className="text-[9px] text-white/15 uppercase tracking-[0.2em] font-bold">Journey Progress</p>
                        <span className="text-[10px] text-indigo-400 font-mono">{unlockedCount}/{CHAPTERS.length} chapters</span>
                    </div>
                    <div className="flex gap-1">
                        {CHAPTERS.map((ch, i) => (
                            <motion.div key={ch.week} initial={{ scaleY: 0 }} animate={{ scaleY: 1 }}
                                transition={{ duration: 0.4, delay: 0.15 + i * 0.05 }}
                                className={`flex-1 h-2 rounded-full origin-bottom ${ch.unlocked ? 'bg-indigo-500/50' : 'bg-white/[0.03]'}`} />
                        ))}
                    </div>
                </motion.div>

                {/* Timeline */}
                <div className="relative">
                    <div className="absolute left-6 top-0 bottom-0 w-px bg-gradient-to-b from-indigo-500/20 via-white/[0.06] to-transparent" />

                    <div className="space-y-4">
                        {CHAPTERS.map((chapter, i) => {
                            const expanded = expandedWeek === chapter.week;
                            return (
                                <motion.div key={chapter.week} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: 0.1 + i * 0.06 }}
                                    className="relative pl-16">
                                    {/* Timeline node */}
                                    <div className={`absolute left-4 top-6 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${chapter.unlocked ? 'border-indigo-400 bg-indigo-500/20' : 'border-white/[0.04] bg-white/[0.03]'}`}>
                                        {chapter.unlocked ? <Star className="w-2.5 h-2.5 text-indigo-400" /> : <Lock className="w-2.5 h-2.5 text-white/15" />}
                                    </div>

                                    <div className={`rounded-2xl border overflow-hidden transition-all ${!chapter.unlocked ? 'border-white/[0.03] bg-white/[0.005] opacity-50' : expanded ? 'border-indigo-500/15 bg-indigo-500/[0.02]' : 'border-white/[0.04] bg-white/[0.015]'}`}>
                                        <button onClick={() => chapter.unlocked && setExpandedWeek(expanded ? null : chapter.week)}
                                            className="w-full p-6 text-left hover:bg-white/[0.02] transition-colors">
                                            <div className="flex items-center gap-2 mb-1">
                                                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-white/15">Week {chapter.week}</span>
                                                {chapter.unlocked && <span className="text-[9px] text-indigo-400 bg-indigo-500/10 px-1.5 py-0.5 rounded font-bold">{chapter.theme}</span>}
                                            </div>
                                            <h3 className="text-lg font-light text-white mb-1">{chapter.title}</h3>
                                            {chapter.unlocked && (
                                                <p className="text-[10px] text-white/15 italic">{chapter.emotionalArc}</p>
                                            )}
                                            {chapter.unlocked && (
                                                <ChevronDown className={`w-4 h-4 text-white/15 mt-2 transition-transform ${expanded ? 'rotate-180' : ''}`} />
                                            )}
                                        </button>

                                        <AnimatePresence>
                                            {expanded && chapter.unlocked && (
                                                <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                                    exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                                    <div className="px-6 pb-6 border-t border-white/[0.04] pt-5 space-y-4">
                                                        <p className="text-sm text-white/40 leading-relaxed">{chapter.summary}</p>

                                                        <div className="rounded-xl bg-indigo-500/[0.04] border border-indigo-500/10 p-4">
                                                            <div className="flex items-center gap-2 mb-2">
                                                                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                                                                <span className="text-[9px] font-bold text-indigo-400 uppercase tracking-[0.2em]">Key Revelation</span>
                                                            </div>
                                                            <p className="text-sm text-white/90 leading-relaxed italic">{chapter.keyRevelation}</p>
                                                        </div>

                                                        <p className="text-xs text-white/15 italic text-center pt-2">{chapter.quote}</p>
                                                    </div>
                                                </motion.div>
                                            )}
                                        </AnimatePresence>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </div>

                {/* Insight */}
                <motion.div initial={{ opacity: 0, y: 15 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }}
                    className="mt-6 p-5 rounded-2xl border border-white/[0.04] bg-white/[0.02]">
                    <div className="flex items-center gap-2 mb-3">
                        <Zap className="w-3.5 h-3.5 text-indigo-400" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Journey Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        You're in <span className="text-indigo-300 font-medium">Week {currentWeek}</span> of your journey.
                        Each chapter unlocked a deeper layer of self-awareness.
                        The emotional arc from <span className="text-indigo-300 font-medium">Skepticism → Acceptance</span> shows
                        genuine growth — not comfort, but courage.
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

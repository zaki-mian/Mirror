import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Skull, Clock, Pen, Send, HelpCircle, Hourglass, BookOpen, Calendar, Flame } from 'lucide-react';

interface MortalityQuestion {
    id: string;
    question: string;
    context: string;
    category: string;
}

const QUESTIONS: MortalityQuestion[] = [
    { id: 'regret', question: 'If you died tonight, what would you most regret not saying — and to whom?', context: 'The top deathbed regret, according to palliative care nurse Bronnie Ware, is: "I wish I\'d had the courage to live a life true to myself, not the life others expected of me."', category: 'Regret' },
    { id: 'legacy', question: 'What would people say at your funeral? And is it what you\'d want them to say?', context: 'This gap between your current reputation and your desired legacy reveals exactly what you need to change — starting today.', category: 'Legacy' },
    { id: 'time', question: 'If you had exactly one year left, what would you stop doing immediately?', context: 'Whatever you\'d stop doing with one year left — you should probably stop doing now.', category: 'Priorities' },
    { id: 'fear', question: 'What are you afraid of losing more than life itself?', context: 'This thing you fear losing — it owns you. True freedom comes from loosening that grip.', category: 'Fear' },
    { id: 'meaning', question: 'Has your life so far created more meaning for others, or mostly consumed meaning from others?', context: 'Victor Frankl survived Auschwitz and concluded: meaning isn\'t found — it\'s created. Through what you give, not what you take.', category: 'Meaning' },
    { id: 'today', question: 'If today repeated forever — this exact day — would that be heaven or hell?', context: 'Nietzsche\'s eternal recurrence: the ultimate test of how you\'re living.', category: 'Present' },
];

const STOIC_MEDITATIONS = [
    { author: 'Marcus Aurelius', text: 'You could leave life right now. Let that determine what you do and say and think.' },
    { author: 'Seneca', text: 'It is not that we have a short time to live, but that we waste a great deal of it.' },
    { author: 'Epictetus', text: 'Let death and exile, and all other things which appear terrible, be daily before your eyes, but death chiefly.' },
    { author: 'Steve Jobs', text: 'Remembering that I\'ll be dead soon is the most important tool I\'ve ever encountered to help me make the big choices in life.' },
];

const ASSUMED_AGE = 25;
const LIFE_EXPECTANCY = 80;

export default function MortalityMeditation() {
    const navigate = useNavigate();
    const [activeQ, setActiveQ] = useState<string | null>(null);
    const [journal, setJournal] = useState('');
    const [saved, setSaved] = useState(false);
    const [answeredIds, setAnsweredIds] = useState<Set<string>>(new Set());
    const [liveSeconds, setLiveSeconds] = useState(0);

    useEffect(() => {
        const t = setInterval(() => setLiveSeconds(s => s + 1), 1000);
        return () => clearInterval(t);
    }, []);

    const handleSave = () => {
        if (journal.trim() && activeQ) {
            setSaved(true);
            setAnsweredIds(prev => new Set(prev).add(activeQ));
            setTimeout(() => setSaved(false), 2000);
        }
    };

    const medIdx = new Date().getDate() % STOIC_MEDITATIONS.length;
    const yearsLeft = Math.max(0, LIFE_EXPECTANCY - ASSUMED_AGE);
    const daysLeft = yearsLeft * 365;
    const weekendsLeft = yearsLeft * 52;
    const lifePctUsed = Math.round((ASSUMED_AGE / LIFE_EXPECTANCY) * 100);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-[#020108]/20 rounded-full blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-6">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Memento Mori</h1>
                        <p className="text-xs text-white/20 mt-0.5">Remember you will die — and let it set you free</p>
                    </div>
                    <Skull className="w-6 h-6 text-white/20/40" />
                </header>

                {/* Stats Strip */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="grid grid-cols-4 gap-2 mb-6">
                    {[
                        { icon: Hourglass, label: 'Years Left', value: `~${yearsLeft}`, accent: 'text-white/30' },
                        { icon: Calendar, label: 'Weekends Left', value: weekendsLeft.toLocaleString(), accent: 'text-amber-400' },
                        { icon: Flame, label: 'Life Used', value: `${lifePctUsed}%`, accent: 'text-rose-400' },
                        { icon: BookOpen, label: 'Answered', value: `${answeredIds.size}/${QUESTIONS.length}`, accent: 'text-emerald-400' },
                    ].map(s => (
                        <div key={s.label} className="p-2.5 rounded-xl border border-white/[0.04] bg-white/[0.02] text-center">
                            <s.icon className={`w-3.5 h-3.5 ${s.accent} mx-auto mb-1`} />
                            <p className={`text-sm font-light ${s.accent}`}>{s.value}</p>
                            <p className="text-[8px] text-white/15 uppercase tracking-wider">{s.label}</p>
                        </div>
                    ))}
                </motion.div>

                {/* Time Counter */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                    className="rounded-[2rem] border border-white/[0.04] bg-white/[0.01] p-8 mb-6 text-center">
                    <Hourglass className="w-8 h-8 text-white/15 mx-auto mb-4" />
                    <p className="text-3xl font-[200] text-white mb-2">~{yearsLeft} years</p>
                    <p className="text-xs text-white/15">≈ {daysLeft.toLocaleString()} days remaining</p>

                    {/* Life bar */}
                    <div className="mt-5 px-4">
                        <div className="h-3 bg-white/[0.03] rounded-full overflow-hidden">
                            <motion.div initial={{ width: 0 }} animate={{ width: `${lifePctUsed}%` }}
                                transition={{ duration: 2 }}
                                className="h-full rounded-full bg-gradient-to-r from-slate-600 to-rose-500/60" />
                        </div>
                        <div className="flex justify-between mt-1">
                            <span className="text-[9px] text-white/15">Born</span>
                            <span className="text-[9px] text-white/20 font-medium">You are here ({lifePctUsed}%)</span>
                            <span className="text-[9px] text-white/15">~{LIFE_EXPECTANCY}</span>
                        </div>
                    </div>

                    {/* Live ticker */}
                    <p className="text-xs text-white/10 mt-4 italic">
                        {liveSeconds > 0 && <span className="text-rose-400/60">{liveSeconds}s</span>}{' '}
                        passed since you opened this page. That time is gone forever.
                    </p>
                </motion.div>

                {/* Daily Stoic Meditation */}
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
                    className="rounded-2xl border border-white/[0.04]/20 bg-white/[0.03]/[0.04] p-6 mb-6 text-center">
                    <p className="text-sm text-white/40 italic leading-relaxed">"{STOIC_MEDITATIONS[medIdx].text}"</p>
                    <p className="text-xs text-white/15 mt-2">— {STOIC_MEDITATIONS[medIdx].author}</p>
                </motion.div>

                {/* Questions */}
                <h3 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-4 px-1 flex items-center gap-2">
                    <HelpCircle className="w-3.5 h-3.5" /> Confrontation Questions
                </h3>
                <div className="space-y-3">
                    {QUESTIONS.map((q, i) => {
                        const isAnswered = answeredIds.has(q.id);
                        return (
                            <motion.div key={q.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.2 + i * 0.05 }}
                                className={`rounded-2xl border overflow-hidden ${isAnswered ? 'border-emerald-500/10 bg-emerald-500/[0.01]' : 'border-white/[0.04] bg-white/[0.01]'}`}>
                                <button onClick={() => { setActiveQ(activeQ === q.id ? null : q.id); setJournal(''); setSaved(false); }}
                                    className="w-full p-5 text-left hover:bg-white/[0.02] transition-colors">
                                    <div className="flex items-center gap-2 mb-2">
                                        <Clock className="w-3 h-3 text-white/15" />
                                        <span className="text-[9px] font-bold uppercase tracking-[0.15em] text-white/15">{q.category}</span>
                                        {isAnswered && <span className="text-[8px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded font-bold uppercase">Answered</span>}
                                    </div>
                                    <p className="text-sm text-white/90 leading-relaxed">{q.question}</p>
                                </button>
                                {activeQ === q.id && (
                                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                                        className="overflow-hidden">
                                        <div className="px-5 pb-5 border-t border-white/[0.04] pt-4 space-y-4">
                                            <p className="text-xs text-white/20 leading-relaxed">{q.context}</p>
                                            <div>
                                                <div className="flex items-center gap-2 mb-2">
                                                    <Pen className="w-3 h-3 text-white/20" />
                                                    <span className="text-[10px] text-white/20 uppercase tracking-[0.2em]">Your Answer</span>
                                                </div>
                                                <textarea value={journal} onChange={(e) => { setJournal(e.target.value); setSaved(false); }}
                                                    placeholder="Be brutally honest with yourself..."
                                                    className="w-full bg-white/[0.02] border border-white/[0.04] rounded-xl p-4 text-white text-sm min-h-[80px] resize-none focus:outline-none focus:ring-1 focus:ring-slate-500/20 placeholder:text-white/10 transition-all duration-500" />
                                                <div className="flex justify-end mt-2">
                                                    <button onClick={handleSave} disabled={!journal.trim()}
                                                        className={`px-4 py-2 rounded-lg text-xs font-medium flex items-center gap-1.5 transition-all disabled:opacity-30 ${saved ? 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/20' : 'bg-white/[0.04] text-white border border-white/[0.05]'}`}>
                                                        <Send className="w-3 h-3" /> {saved ? 'Saved ✓' : 'Save'}
                                                    </button>
                                                </div>
                                            </div>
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
                        <Skull className="w-3.5 h-3.5 text-white/30" />
                        <span className="text-xs font-bold text-white/20 uppercase tracking-[0.2em]">Mortality Insight</span>
                    </div>
                    <p className="text-sm text-white/30 leading-relaxed">
                        You have approximately <span className="text-white font-medium">{weekendsLeft} weekends</span> remaining.
                        That's not a lot. The Stoics didn't meditate on death to be morbid — they did it to become
                        <span className="text-white font-medium"> urgently alive</span>. What would change if you truly believed today could be your last?
                    </p>
                </motion.div>
            </div>
        </div>
    );
}

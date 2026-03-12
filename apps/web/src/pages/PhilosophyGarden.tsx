import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, ChevronLeft, ChevronRight, Pen, Sparkles, Send } from 'lucide-react';

interface PhilosophyCard {
    day: number;
    school: string;
    schoolColor: string;
    thinker: string;
    thinkerYears: string;
    quote: string;
    question: string;
    context: string;
}

const PHILOSOPHY: PhilosophyCard[] = [
    { day: 1, school: 'Stoicism', schoolColor: 'text-blue-400', thinker: 'Marcus Aurelius', thinkerYears: '121–180 AD', quote: 'You have power over your mind — not outside events. Realize this, and you will find strength.', question: 'What happened today that disturbed your peace? Could you have controlled it? What can you control instead?', context: 'The Roman Emperor wrote Meditations while fighting wars at the empire\'s border — proving that inner peace doesn\'t require outer peace.' },
    { day: 2, school: 'Existentialism', schoolColor: 'text-rose-400', thinker: 'Jean-Paul Sartre', thinkerYears: '1905–1980', quote: 'Man is condemned to be free; because once thrown into the world, he is responsible for everything he does.', question: 'What decision have you been avoiding? What does your avoidance reveal about what you truly want?', context: 'Sartre argued that there is no predetermined human nature — you are what you choose to be, every single moment. That freedom is both liberating and terrifying.' },
    { day: 3, school: 'Eastern Philosophy', schoolColor: 'text-emerald-400', thinker: 'Lao Tzu', thinkerYears: '~6th century BC', quote: 'He who knows others is wise; he who knows himself is enlightened.', question: 'What is one thing about yourself that you know intellectually but refuse to accept emotionally?', context: 'The Tao Te Ching teaches that true wisdom flows from self-knowledge, not from accumulating facts about the external world.' },
    { day: 4, school: 'Absurdism', schoolColor: 'text-amber-400', thinker: 'Albert Camus', thinkerYears: '1913–1960', quote: 'In the depth of winter, I finally learned that within me there lay an invincible summer.', question: 'What is the most meaningless routine in your life? What meaning could you choose to give it?', context: 'Camus believed life has no inherent meaning — and that this is not despair, but freedom. You must imagine Sisyphus happy.' },
    { day: 5, school: 'Zen Buddhism', schoolColor: 'text-cyan-400', thinker: 'Thich Nhat Hanh', thinkerYears: '1926–2022', quote: 'The present moment is the only moment available to us, and it is the door to all moments.', question: 'When was the last time you were fully present — not planning, not regretting, just being?', context: 'Thich Nhat Hanh survived the Vietnam War and still taught that peace is found not in the absence of conflict, but in the quality of attention you bring to each breath.' },
    { day: 6, school: 'Stoicism', schoolColor: 'text-blue-400', thinker: 'Epictetus', thinkerYears: '50–135 AD', quote: 'It\'s not what happens to you, but how you react to it that matters.', question: 'Think of your last emotional reaction. Was it proportional to the event? What pattern does that reveal?', context: 'Epictetus was born a slave and became one of the most influential philosophers in history. He taught that freedom begins in the mind.' },
    { day: 7, school: 'Existentialism', schoolColor: 'text-rose-400', thinker: 'Søren Kierkegaard', thinkerYears: '1813–1855', quote: 'Life can only be understood backwards; but it must be lived forwards.', question: 'What experience from your past seemed terrible when it happened, but now revealed itself as a gift?', context: 'Kierkegaard, the father of existentialism, spent his life wrestling with anxiety, faith, and the leap required to live authentically.' },
    { day: 8, school: 'Eastern Philosophy', schoolColor: 'text-emerald-400', thinker: 'Rumi', thinkerYears: '1207–1273', quote: 'The wound is the place where the Light enters you.', question: 'What is your deepest wound? How has it shaped the person you are becoming?', context: 'Rumi\'s poetry bridges Persian mysticism with universal human longing. He taught that suffering is not punishment — it is transformation.' },
    { day: 9, school: 'Pragmatism', schoolColor: 'text-orange-400', thinker: 'William James', thinkerYears: '1842–1910', quote: 'The greatest weapon against stress is our ability to choose one thought over another.', question: 'What thought pattern loops in your mind when you\'re stressed? Can you name it — and then choose differently?', context: 'William James, the father of American psychology, understood that consciousness is not passive — it is an active choice, every moment.' },
    { day: 10, school: 'Nihilism → Meaning', schoolColor: 'text-purple-400', thinker: 'Friedrich Nietzsche', thinkerYears: '1844–1900', quote: 'He who has a WHY to live can bear almost any HOW.', question: 'What is your WHY — the thing you would endure pain for? Is it truly yours, or was it given to you?', context: 'Nietzsche is misunderstood as a nihilist. He actually believed that once you destroy false meaning, you must create your own — and that creation is the highest human act.' },
    { day: 11, school: 'Phenomenology', schoolColor: 'text-teal-400', thinker: 'Simone de Beauvoir', thinkerYears: '1908–1986', quote: 'One is not born, but rather becomes, a woman.', question: 'How much of who you are was chosen by you — and how much was constructed by society, family, and expectation?', context: 'De Beauvoir dismantled the idea that identity is fixed. She showed that much of who we "are" is actually who we were told to be.' },
    { day: 12, school: 'Zen Buddhism', schoolColor: 'text-cyan-400', thinker: 'Alan Watts', thinkerYears: '1915–1973', quote: 'Muddy water is best cleared by leaving it alone.', question: 'What problem in your life might solve itself if you stopped trying to fix it?', context: 'Watts brought Eastern wisdom to the West with radical simplicity. He taught that our obsessive need to control is itself the source of suffering.' },
];

const SCHOOL_COLORS: Record<string, { bg: string; border: string }> = {
    Stoicism: { bg: 'bg-blue-500/10', border: 'border-blue-500/15' },
    Existentialism: { bg: 'bg-rose-500/10', border: 'border-rose-500/15' },
    'Eastern Philosophy': { bg: 'bg-emerald-500/10', border: 'border-emerald-500/15' },
    Absurdism: { bg: 'bg-amber-500/10', border: 'border-amber-500/15' },
    'Zen Buddhism': { bg: 'bg-cyan-500/10', border: 'border-cyan-500/15' },
    Pragmatism: { bg: 'bg-orange-500/10', border: 'border-orange-500/15' },
    'Nihilism → Meaning': { bg: 'bg-purple-500/10', border: 'border-purple-500/15' },
    Phenomenology: { bg: 'bg-teal-500/10', border: 'border-teal-500/15' },
};

export default function PhilosophyGarden() {
    const navigate = useNavigate();
    const today = new Date().getDate() % PHILOSOPHY.length;
    const [currentIndex, setCurrentIndex] = useState(today);
    const [journal, setJournal] = useState('');
    const [saved, setSaved] = useState(false);
    const [[page, direction], setPage] = useState([0, 0]);

    const card = PHILOSOPHY[currentIndex];
    const sc = SCHOOL_COLORS[card.school] || SCHOOL_COLORS.Stoicism;

    const goTo = (newIndex: number) => {
        const dir = newIndex > currentIndex ? 1 : -1;
        setCurrentIndex(newIndex);
        setPage([page + dir, dir]);
        setJournal(''); setSaved(false);
    };

    const handleSave = () => {
        if (!journal.trim()) return;
        setSaved(true);
    };

    const variants = {
        enter: (dir: number) => ({ x: dir > 0 ? 300 : -300, opacity: 0 }),
        center: { x: 0, opacity: 1 },
        exit: (dir: number) => ({ x: dir > 0 ? -300 : 300, opacity: 0 }),
    };

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-10%] w-[50%] h-[50%] bg-emerald-950/10 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-15%] left-[-10%] w-[40%] h-[40%] bg-purple-950/10 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Philosophy Garden</h1>
                        <p className="text-xs text-white/20 mt-0.5">Wisdom that shaped humanity, one day at a time</p>
                    </div>
                    <BookOpen className="w-6 h-6 text-emerald-400/40" />
                </header>

                {/* Navigation */}
                <div className="flex items-center justify-between mb-6">
                    <button onClick={() => currentIndex > 0 && goTo(currentIndex - 1)} disabled={currentIndex === 0}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] disabled:opacity-20 hover:bg-white/[0.05] transition-all duration-500">
                        <ChevronLeft className="w-5 h-5 text-white/30" />
                    </button>
                    <span className="text-xs text-white/20 tracking-[0.2em] uppercase">Day {card.day} of 90</span>
                    <button onClick={() => currentIndex < PHILOSOPHY.length - 1 && goTo(currentIndex + 1)} disabled={currentIndex === PHILOSOPHY.length - 1}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] disabled:opacity-20 hover:bg-white/[0.05] transition-all duration-500">
                        <ChevronRight className="w-5 h-5 text-white/30" />
                    </button>
                </div>

                {/* Philosophy Card */}
                <AnimatePresence mode="wait" custom={direction}>
                    <motion.div key={page} custom={direction} variants={variants}
                        initial="enter" animate="center" exit="exit"
                        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                        className="rounded-[2rem] border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl overflow-hidden">
                        <div className="p-8">
                            {/* School Badge */}
                            <div className="flex items-center gap-3 mb-6">
                                <span className={`px-3 py-1 rounded-lg ${sc.bg} ${sc.border} border text-[10px] font-bold ${card.schoolColor} tracking-[0.15em] uppercase`}>
                                    {card.school}
                                </span>
                            </div>

                            {/* Quote */}
                            <div className="mb-6">
                                <Sparkles className="w-5 h-5 text-white/10 mb-3" />
                                <blockquote className="text-xl md:text-2xl font-light text-white leading-relaxed italic tracking-tight">
                                    "{card.quote}"
                                </blockquote>
                            </div>

                            {/* Thinker */}
                            <div className="flex items-center gap-3 mb-6 pb-6 border-b border-white/[0.04]">
                                <div className="w-10 h-10 rounded-full bg-white/[0.03] border border-white/[0.04] flex items-center justify-center text-xs text-white font-medium">
                                    {card.thinker.split(' ').map(n => n[0]).join('')}
                                </div>
                                <div>
                                    <p className="text-sm text-white font-medium">{card.thinker}</p>
                                    <p className="text-[10px] text-white/15">{card.thinkerYears}</p>
                                </div>
                            </div>

                            {/* Context */}
                            <p className="text-sm text-white/20 leading-relaxed mb-6">{card.context}</p>

                            {/* Reflection Question */}
                            <div className={`rounded-2xl ${sc.bg} border ${sc.border} p-5 mb-6`}>
                                <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/20 mb-2">Today's Reflection</p>
                                <p className="text-sm text-white/90 leading-relaxed">{card.question}</p>
                            </div>

                            {/* Journaling Space */}
                            <div className="mt-4">
                                <div className="flex items-center gap-2 mb-3">
                                    <Pen className="w-3.5 h-3.5 text-white/20" />
                                    <span className="text-xs text-white/20 uppercase tracking-[0.2em] font-bold">Your Response</span>
                                </div>
                                <textarea
                                    value={journal}
                                    onChange={(e) => { setJournal(e.target.value); setSaved(false); }}
                                    placeholder="Write your honest reflection here..."
                                    className="w-full bg-white/[0.02] border border-white/[0.04] rounded-2xl p-5 text-white min-h-[120px] text-sm leading-relaxed resize-none focus:outline-none focus:ring-1 focus:ring-emerald-500/20 focus:border-emerald-500/20 placeholder:text-white/15 transition-all duration-500"
                                />
                                <div className="flex items-center justify-between mt-3">
                                    <span className="text-[10px] text-white/15">{journal.trim().split(/\s+/).filter(Boolean).length} words</span>
                                    <motion.button
                                        whileHover={{ scale: 1.03 }}
                                        whileTap={{ scale: 0.97 }}
                                        onClick={handleSave}
                                        disabled={!journal.trim() || saved}
                                        className={`px-5 py-2 rounded-xl text-sm font-medium flex items-center gap-2 transition-all disabled:opacity-30 ${saved ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-300' : 'bg-white/[0.04] border border-white/[0.05] text-white hover:bg-white/[0.1]'
                                            }`}>
                                        <Send className="w-3.5 h-3.5" /> {saved ? 'Saved ✓' : 'Save Reflection'}
                                    </motion.button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>
        </div>
    );
}

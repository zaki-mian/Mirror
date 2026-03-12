import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Share2, Download, Heart, Sparkles, RefreshCw, ChevronLeft, ChevronRight, Copy, Check } from 'lucide-react';

interface InsightCard {
    id: string;
    quote: string;
    source: string;
    category: string;
    gradient: string;
    textColor: string;
    dayGenerated: number;
    likes: number;
    isLiked: boolean;
}

const INSIGHT_CARDS: InsightCard[] = [
    {
        id: '1',
        quote: "The truth you avoid today becomes the pattern you repeat tomorrow.",
        source: 'Day 28 - Shadow Work',
        category: 'Shadow',
        gradient: 'from-violet-600 via-purple-500 to-indigo-600',
        textColor: 'text-white',
        dayGenerated: 28,
        likes: 142,
        isLiked: false,
    },
    {
        id: '2',
        quote: "Vulnerability is not the absence of armor. It is the courage to remove it in the presence of another.",
        source: 'Day 42 - Connection Depth',
        category: 'Connection',
        gradient: 'from-rose-500 via-pink-500 to-fuchsia-500',
        textColor: 'text-white',
        dayGenerated: 42,
        likes: 238,
        isLiked: true,
    },
    {
        id: '3',
        quote: "You are not broken. You are unfinished.",
        source: 'Day 14 - Core Beliefs',
        category: 'Identity',
        gradient: 'from-cyan-500 via-teal-400 to-emerald-500',
        textColor: 'text-white',
        dayGenerated: 14,
        likes: 89,
        isLiked: false,
    },
    {
        id: '4',
        quote: "The loudest inner critic is often the echo of someone else's fear.",
        source: 'Day 35 - Inner Critic',
        category: 'Psychology',
        gradient: 'from-amber-500 via-orange-400 to-yellow-500',
        textColor: 'text-black/80',
        dayGenerated: 35,
        likes: 176,
        isLiked: true,
    },
    {
        id: '5',
        quote: "Healing is not about becoming a new person. It is about becoming the person you were before the world told you who to be.",
        source: 'Day 58 - Self-Compassion',
        category: 'Growth',
        gradient: 'from-indigo-500 via-blue-500 to-sky-500',
        textColor: 'text-white',
        dayGenerated: 58,
        likes: 312,
        isLiked: false,
    },
    {
        id: '6',
        quote: "The gap between who you are and who you want to be is called growth. Stop calling it failure.",
        source: 'Day 52 - Growth Challenges',
        category: 'Mindset',
        gradient: 'from-emerald-500 via-green-400 to-lime-500',
        textColor: 'text-black/80',
        dayGenerated: 52,
        likes: 267,
        isLiked: true,
    },
];

export default function InsightCards() {
    const navigate = useNavigate();
    const [cards] = useState<InsightCard[]>(INSIGHT_CARDS);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [copiedId, setCopiedId] = useState<string | null>(null);
    const [likedCards, setLikedCards] = useState<Set<string>>(new Set(cards.filter(c => c.isLiked).map(c => c.id)));

    const currentCard = cards[currentIndex];

    const next = () => setCurrentIndex(i => (i + 1) % cards.length);
    const prev = () => setCurrentIndex(i => (i - 1 + cards.length) % cards.length);

    const toggleLike = (id: string) => {
        setLikedCards(prev => {
            const next = new Set(prev);
            if (next.has(id)) next.delete(id);
            else next.add(id);
            return next;
        });
    };

    const copyQuote = (card: InsightCard) => {
        navigator.clipboard.writeText(`"${card.quote}" - Mirror, ${card.source}`);
        setCopiedId(card.id);
        setTimeout(() => setCopiedId(null), 2000);
    };

    return (
        <div className="min-h-screen bg-[#020108] text-white relative overflow-hidden font-sans">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] left-[-15%] w-[55%] h-[55%] rounded-full bg-purple-950/8 blur-[160px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[45%] h-[45%] rounded-full bg-pink-950/10 blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Insight Cards</h1>
                        <p className="text-xs text-white/20 mt-0.5">Wisdom distilled from your journey</p>
                    </div>
                    <button onClick={next} className="p-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.05] transition-colors" title="Shuffle">
                        <RefreshCw className="w-4 h-4 text-white/30" />
                    </button>
                </header>

                {/* Featured Card - Large */}
                <div className="relative mb-8">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={currentCard.id}
                            initial={{ opacity: 0, scale: 0.95, rotateY: -10 }}
                            animate={{ opacity: 1, scale: 1, rotateY: 0 }}
                            exit={{ opacity: 0, scale: 0.95, rotateY: 10 }}
                            transition={{ duration: 0.4 }}
                            className={`rounded-3xl bg-gradient-to-br ${currentCard.gradient} p-8 md:p-12 min-h-[320px] flex flex-col justify-between shadow-2xl relative overflow-hidden`}
                        >
                            {/* Decorative elements */}
                            <div className="absolute top-0 right-0 w-40 h-40 bg-white/[0.04] rounded-full -translate-y-1/2 translate-x-1/2" />
                            <div className="absolute bottom-0 left-0 w-32 h-32 bg-black/[0.06] rounded-full translate-y-1/2 -translate-x-1/2" />

                            <div className="relative z-10">
                                <div className="flex items-center gap-2 mb-6">
                                    <Sparkles className={`w-4 h-4 ${currentCard.textColor} opacity-60`} />
                                    <span className={`text-[10px] ${currentCard.textColor} opacity-60 uppercase tracking-[0.2em] font-bold`}>
                                        {currentCard.category}
                                    </span>
                                </div>
                                <blockquote className={`text-xl md:text-2xl font-light leading-relaxed ${currentCard.textColor}`}>
                                    &ldquo;{currentCard.quote}&rdquo;
                                </blockquote>
                            </div>

                            <div className="relative z-10 flex items-center justify-between mt-8">
                                <span className={`text-xs ${currentCard.textColor} opacity-50`}>{currentCard.source}</span>
                                <div className="flex items-center gap-3">
                                    <button onClick={() => copyQuote(currentCard)}
                                        className={`p-2 rounded-lg ${currentCard.textColor === 'text-white' ? 'bg-white/10 hover:bg-white/20' : 'bg-black/10 hover:bg-black/20'} transition-colors`}>
                                        {copiedId === currentCard.id ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                                    </button>
                                    <button className={`p-2 rounded-lg ${currentCard.textColor === 'text-white' ? 'bg-white/10 hover:bg-white/20' : 'bg-black/10 hover:bg-black/20'} transition-colors`}>
                                        <Share2 className="w-4 h-4" />
                                    </button>
                                    <button onClick={() => toggleLike(currentCard.id)}
                                        className={`p-2 rounded-lg ${currentCard.textColor === 'text-white' ? 'bg-white/10 hover:bg-white/20' : 'bg-black/10 hover:bg-black/20'} transition-colors`}>
                                        <Heart className={`w-4 h-4 ${likedCards.has(currentCard.id) ? 'fill-current' : ''}`} />
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </AnimatePresence>

                    {/* Navigation arrows */}
                    <div className="flex items-center justify-between mt-4">
                        <button onClick={prev} className="p-2 rounded-lg hover:bg-white/[0.03] transition-colors">
                            <ChevronLeft className="w-5 h-5 text-white/20" />
                        </button>
                        <div className="flex gap-1.5">
                            {cards.map((_, i) => (
                                <button key={i} onClick={() => setCurrentIndex(i)}
                                    className={`w-2 h-2 rounded-full transition-all ${i === currentIndex ? 'bg-white scale-125' : 'bg-white/[0.1] hover:bg-white/[0.2]'}`} />
                            ))}
                        </div>
                        <button onClick={next} className="p-2 rounded-lg hover:bg-white/[0.03] transition-colors">
                            <ChevronRight className="w-5 h-5 text-white/20" />
                        </button>
                    </div>
                </div>

                {/* All Cards Grid */}
                <div className="mb-4 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-indigo-400" />
                    <h3 className="text-sm font-medium text-white">Your Collection</h3>
                    <span className="text-[10px] text-white/15 ml-auto">{cards.length} insights</span>
                </div>
                <div className="grid grid-cols-2 gap-3 mb-12">
                    {cards.map((card, i) => (
                        <motion.div
                            key={card.id}
                            initial={{ opacity: 0, y: 15 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.06 }}
                            whileHover={{ y: -3 }}
                            onClick={() => setCurrentIndex(i)}
                            className={`rounded-2xl bg-gradient-to-br ${card.gradient} p-5 cursor-pointer min-h-[140px] flex flex-col justify-between relative overflow-hidden group ${currentIndex === i ? 'ring-2 ring-white/20' : ''}`}
                        >
                            <p className={`text-xs font-light leading-relaxed ${card.textColor} line-clamp-4`}>
                                &ldquo;{card.quote}&rdquo;
                            </p>
                            <div className="flex items-center justify-between mt-3">
                                <span className={`text-[8px] ${card.textColor} opacity-50`}>Day {card.dayGenerated}</span>
                                <div className="flex items-center gap-1">
                                    <Heart className={`w-3 h-3 ${card.textColor} ${likedCards.has(card.id) ? 'fill-current opacity-80' : 'opacity-30'}`} />
                                    <span className={`text-[9px] ${card.textColor} opacity-40`}>{card.likes + (likedCards.has(card.id) && !card.isLiked ? 1 : 0)}</span>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Generate New */}
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    whileHover={{ scale: 1.02 }}
                    className="w-full py-3 rounded-xl bg-white/[0.03] border border-white/[0.04] text-white/30 text-sm flex items-center justify-center gap-2 hover:bg-white/[0.05] transition-all mb-8"
                >
                    <Download className="w-4 h-4" /> Download All as Images
                </motion.button>
            </div>
        </div>
    );
}

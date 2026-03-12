import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useLocation } from 'react-router-dom';
import { Compass, ArrowLeft, Home, Search, Sparkles, Zap, BookOpen, Brain, Heart } from 'lucide-react';

const SUGGESTIONS = [
    { label: 'Dashboard', route: '/dashboard', icon: Home, desc: 'Return home' },
    { label: 'Explore Tools', route: '/explore', icon: Search, desc: '55+ self-discovery tools' },
    { label: 'Oracle Sync', route: '/daily-sync', icon: Sparkles, desc: 'Daily reflection' },
    { label: 'Psychology Lab', route: '/psychology-lab', icon: Brain, desc: 'Deep psychological profile' },
    { label: 'Soul Matches', route: '/matches', icon: Heart, desc: 'Find resonant connections' },
    { label: 'Truth Journal', route: '/truth-journal', icon: BookOpen, desc: 'Write honestly' },
];

const QUOTES = [
    { text: 'Not all who wander are lost.', author: 'J.R.R. Tolkien' },
    { text: 'The only true wisdom is in knowing you know nothing.', author: 'Socrates' },
    { text: 'In the middle of difficulty lies opportunity.', author: 'Albert Einstein' },
    { text: 'What you seek is seeking you.', author: 'Rumi' },
    { text: 'The cave you fear to enter holds the treasure you seek.', author: 'Joseph Campbell' },
];

export default function NotFound() {
    const navigate = useNavigate();
    const location = useLocation();
    const [quote] = useState(() => QUOTES[Math.floor(Math.random() * QUOTES.length)]);
    const [glitchPhase, setGlitchPhase] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setGlitchPhase(p => (p + 1) % 4);
        }, 3000);
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans flex items-center justify-center relative overflow-hidden">
            {/* Ambient */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[20%] left-[30%] w-[35%] h-[35%] bg-indigo-950/20 rounded-full blur-[160px]" />
                <div className="absolute bottom-[10%] right-[20%] w-[25%] h-[25%] bg-purple-950/10 rounded-full blur-[140px]" />
            </div>

            {/* Subtle grid */}
            <div className="fixed inset-0 opacity-[0.015] pointer-events-none" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />

            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="relative z-10 text-center max-w-lg px-6"
            >
                {/* Animated compass */}
                <motion.div
                    animate={{ rotate: [0, 10, -10, 5, -5, 0] }}
                    transition={{ duration: 4, repeat: Infinity, repeatDelay: 2 }}
                    className="inline-flex p-6 rounded-full border border-white/[0.04] bg-white/[0.02] mb-6"
                >
                    <Compass className="w-12 h-12 text-indigo-400/60" />
                </motion.div>

                {/* Glitching 404 */}
                <div className="relative mb-4">
                    <h1 className="text-[8rem] md:text-[10rem] font-[200] text-white/[0.04] leading-none tracking-tighter select-none">
                        404
                    </h1>
                    <motion.h1
                        animate={{
                            x: glitchPhase === 1 ? [0, -2, 3, -1, 0] : 0,
                            opacity: glitchPhase === 2 ? [1, 0.7, 1] : 1,
                        }}
                        transition={{ duration: 0.15 }}
                        className="absolute inset-0 text-[8rem] md:text-[10rem] font-[200] text-white/[0.08] leading-none tracking-tighter select-none"
                    >
                        404
                    </motion.h1>
                </div>

                <h2 className="text-2xl font-[200] text-white mb-2 tracking-tight">
                    Lost in the <span className="text-indigo-400">void</span>
                </h2>
                <p className="text-white/20 text-sm leading-relaxed mb-2">
                    This path doesn't lead anywhere — yet.
                </p>
                <p className="text-[10px] text-white/10 font-mono mb-8">
                    <Zap className="w-3 h-3 inline text-white/10 mr-1" />
                    {location.pathname}
                </p>

                {/* Action buttons */}
                <div className="flex items-center justify-center gap-3 mb-10">
                    <motion.button
                        whileHover={{ scale: 1.04, boxShadow: '0 0 25px rgba(99,102,241,0.3)' }}
                        whileTap={{ scale: 0.97 }}
                        onClick={() => navigate('/dashboard')}
                        className="flex items-center gap-2 px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium transition-colors"
                    >
                        <Home className="w-4 h-4" /> Return to Mirror
                    </motion.button>
                    <motion.button
                        whileHover={{ scale: 1.04 }}
                        onClick={() => navigate(-1)}
                        className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/10 text-white/30 hover:text-white text-sm transition-colors"
                    >
                        <ArrowLeft className="w-4 h-4" /> Go Back
                    </motion.button>
                </div>

                {/* Quick suggestions */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-8">
                    {SUGGESTIONS.map((s, i) => {
                        const Icon = s.icon;
                        return (
                            <motion.button
                                key={s.route}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.3 + i * 0.05 }}
                                whileHover={{ y: -2 }}
                                onClick={() => navigate(s.route)}
                                className="p-3 rounded-xl border border-white/[0.04] bg-white/[0.01] hover:bg-white/[0.03] transition-all text-left"
                            >
                                <Icon className="w-3.5 h-3.5 text-indigo-400/60 mb-1.5" />
                                <p className="text-xs text-white font-medium">{s.label}</p>
                                <p className="text-[9px] text-white/15">{s.desc}</p>
                            </motion.button>
                        );
                    })}
                </div>

                {/* Quote */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="border-t border-white/[0.04] pt-6"
                >
                    <p className="text-xs text-white/20 italic">"{quote.text}"</p>
                    <p className="text-[10px] text-white/10 mt-1">— {quote.author}</p>
                </motion.div>
            </motion.div>
        </div>
    );
}

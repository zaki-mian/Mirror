import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Plus, X, PenLine, Brain, Compass, Heart, Zap, Moon } from 'lucide-react';

const ACTIONS = [
    { icon: PenLine, label: 'Journal', route: '/truth-journal', color: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/20' },
    { icon: Brain, label: 'Shadow Work', route: '/shadow-work', color: 'bg-violet-500/15 text-violet-400 border-violet-500/20' },
    { icon: Compass, label: 'Moral Compass', route: '/moral-compass', color: 'bg-amber-500/15 text-amber-400 border-amber-500/20' },
    { icon: Heart, label: 'Breathwork', route: '/breathwork', color: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/20' },
    { icon: Zap, label: 'Daily Ritual', route: '/daily-ritual', color: 'bg-pink-500/15 text-pink-400 border-pink-500/20' },
    { icon: Moon, label: 'Dreams', route: '/dreams', color: 'bg-indigo-500/15 text-indigo-400 border-indigo-500/20' },
];

export function QuickActionFAB() {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();

    return (
        <div className="fixed bottom-24 right-6 z-40 md:bottom-8">
            <AnimatePresence>
                {open && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="absolute bottom-16 right-0 space-y-2 mb-2"
                    >
                        {ACTIONS.map((action, i) => {
                            const Icon = action.icon;
                            return (
                                <motion.button key={action.label}
                                    initial={{ opacity: 0, x: 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    exit={{ opacity: 0, x: 20 }}
                                    transition={{ delay: i * 0.04 }}
                                    onClick={() => { setOpen(false); navigate(action.route); }}
                                    className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border backdrop-blur-xl whitespace-nowrap ${action.color}`}
                                >
                                    <Icon className="w-3.5 h-3.5" />
                                    <span className="text-xs font-medium">{action.label}</span>
                                </motion.button>
                            );
                        })}
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setOpen(!open)}
                className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg transition-colors ${open
                        ? 'bg-white/10 border border-white/20 shadow-[0_0_30px_rgba(99,102,241,0.2)]'
                        : 'bg-indigo-500 border border-indigo-400/30 shadow-[0_0_30px_rgba(99,102,241,0.3)]'
                    }`}
            >
                {open ? <X className="w-5 h-5 text-white" /> : <Plus className="w-5 h-5 text-white" />}
            </motion.button>
        </div>
    );
}

export default QuickActionFAB;

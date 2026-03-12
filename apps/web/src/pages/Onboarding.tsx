import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, User, Mail, Lock, Check, Fingerprint } from 'lucide-react';
import api from '../lib/api';

const STEPS = ['awaken', 'identity', 'discover', 'credentials'] as const;

export default function Onboarding() {
    const [step, setStep] = useState(0);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [name, setName] = useState('');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleRegister = async () => {
        setLoading(true);
        setError('');
        try {
            // Try registration first
            const res = await api.post('/auth/register', { email, password, firstName: name });
            localStorage.setItem('mirror:auth-token', res.data.token);
            navigate('/daily');
        } catch {
            // If registration fails (email taken), try login instead
            try {
                const res = await api.post('/auth/login', { email, password });
                localStorage.setItem('mirror:auth-token', res.data.token);
                navigate('/daily');
            } catch {
                setError('Authentication failed. Please check your credentials.');
            }
        } finally {
            setLoading(false);
        }
    };

    const nextStep = () => setStep(prev => prev + 1);

    const variants = {
        enter: { opacity: 0, y: 30, filter: 'blur(8px)' },
        center: { opacity: 1, y: 0, filter: 'blur(0px)' },
        exit: { opacity: 0, y: -20, filter: 'blur(8px)' }
    };

    return (
        <div className="min-h-screen bg-[#020108] flex items-center justify-center p-6 overflow-hidden relative font-sans">
            {/* Ambient Background */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-30%] left-[-15%] w-[60%] h-[60%] bg-indigo-950/40 rounded-full blur-[160px]" />
                <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-purple-950/30 rounded-full blur-[140px]" />
                {/* Subtle grid overlay */}
                <div className="absolute inset-0 opacity-[0.015]" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg width=\'60\' height=\'60\' viewBox=\'0 0 60 60\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cg fill=\'none\' fill-rule=\'evenodd\'%3E%3Cg fill=\'%23ffffff\' fill-opacity=\'1\'%3E%3Cpath d=\'M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z\'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")' }} />
            </div>

            {/* Progress Dots */}
            <div className="fixed top-8 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
                {STEPS.map((_, i) => (
                    <div key={i} className="flex items-center gap-3">
                        <motion.div
                            animate={{
                                width: step === i ? 32 : 8,
                                backgroundColor: step >= i ? 'rgba(129,140,248,0.8)' : 'rgba(255,255,255,0.1)'
                            }}
                            className="h-2 rounded-full transition-all duration-500"
                        />
                    </div>
                ))}
            </div>

            {/* Main Card */}
            <div className="w-full max-w-lg relative z-10">
                <AnimatePresence mode="wait">
                    {/* ─── STEP 0: AWAKENING ─── */}
                    {step === 0 && (
                        <motion.div
                            key="awaken"
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                            className="text-center space-y-10"
                        >
                            <motion.div
                                animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.8, 0.5] }}
                                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                                className="w-24 h-24 mx-auto rounded-full bg-indigo-500/10 border border-indigo-500/15 flex items-center justify-center"
                            >
                                <Sparkles className="w-10 h-10 text-indigo-400" />
                            </motion.div>

                            <div className="space-y-4">
                                <h1 className="text-5xl md:text-6xl font-[200] text-white tracking-tight leading-[1.1]">
                                    The Mirror<br />
                                    <span className="font-medium bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400 text-transparent bg-clip-text">
                                        Awakens
                                    </span>
                                </h1>
                                <p className="text-white/30 text-lg font-light leading-relaxed max-w-md mx-auto">
                                    You are about to enter a network built on radical honesty.
                                    Are you ready to see yourself as you truly are?
                                </p>
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.03, boxShadow: '0 0 40px rgba(99,102,241,0.3)' }}
                                whileTap={{ scale: 0.97 }}
                                onClick={nextStep}
                                className="w-full py-4 bg-white text-black font-semibold text-lg rounded-2xl hover:bg-slate-50 transition-colors flex items-center justify-center gap-2"
                            >
                                Begin Your Journey
                                <ArrowRight className="w-5 h-5" />
                            </motion.button>
                        </motion.div>
                    )}

                    {/* ─── STEP 1: IDENTITY ─── */}
                    {step === 1 && (
                        <motion.div
                            key="identity"
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                            className="space-y-10"
                        >
                            <div className="text-center space-y-3">
                                <div className="w-14 h-14 mx-auto rounded-2xl bg-indigo-500/10 border border-indigo-500/15 flex items-center justify-center mb-4">
                                    <Fingerprint className="w-7 h-7 text-indigo-400" />
                                </div>
                                <h2 className="text-3xl font-[200] text-white tracking-tight">First Impressions</h2>
                                <p className="text-white/20 text-sm">What should the network call you?</p>
                            </div>

                            <div className="relative group">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/15 group-focus-within:text-indigo-400 transition-colors" />
                                <input
                                    autoFocus
                                    placeholder="Your Name"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    className="w-full pl-12 pr-4 py-4 bg-white/[0.03] border border-white/[0.04] rounded-2xl text-white text-lg placeholder:text-white/15 focus:outline-none focus:ring-1 focus:ring-indigo-500/15 focus:border-indigo-500/30 transition-all duration-500"
                                />
                            </div>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={nextStep}
                                disabled={!name}
                                className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-lg rounded-2xl hover:from-indigo-500 hover:to-purple-500 transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                Continue <ArrowRight className="w-5 h-5" />
                            </motion.button>
                        </motion.div>
                    )}

                    {/* ─── STEP 2: DISCOVER ─── */}
                    {step === 2 && (
                        <motion.div
                            key="discover"
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                            className="space-y-8"
                        >
                            <div className="text-center space-y-3">
                                <h2 className="text-3xl font-[200] text-white tracking-tight">
                                    60+ Tools for<br /><span className="text-indigo-400">Radical Self-Understanding</span>
                                </h2>
                                <p className="text-white/20 text-sm">Here's a taste of what awaits inside the Mirror</p>
                            </div>

                            <div className="grid grid-cols-2 gap-3">
                                {[
                                    { emoji: '🧠', name: 'Psychology Lab', desc: 'Full psychological profile' },
                                    { emoji: '🪞', name: 'Shadow Work', desc: 'Jungian self-integration' },
                                    { emoji: '🌙', name: 'Dream Journal', desc: 'Decode the unconscious' },
                                    { emoji: '🧘', name: 'Breathwork', desc: 'Guided nervous system regulation' },
                                    { emoji: '💎', name: 'Core Beliefs', desc: 'Deep belief excavation' },
                                    { emoji: '🔮', name: 'Oracle Sync', desc: 'Daily AI-powered reflection' },
                                    { emoji: '📊', name: 'EQ Score', desc: 'Emotional intelligence assessment' },
                                    { emoji: '🧭', name: 'Life Purpose', desc: 'Synthesized personal mission' },
                                ].map((tool, i) => (
                                    <motion.div
                                        key={tool.name}
                                        initial={{ opacity: 0, y: 10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.1 + i * 0.05 }}
                                        className="p-4 rounded-2xl border border-white/[0.04] bg-white/[0.02] text-center"
                                    >
                                        <span className="text-2xl block mb-2">{tool.emoji}</span>
                                        <p className="text-xs font-medium text-white mb-0.5">{tool.name}</p>
                                        <p className="text-[10px] text-white/15">{tool.desc}</p>
                                    </motion.div>
                                ))}
                            </div>

                            <p className="text-center text-xs text-white/15">…and 50+ more tools inside</p>

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={nextStep}
                                className="w-full py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-semibold text-lg rounded-2xl hover:from-indigo-500 hover:to-purple-500 transition-all flex items-center justify-center gap-2"
                            >
                                I'm Ready <ArrowRight className="w-5 h-5" />
                            </motion.button>
                        </motion.div>
                    )}

                    {/* ─── STEP 3: CREDENTIALS ─── */}
                    {step === 3 && (
                        <motion.div
                            key="credentials"
                            variants={variants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.5, ease: 'easeOut' }}
                            className="space-y-10"
                        >
                            <div className="text-center space-y-3">
                                <div className="w-14 h-14 mx-auto rounded-2xl bg-purple-500/10 border border-purple-500/15 flex items-center justify-center mb-4">
                                    <Lock className="w-7 h-7 text-purple-400" />
                                </div>
                                <h2 className="text-3xl font-[200] text-white tracking-tight">Secure Identity</h2>
                                <p className="text-white/20 text-sm">Claim your spot in the trust graph</p>
                            </div>

                            <div className="space-y-4">
                                <div className="relative group">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/15 group-focus-within:text-indigo-400 transition-colors" />
                                    <input
                                        type="email"
                                        autoFocus
                                        placeholder="Email Address"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        className="w-full pl-12 pr-4 py-4 bg-white/[0.03] border border-white/[0.04] rounded-2xl text-white text-lg placeholder:text-white/15 focus:outline-none focus:ring-1 focus:ring-indigo-500/15 focus:border-indigo-500/30 transition-all duration-500"
                                    />
                                </div>
                                <div className="relative group">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/15 group-focus-within:text-purple-400 transition-colors" />
                                    <input
                                        type="password"
                                        placeholder="Password"
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        className="w-full pl-12 pr-4 py-4 bg-white/[0.03] border border-white/[0.04] rounded-2xl text-white text-lg placeholder:text-white/15 focus:outline-none focus:ring-1 focus:ring-purple-500/30 focus:border-purple-500/30 transition-all duration-500"
                                    />
                                </div>
                            </div>

                            {error && (
                                <motion.p
                                    initial={{ opacity: 0, y: -5 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="text-rose-400 text-sm text-center bg-rose-500/10 border border-rose-500/15 py-3 rounded-xl"
                                >
                                    {error}
                                </motion.p>
                            )}

                            <motion.button
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                onClick={handleRegister}
                                disabled={!email || !password || loading}
                                className="w-full py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold text-lg rounded-2xl hover:from-purple-500 hover:to-pink-500 transition-all disabled:opacity-30 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {loading ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                        Initializing...
                                    </>
                                ) : (
                                    <>
                                        Enter The Mirror <Check className="w-5 h-5" />
                                    </>
                                )}
                            </motion.button>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}

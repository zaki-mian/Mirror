import { useState, useEffect, useRef, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Eye, EyeOff } from 'lucide-react';
import api from '../lib/api';
import { useUser } from '../contexts/UserContext';

// ─── SACRED GEOMETRY BACKGROUND ─────────────────────────────
function AuroraField() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d')!;
        let animId: number;
        let t = 0;

        const resize = () => {
            canvas.width = window.innerWidth * window.devicePixelRatio;
            canvas.height = window.innerHeight * window.devicePixelRatio;
            canvas.style.width = window.innerWidth + 'px';
            canvas.style.height = window.innerHeight + 'px';
            ctx.scale(window.devicePixelRatio, window.devicePixelRatio);
        };
        resize();
        window.addEventListener('resize', resize);

        // Orbs of light — slow, organic, breathing
        interface Orb {
            x: number; y: number; r: number;
            hue: number; speed: number; phase: number;
            breathSpeed: number;
        }
        const w = () => window.innerWidth;
        const h = () => window.innerHeight;
        const orbs: Orb[] = Array.from({ length: 5 }, (_, i) => ({
            x: Math.random() * w(),
            y: Math.random() * h(),
            r: Math.random() * 200 + 150,
            hue: [240, 260, 280, 200, 310][i],
            speed: Math.random() * 0.0003 + 0.0001,
            phase: Math.random() * Math.PI * 2,
            breathSpeed: Math.random() * 0.001 + 0.0005,
        }));

        // Sacred particles — tiny dots that drift like dust in moonlight
        interface Mote {
            x: number; y: number; vx: number; vy: number;
            size: number; alpha: number; twinkleSpeed: number; phase: number;
        }
        const motes: Mote[] = Array.from({ length: 80 }, () => ({
            x: Math.random() * w(),
            y: Math.random() * h(),
            vx: (Math.random() - 0.5) * 0.15,
            vy: (Math.random() - 0.5) * 0.1 - 0.05,
            size: Math.random() * 1.5 + 0.3,
            alpha: Math.random() * 0.5 + 0.1,
            twinkleSpeed: Math.random() * 0.02 + 0.005,
            phase: Math.random() * Math.PI * 2,
        }));

        const tick = () => {
            t++;
            const cw = w(), ch = h();
            ctx.clearRect(0, 0, cw, ch);

            // Draw aurora orbs
            orbs.forEach(orb => {
                const breath = Math.sin(t * orb.breathSpeed + orb.phase) * 0.3 + 0.7;
                const ox = orb.x + Math.sin(t * orb.speed + orb.phase) * 80;
                const oy = orb.y + Math.cos(t * orb.speed * 0.7 + orb.phase) * 60;
                const grad = ctx.createRadialGradient(ox, oy, 0, ox, oy, orb.r * breath);
                grad.addColorStop(0, `hsla(${orb.hue}, 80%, 50%, ${0.08 * breath})`);
                grad.addColorStop(0.5, `hsla(${orb.hue}, 70%, 40%, ${0.03 * breath})`);
                grad.addColorStop(1, `hsla(${orb.hue}, 60%, 30%, 0)`);
                ctx.fillStyle = grad;
                ctx.fillRect(0, 0, cw, ch);
            });

            // Draw sacred motes
            motes.forEach(m => {
                m.x += m.vx;
                m.y += m.vy;
                if (m.x < -10) m.x = cw + 10;
                if (m.x > cw + 10) m.x = -10;
                if (m.y < -10) m.y = ch + 10;
                if (m.y > ch + 10) m.y = -10;
                const twinkle = Math.sin(t * m.twinkleSpeed + m.phase) * 0.5 + 0.5;
                ctx.beginPath();
                ctx.arc(m.x, m.y, m.size, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(200, 210, 255, ${m.alpha * twinkle})`;
                ctx.fill();
            });

            animId = requestAnimationFrame(tick);
        };
        tick();
        return () => { cancelAnimationFrame(animId); window.removeEventListener('resize', resize); };
    }, []);

    return <canvas ref={canvasRef} className="fixed inset-0 z-0 pointer-events-none" />;
}

// ─── BREATHING ORB ──────────────────────────────────────────
function BreathingOrb() {
    return (
        <div className="relative w-32 h-32 mx-auto mb-8">
            {/* Outer ring — slow rotation */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-0"
            >
                <div className="w-full h-full rounded-full border border-indigo-500/10" />
                {/* Cardinal dots */}
                {[0, 90, 180, 270].map(deg => (
                    <motion.div
                        key={deg}
                        className="absolute w-1 h-1 rounded-full bg-indigo-400/40"
                        style={{
                            top: `${50 - 48 * Math.cos(deg * Math.PI / 180)}%`,
                            left: `${50 + 48 * Math.sin(deg * Math.PI / 180)}%`,
                            transform: 'translate(-50%, -50%)',
                        }}
                        animate={{ opacity: [0.2, 0.8, 0.2] }}
                        transition={{ duration: 4, delay: deg / 360, repeat: Infinity }}
                    />
                ))}
            </motion.div>

            {/* Middle ring — counter rotation */}
            <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 40, repeat: Infinity, ease: 'linear' }}
                className="absolute inset-3"
            >
                <div className="w-full h-full rounded-full border border-purple-500/8" />
            </motion.div>

            {/* Core — breathing */}
            <motion.div
                animate={{
                    scale: [0.85, 1.05, 0.85],
                    boxShadow: [
                        '0 0 30px rgba(99,102,241,0.15), 0 0 60px rgba(139,92,246,0.05)',
                        '0 0 50px rgba(99,102,241,0.3), 0 0 100px rgba(139,92,246,0.1)',
                        '0 0 30px rgba(99,102,241,0.15), 0 0 60px rgba(139,92,246,0.05)',
                    ],
                }}
                transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute inset-6 rounded-full bg-gradient-to-br from-indigo-600/80 via-purple-600/60 to-violet-700/80 flex items-center justify-center backdrop-blur-sm"
            >
                <motion.span
                    animate={{ opacity: [0.6, 1, 0.6] }}
                    transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                    className="text-white/90 font-[200] text-2xl tracking-widest select-none"
                >
                    M
                </motion.span>
            </motion.div>

            {/* Reflection point — tiny light */}
            <motion.div
                animate={{
                    opacity: [0, 0.8, 0],
                    scale: [0.5, 1, 0.5],
                }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                className="absolute top-[22%] right-[26%] w-1.5 h-1.5 rounded-full bg-white"
            />
        </div>
    );
}

// ─── MEDITATIVE PHRASES ─────────────────────────────────────
const PHRASES = [
    'Who are you when no one is watching?',
    'The truth sets you free — but first it makes you uncomfortable.',
    'Every mask you drop reveals a more interesting face.',
    'Authenticity isn\'t found. It\'s uncovered.',
    'You already have the answers. We just ask better questions.',
    'Courage isn\'t the absence of fear. It\'s the willingness to be seen.',
    'Your contradictions make you human. We measure the space between.',
];

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [firstName, setFirstName] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [isRegister, setIsRegister] = useState(false);
    const [phraseIdx, setPhraseIdx] = useState(0);
    const [mounted, setMounted] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();
    const { login: loginContext, isAuthenticated } = useUser();

    // Rotate meditative phrases
    useEffect(() => {
        setMounted(true);
        const iv = setInterval(() => setPhraseIdx(i => (i + 1) % PHRASES.length), 6000);
        return () => clearInterval(iv);
    }, []);

    // Redirect if already authenticated
    useEffect(() => {
        if (isAuthenticated) {
            const from = (location.state as any)?.from || '/dashboard';
            navigate(from, { replace: true });
        }
    }, [isAuthenticated, navigate, location.state]);

    const handleAuth = async () => {
        if (!email || !password) return;
        if (isRegister && !firstName) return;
        setLoading(true);
        setError('');
        try {
            const endpoint = isRegister ? '/auth/register' : '/auth/login';
            const payload = isRegister ? { email, password, firstName } : { email, password };
            const res = await api.post(endpoint, payload);

            localStorage.setItem('mirror:auth-token', res.data.token);

            loginContext({
                id: res.data.user.id,
                name: res.data.user.firstName || email.split('@')[0],
                email: res.data.user.email,
                initials: (res.data.user.firstName || email[0]).substring(0, 2).toUpperCase(),
                role: res.data.user.role || 'USER',
            });

            const from = (location.state as any)?.from || '/dashboard';
            navigate(from, { replace: true });
        } catch (err: any) {
            const msg = err?.response?.data?.error;
            if (typeof msg === 'string') setError(msg);
            else setError(isRegister ? 'Registration failed. Try a different email.' : 'Invalid credentials.');
        } finally {
            setLoading(false);
        }
    };

    const handleKeyDown = (e: React.KeyboardEvent) => {
        if (e.key === 'Enter') handleAuth();
    };

    const inputCls = 'w-full px-5 py-4 bg-white/[0.025] border border-white/[0.04] rounded-2xl text-white text-[15px] placeholder:text-white/15 focus:outline-none focus:border-indigo-400/30 focus:bg-white/[0.03] transition-all duration-500';

    return (
        <div className="min-h-screen bg-[#020108] flex items-center justify-center p-6 relative overflow-hidden">
            <AuroraField />

            {/* Vertical zen lines */}
            <div className="fixed inset-0 pointer-events-none z-[1] opacity-[0.015]">
                {[15, 30, 50, 70, 85].map(pct => (
                    <div key={pct} className="absolute top-0 bottom-0 w-px bg-white" style={{ left: `${pct}%` }} />
                ))}
            </div>

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: mounted ? 1 : 0 }}
                transition={{ duration: 1.5, ease: 'easeOut' }}
                className="w-full max-w-sm relative z-10"
            >
                {/* Breathing Orb */}
                <BreathingOrb />

                {/* Rotating wisdom */}
                <div className="text-center mb-10 h-16 flex items-center justify-center">
                    <AnimatePresence mode="wait">
                        <motion.p
                            key={phraseIdx}
                            initial={{ opacity: 0, y: 8, filter: 'blur(4px)' }}
                            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, y: -8, filter: 'blur(4px)' }}
                            transition={{ duration: 0.8 }}
                            className="text-white/30 text-sm font-light italic leading-relaxed max-w-xs mx-auto"
                        >
                            {PHRASES[phraseIdx]}
                        </motion.p>
                    </AnimatePresence>
                </div>

                {/* Title */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3, duration: 0.8 }}
                    className="text-center mb-8"
                >
                    <h1 className="text-[28px] font-[200] text-white tracking-tight">
                        {isRegister ? 'Begin Your Journey' : 'Welcome Home'}
                    </h1>
                    <p className="text-white/20 text-xs mt-2 tracking-[0.2em] uppercase">
                        {isRegister ? 'Create your mirror' : 'Continue your exploration'}
                    </p>
                </motion.div>

                {/* Form */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5, duration: 0.8 }}
                    className="space-y-3"
                    onKeyDown={handleKeyDown}
                >
                    <AnimatePresence>
                        {isRegister && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                transition={{ duration: 0.3 }}
                            >
                                <input
                                    type="text"
                                    placeholder="Your name"
                                    value={firstName}
                                    onChange={(e) => setFirstName(e.target.value)}
                                    className={inputCls}
                                />
                            </motion.div>
                        )}
                    </AnimatePresence>

                    <input
                        type="email"
                        autoFocus
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className={inputCls}
                    />

                    <div className="relative">
                        <input
                            type={showPassword ? 'text' : 'password'}
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className={inputCls + ' pr-12'}
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/15 hover:text-white/40 transition-colors duration-500"
                        >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>

                    {/* Error */}
                    <AnimatePresence>
                        {error && (
                            <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                exit={{ opacity: 0, height: 0 }}
                                className="text-rose-300/70 text-xs text-center py-2"
                            >
                                {error}
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Submit */}
                    <motion.button
                        whileHover={{ scale: 1.01, boxShadow: '0 0 40px rgba(99,102,241,0.15)' }}
                        whileTap={{ scale: 0.98 }}
                        onClick={handleAuth}
                        disabled={!email || !password || (isRegister && !firstName) || loading}
                        className="w-full py-4 mt-2 rounded-2xl text-sm font-medium tracking-wide transition-all duration-500 disabled:opacity-20 disabled:cursor-not-allowed relative overflow-hidden group"
                        style={{
                            background: 'linear-gradient(135deg, rgba(99,102,241,0.6) 0%, rgba(139,92,246,0.5) 50%, rgba(99,102,241,0.6) 100%)',
                            border: '1px solid rgba(139,92,246,0.2)',
                        }}
                    >
                        {/* Shimmer effect */}
                        <motion.div
                            animate={{ x: ['-100%', '200%'] }}
                            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', repeatDelay: 2 }}
                            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.06] to-transparent skew-x-12"
                        />
                        <span className="relative z-10 flex items-center justify-center gap-2 text-white/90">
                            {loading ? (
                                <>
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                                        className="w-4 h-4 border-2 border-white/20 border-t-white/60 rounded-full"
                                    />
                                    <span className="text-white/50">{isRegister ? 'Creating...' : 'Entering...'}</span>
                                </>
                            ) : (
                                <>
                                    {isRegister ? 'Create Mirror' : 'Enter Mirror'}
                                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </span>
                    </motion.button>
                </motion.div>

                {/* Bottom */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.8 }}
                    className="mt-8 text-center space-y-4"
                >
                    <p className="text-white/15 text-xs">
                        {isRegister ? 'Already exploring?' : 'New to Mirror?'}{' '}
                        <button
                            onClick={() => { setIsRegister(!isRegister); setError(''); }}
                            className="text-indigo-400/60 hover:text-indigo-400 transition-colors duration-500"
                        >
                            {isRegister ? 'Sign in' : 'Begin journey'}
                        </button>
                    </p>

                    {/* Subtle proof */}
                    <div className="flex items-center justify-center gap-3 text-[10px] text-white/10">
                        <span>12,847 souls</span>
                        <div className="w-1 h-1 rounded-full bg-indigo-500/30" />
                        <span>94% authenticity</span>
                        <div className="w-1 h-1 rounded-full bg-indigo-500/30" />
                        <span>90 days</span>
                    </div>
                </motion.div>
            </motion.div>
        </div>
    );
}

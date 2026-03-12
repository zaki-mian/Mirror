import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Cloud, CloudRain, Sun, Wind, Zap, CloudSnow, Sunrise, Calendar, TrendingUp, AlertTriangle } from 'lucide-react';

interface WeatherForecast {
    label: string;
    icon: typeof Sun;
    description: string;
    intensity: number;
    gradient: string;
    color: string;
    advice: string;
}

interface PatternAlert {
    type: 'positive' | 'caution' | 'neutral';
    message: string;
    icon: string;
}

const CURRENT_WEATHER: WeatherForecast = {
    label: 'Partly Clearing',
    icon: Sunrise,
    description: 'After a stretch of inner turbulence, clarity is emerging. Your recent journaling shows a shift from reactive to reflective. The emotional fog is lifting.',
    intensity: 72,
    gradient: 'from-amber-400 via-orange-300 to-yellow-400',
    color: 'text-amber-300',
    advice: 'This is a good window for difficult conversations. Your emotional resilience is above your baseline.'
};

const WEEKLY_FORECAST: { day: string; weather: WeatherForecast }[] = [
    { day: 'Mon', weather: { label: 'Clear', icon: Sun, description: '', intensity: 85, gradient: 'from-amber-400 to-yellow-300', color: 'text-amber-300', advice: '' } },
    { day: 'Tue', weather: { label: 'Clear', icon: Sun, description: '', intensity: 78, gradient: 'from-amber-400 to-yellow-300', color: 'text-amber-300', advice: '' } },
    { day: 'Wed', weather: { label: 'Cloudy', icon: Cloud, description: '', intensity: 55, gradient: 'from-slate-400 to-gray-400', color: 'text-white/40', advice: '' } },
    { day: 'Thu', weather: { label: 'Stormy', icon: Zap, description: '', intensity: 30, gradient: 'from-violet-500 to-indigo-500', color: 'text-violet-300', advice: '' } },
    { day: 'Fri', weather: { label: 'Rain', icon: CloudRain, description: '', intensity: 42, gradient: 'from-blue-400 to-slate-400', color: 'text-blue-300', advice: '' } },
    { day: 'Sat', weather: { label: 'Windy', icon: Wind, description: '', intensity: 60, gradient: 'from-cyan-400 to-teal-400', color: 'text-cyan-300', advice: '' } },
    { day: 'Sun', weather: { label: 'Clearing', icon: Sunrise, description: '', intensity: 75, gradient: 'from-amber-400 to-orange-300', color: 'text-amber-300', advice: '' } },
];

const PATTERN_ALERTS: PatternAlert[] = [
    { type: 'positive', message: 'Your emotional vocabulary has expanded 34% this month. You are naming feelings with more precision.', icon: '🎯' },
    { type: 'caution', message: 'Sleep-related anxiety triggers have increased. Consider your wind-down routine.', icon: '⚠️' },
    { type: 'neutral', message: 'Wednesday patterns suggest mid-week energy dips. This is normal and consistent.', icon: '📊' },
];

const EMOTIONAL_LAYERS = [
    { layer: 'Surface', emotion: 'Calm', depth: 20, color: 'bg-cyan-400' },
    { layer: 'Mid', emotion: 'Anticipation', depth: 45, color: 'bg-indigo-400' },
    { layer: 'Deep', emotion: 'Unresolved Grief', depth: 75, color: 'bg-purple-500' },
    { layer: 'Core', emotion: 'Hope', depth: 95, color: 'bg-amber-400' },
];

export default function EmotionalWeather() {
    const navigate = useNavigate();
    const [currentTime, setCurrentTime] = useState(new Date());
    const todayIndex = currentTime.getDay() === 0 ? 6 : currentTime.getDay() - 1;

    useEffect(() => {
        const interval = setInterval(() => setCurrentTime(new Date()), 60000);
        return () => clearInterval(interval);
    }, []);

    const timeOfDay = currentTime.getHours() < 12 ? 'morning' : currentTime.getHours() < 17 ? 'afternoon' : 'evening';
    const WeatherIcon = CURRENT_WEATHER.icon;

    return (
        <div className="min-h-screen bg-[#020108] text-white relative overflow-hidden font-sans">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-25%] left-[-10%] w-[60%] h-[60%] rounded-full bg-amber-950/10 blur-[180px]" />
                <div className="absolute bottom-[-20%] right-[-15%] w-[50%] h-[50%] rounded-full bg-indigo-950/10 blur-[160px]" />
            </div>

            <div className="relative z-10 max-w-3xl mx-auto px-6 md:px-12 py-8">
                <header className="flex items-center gap-4 mb-8">
                    <motion.button whileHover={{ scale: 1.1, x: -3 }} onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors">
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div className="flex-1">
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Emotional Weather</h1>
                        <p className="text-xs text-white/20 mt-0.5">Your inner forecast, based on 66 days of data</p>
                    </div>
                    <span className="text-[10px] text-white/15">{currentTime.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' })}</span>
                </header>

                {/* Current Weather - Hero */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-3xl border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-8 mb-8 relative overflow-hidden"
                >
                    <div className="absolute inset-0 opacity-[0.03]">
                        <div className={`w-full h-full bg-gradient-to-br ${CURRENT_WEATHER.gradient}`} />
                    </div>
                    <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
                        <motion.div
                            animate={{ y: [0, -8, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                            className={`w-24 h-24 rounded-3xl bg-gradient-to-br ${CURRENT_WEATHER.gradient} flex items-center justify-center shadow-[0_0_40px_rgba(251,191,36,0.1)]`}
                        >
                            <WeatherIcon className="w-10 h-10 text-white/80" />
                        </motion.div>
                        <div className="flex-1 text-center md:text-left">
                            <p className="text-[10px] text-white/20 uppercase tracking-[0.3em] mb-1">Good {timeOfDay} - Current State</p>
                            <h2 className={`text-3xl font-light ${CURRENT_WEATHER.color} mb-2`}>{CURRENT_WEATHER.label}</h2>
                            <p className="text-sm text-white/30 leading-relaxed font-light">{CURRENT_WEATHER.description}</p>
                        </div>
                        <div className="text-center">
                            <div className="relative w-20 h-20">
                                <svg viewBox="0 0 80 80" className="w-full h-full">
                                    <circle cx="40" cy="40" r="34" fill="none" stroke="rgba(255,255,255,0.04)" strokeWidth="3" />
                                    <motion.circle cx="40" cy="40" r="34" fill="none" stroke="url(#weatherGrad)" strokeWidth="3"
                                        strokeLinecap="round" strokeDasharray={2 * Math.PI * 34}
                                        initial={{ strokeDashoffset: 2 * Math.PI * 34 }}
                                        animate={{ strokeDashoffset: 2 * Math.PI * 34 * (1 - CURRENT_WEATHER.intensity / 100) }}
                                        transition={{ duration: 2 }} transform="rotate(-90 40 40)" />
                                    <defs>
                                        <linearGradient id="weatherGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                                            <stop offset="0%" stopColor="#fbbf24" />
                                            <stop offset="100%" stopColor="#f59e0b" />
                                        </linearGradient>
                                    </defs>
                                </svg>
                                <span className="absolute inset-0 flex items-center justify-center text-lg font-light text-white">{CURRENT_WEATHER.intensity}</span>
                            </div>
                            <p className="text-[9px] text-white/15 uppercase tracking-wider mt-1">Clarity</p>
                        </div>
                    </div>

                    {/* Advice Banner */}
                    <div className="relative z-10 mt-6 p-4 rounded-xl bg-amber-500/[0.05] border border-amber-500/10">
                        <p className="text-xs text-amber-300/80 leading-relaxed font-light">
                            <Sun className="w-3 h-3 inline mr-1.5 opacity-60" />
                            {CURRENT_WEATHER.advice}
                        </p>
                    </div>
                </motion.div>

                {/* 7-Day Forecast */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6 mb-8"
                >
                    <div className="flex items-center gap-2 mb-5">
                        <Calendar className="w-4 h-4 text-white/20" />
                        <h3 className="text-sm font-medium text-white">7-Day Emotional Forecast</h3>
                        <span className="text-[9px] text-white/15 ml-auto">Based on historical patterns</span>
                    </div>
                    <div className="flex gap-2">
                        {WEEKLY_FORECAST.map((item, i) => {
                            const Icon = item.weather.icon;
                            const isToday = i === todayIndex;
                            return (
                                <motion.div
                                    key={item.day}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.3 + i * 0.05 }}
                                    className={`flex-1 text-center p-3 rounded-xl transition-all ${isToday ? 'bg-white/[0.03] border border-white/[0.05]' : 'hover:bg-white/[0.02]'}`}
                                >
                                    <p className={`text-[10px] mb-2 ${isToday ? 'text-white font-bold' : 'text-white/15'}`}>{item.day}</p>
                                    <div className={`w-8 h-8 mx-auto rounded-lg bg-gradient-to-br ${item.weather.gradient} flex items-center justify-center mb-2 ${isToday ? '' : 'opacity-50'}`}>
                                        <Icon className="w-4 h-4 text-white/80" />
                                    </div>
                                    <p className={`text-[9px] ${isToday ? item.weather.color : 'text-white/15'}`}>{item.weather.label}</p>
                                    <div className="h-1 bg-white/[0.03] rounded-full mt-2">
                                        <motion.div
                                            initial={{ width: 0 }}
                                            animate={{ width: `${item.weather.intensity}%` }}
                                            transition={{ duration: 1, delay: 0.5 + i * 0.05 }}
                                            className={`h-full rounded-full bg-gradient-to-r ${item.weather.gradient} ${isToday ? '' : 'opacity-40'}`}
                                        />
                                    </div>
                                </motion.div>
                            );
                        })}
                    </div>
                </motion.div>

                {/* Emotional Layers */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.35 }}
                    className="rounded-2xl border border-white/[0.04] bg-white/[0.015] p-6 mb-8"
                >
                    <div className="flex items-center gap-2 mb-5">
                        <CloudSnow className="w-4 h-4 text-indigo-400" />
                        <h3 className="text-sm font-medium text-white">Emotional Depth Layers</h3>
                    </div>
                    <p className="text-xs text-white/20 mb-5 font-light">What lies beneath the surface right now</p>
                    <div className="space-y-3">
                        {EMOTIONAL_LAYERS.map((layer, i) => (
                            <motion.div
                                key={layer.layer}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 0.4 + i * 0.1 }}
                                className="flex items-center gap-4"
                            >
                                <div className="w-16 text-right">
                                    <p className="text-[9px] text-white/15 uppercase tracking-wider">{layer.layer}</p>
                                </div>
                                <div className="flex-1 relative h-8 bg-white/[0.02] rounded-lg overflow-hidden">
                                    <motion.div
                                        initial={{ width: 0 }}
                                        animate={{ width: `${layer.depth}%` }}
                                        transition={{ duration: 1.2, delay: 0.5 + i * 0.1 }}
                                        className={`absolute inset-y-0 left-0 ${layer.color}/20 rounded-lg`}
                                    />
                                    <div className="absolute inset-0 flex items-center px-3">
                                        <span className="text-xs text-white font-medium">{layer.emotion}</span>
                                    </div>
                                </div>
                                <div className={`w-2 h-2 rounded-full ${layer.color}`} />
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Pattern Alerts */}
                <motion.div
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="space-y-3 mb-8"
                >
                    <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle className="w-4 h-4 text-amber-400/60" />
                        <h3 className="text-sm font-medium text-white">Pattern Alerts</h3>
                    </div>
                    {PATTERN_ALERTS.map((alert, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.55 + i * 0.08 }}
                            className={`p-4 rounded-xl border ${alert.type === 'positive' ? 'border-emerald-500/10 bg-emerald-500/[0.02]' :
                                alert.type === 'caution' ? 'border-amber-500/10 bg-amber-500/[0.02]' :
                                    'border-white/[0.04] bg-white/[0.01]'}`}
                        >
                            <div className="flex items-start gap-3">
                                <span className="text-sm">{alert.icon}</span>
                                <p className="text-xs text-white/30 leading-relaxed font-light">{alert.message}</p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>

                {/* CTA */}
                <motion.button
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    whileHover={{ scale: 1.02 }}
                    onClick={() => navigate('/mood-board')}
                    className="w-full py-3 rounded-xl bg-indigo-500/10 border border-indigo-500/15 text-indigo-300 text-sm font-medium flex items-center justify-center gap-2 hover:bg-indigo-500/15 transition-all mb-12"
                >
                    <TrendingUp className="w-4 h-4" /> Log Today's Mood
                </motion.button>
            </div>
        </div>
    );
}

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
    ArrowLeft, Bell, BellOff, Shield, Eye, EyeOff, Moon, Sun, Trash2, Download,
    ChevronRight, Palette, Zap, Brain, Lock, Globe2, Timer, Volume2, Vibrate,
    Mail, Smartphone, Crown, Sparkles, Calendar, BookOpen, Heart, LogOut
} from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface ToggleProps {
    enabled: boolean;
    onChange: (v: boolean) => void;
}

function Toggle({ enabled, onChange }: ToggleProps) {
    return (
        <button
            onClick={() => onChange(!enabled)}
            className={`relative w-11 h-6 rounded-full transition-colors duration-500 ${enabled ? 'bg-indigo-500' : 'bg-white/[0.05]'}`}
        >
            <motion.div
                animate={{ x: enabled ? 20 : 2 }}
                transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                className="absolute top-1 w-4 h-4 rounded-full bg-white shadow-sm"
            />
        </button>
    );
}

interface SettingRowProps {
    icon: React.ReactNode;
    label: string;
    description: string;
    action: React.ReactNode;
}

function SettingRow({ icon, label, description, action }: SettingRowProps) {
    return (
        <div className="flex items-center gap-4 py-4 border-b border-white/[0.03] last:border-0">
            <div className="p-2 rounded-xl bg-white/[0.03] shrink-0">{icon}</div>
            <div className="flex-1 min-w-0">
                <p className="text-sm text-white font-medium">{label}</p>
                <p className="text-xs text-white/20 mt-0.5">{description}</p>
            </div>
            <div className="shrink-0">{action}</div>
        </div>
    );
}

export default function Settings() {
    const navigate = useNavigate();
    const [notifications, setNotifications] = useState(true);
    const [dailyReminder, setDailyReminder] = useState(true);
    const [weeklyDigest, setWeeklyDigest] = useState(true);
    const [profileVisible, setProfileVisible] = useState(true);
    const [matchNotifications, setMatchNotifications] = useState(true);
    const [soundEffects, setSoundEffects] = useState(true);
    const [hapticFeedback, setHapticFeedback] = useState(true);
    const [aiInsights, setAiInsights] = useState(true);
    const [aiNarrative, setAiNarrative] = useState(true);
    const [shareAnon, setShareAnon] = useState(false);
    const [breathworkAudio, setBreathworkAudio] = useState(true);
    const [journeyReminders, setJourneyReminders] = useState(true);

    const sections = [
        {
            title: 'Subscription',
            delay: 0,
            content: (
                <div className="p-5 rounded-2xl border border-indigo-500/15 bg-indigo-500/[0.03] mb-1">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="p-2 rounded-xl bg-indigo-500/15">
                            <Crown className="w-5 h-5 text-indigo-400" />
                        </div>
                        <div>
                            <div className="flex items-center gap-2">
                                <p className="text-sm text-white font-medium">Mirror Premium</p>
                                <span className="text-[7px] px-1.5 py-0.5 rounded-full bg-amber-500/15 text-amber-300 border border-amber-500/20 font-bold uppercase tracking-wider">Gold Tier</span>
                            </div>
                            <p className="text-xs text-white/20 mt-0.5">Day 42 of 90 - All features unlocked</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 mt-3 pt-3 border-t border-indigo-500/10">
                        <button className="flex-1 py-2 rounded-lg bg-indigo-500/10 text-indigo-300 text-xs flex items-center justify-center gap-1.5 hover:bg-indigo-500/15 transition-colors">
                            <Sparkles className="w-3 h-3" /> Upgrade to Diamond
                        </button>
                        <button className="py-2 px-3 rounded-lg text-[10px] text-white/20 hover:text-white transition-colors">
                            Manage
                        </button>
                    </div>
                </div>
            ),
        },
        {
            title: 'Notifications',
            delay: 0.05,
            content: (
                <>
                    <SettingRow
                        icon={notifications ? <Bell className="w-4 h-4 text-indigo-400" /> : <BellOff className="w-4 h-4 text-white/20" />}
                        label="Push Notifications"
                        description="Match reveals, vouch requests, and system alerts"
                        action={<Toggle enabled={notifications} onChange={setNotifications} />}
                    />
                    <SettingRow
                        icon={<Sun className="w-4 h-4 text-amber-400" />}
                        label="Daily Oracle Reminder"
                        description="Get reminded at 9 AM to complete your reflection"
                        action={<Toggle enabled={dailyReminder} onChange={setDailyReminder} />}
                    />
                    <SettingRow
                        icon={<Mail className="w-4 h-4 text-blue-400" />}
                        label="Weekly Digest Email"
                        description="Summary of your journey progress every Sunday"
                        action={<Toggle enabled={weeklyDigest} onChange={setWeeklyDigest} />}
                    />
                    <SettingRow
                        icon={<Heart className="w-4 h-4 text-rose-400" />}
                        label="Match Notifications"
                        description="New connections and compatibility updates"
                        action={<Toggle enabled={matchNotifications} onChange={setMatchNotifications} />}
                    />
                    <SettingRow
                        icon={<Calendar className="w-4 h-4 text-emerald-400" />}
                        label="90-Day Journey Milestones"
                        description="Celebrations when you hit milestones"
                        action={<Toggle enabled={journeyReminders} onChange={setJourneyReminders} />}
                    />
                </>
            ),
        },
        {
            title: 'AI & Intelligence',
            delay: 0.1,
            content: (
                <>
                    <SettingRow
                        icon={<Brain className="w-4 h-4 text-purple-400" />}
                        label="AI-Powered Insights"
                        description="Pattern detection, emotional forecasting, depth analysis"
                        action={<Toggle enabled={aiInsights} onChange={setAiInsights} />}
                    />
                    <SettingRow
                        icon={<BookOpen className="w-4 h-4 text-violet-400" />}
                        label="Personal Narrative Generation"
                        description="AI writes your self-discovery journey story"
                        action={<Toggle enabled={aiNarrative} onChange={setAiNarrative} />}
                    />
                    <SettingRow
                        icon={<Zap className="w-4 h-4 text-amber-400" />}
                        label="AI Processing Mode"
                        description="Balance between speed and depth of analysis"
                        action={
                            <select className="bg-white/[0.03] border border-white/[0.04] text-white text-xs rounded-lg px-2 py-1.5 focus:outline-none">
                                <option value="fast">Fast</option>
                                <option value="balanced">Balanced</option>
                                <option value="deep">Deep</option>
                            </select>
                        }
                    />
                </>
            ),
        },
        {
            title: 'Privacy & Security',
            delay: 0.15,
            content: (
                <>
                    <SettingRow
                        icon={profileVisible ? <Eye className="w-4 h-4 text-emerald-400" /> : <EyeOff className="w-4 h-4 text-white/20" />}
                        label="Profile Visibility"
                        description="Allow matched users to see your profile details"
                        action={<Toggle enabled={profileVisible} onChange={setProfileVisible} />}
                    />
                    <SettingRow
                        icon={<Shield className="w-4 h-4 text-blue-400" />}
                        label="End-to-End Encryption"
                        description="All reflections and messages encrypted by default"
                        action={<span className="text-[10px] text-emerald-400 border border-emerald-500/20 bg-emerald-500/10 px-2 py-1 rounded-lg font-bold uppercase tracking-wider">Active</span>}
                    />
                    <SettingRow
                        icon={<Lock className="w-4 h-4 text-indigo-400" />}
                        label="Two-Factor Authentication"
                        description="Extra layer of security for your account"
                        action={
                            <button className="text-xs text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors group">
                                Enable <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                            </button>
                        }
                    />
                    <SettingRow
                        icon={<Globe2 className="w-4 h-4 text-teal-400" />}
                        label="Anonymous Community Sharing"
                        description="Share insights to community feed without your name"
                        action={<Toggle enabled={shareAnon} onChange={setShareAnon} />}
                    />
                </>
            ),
        },
        {
            title: 'Experience',
            delay: 0.2,
            content: (
                <>
                    <SettingRow
                        icon={<Moon className="w-4 h-4 text-purple-400" />}
                        label="Dark Mode"
                        description="Optimized for late-night reflections"
                        action={<span className="text-[10px] text-indigo-400 border border-indigo-500/20 bg-indigo-500/10 px-2 py-1 rounded-lg font-bold uppercase tracking-wider">Always On</span>}
                    />
                    <SettingRow
                        icon={<Volume2 className="w-4 h-4 text-cyan-400" />}
                        label="Sound Effects"
                        description="Ambient sounds for sessions, transitions, and celebrations"
                        action={<Toggle enabled={soundEffects} onChange={setSoundEffects} />}
                    />
                    <SettingRow
                        icon={<Vibrate className="w-4 h-4 text-indigo-400" />}
                        label="Haptic Feedback"
                        description="Subtle vibrations during journaling and breathing"
                        action={<Toggle enabled={hapticFeedback} onChange={setHapticFeedback} />}
                    />
                    <SettingRow
                        icon={<Smartphone className="w-4 h-4 text-white/30" />}
                        label="Breathwork Audio"
                        description="Ambient guidance during breathing exercises"
                        action={<Toggle enabled={breathworkAudio} onChange={setBreathworkAudio} />}
                    />
                    <SettingRow
                        icon={<Palette className="w-4 h-4 text-pink-400" />}
                        label="Accent Color"
                        description="Personalize your interface accent"
                        action={
                            <div className="flex gap-1.5">
                                {['bg-indigo-500', 'bg-violet-500', 'bg-cyan-500', 'bg-rose-500', 'bg-amber-500'].map(c => (
                                    <button key={c} className={`w-5 h-5 rounded-full ${c} ${c === 'bg-indigo-500' ? 'ring-2 ring-white/30 ring-offset-1 ring-offset-[#030712]' : 'hover:ring-1 hover:ring-white/20'} transition-all`} />
                                ))}
                            </div>
                        }
                    />
                </>
            ),
        },
        {
            title: 'Daily Ritual',
            delay: 0.25,
            content: (
                <>
                    <SettingRow
                        icon={<Sun className="w-4 h-4 text-amber-400" />}
                        label="Morning Block"
                        description="When your morning ritual appears"
                        action={
                            <select className="bg-white/[0.03] border border-white/[0.04] text-white text-xs rounded-lg px-2 py-1.5 focus:outline-none">
                                <option value="6">6:00 AM</option>
                                <option value="7">7:00 AM</option>
                                <option value="8">8:00 AM</option>
                                <option value="9">9:00 AM</option>
                            </select>
                        }
                    />
                    <SettingRow
                        icon={<Moon className="w-4 h-4 text-indigo-400" />}
                        label="Evening Block"
                        description="When your evening ritual appears"
                        action={
                            <select className="bg-white/[0.03] border border-white/[0.04] text-white text-xs rounded-lg px-2 py-1.5 focus:outline-none">
                                <option value="19">7:00 PM</option>
                                <option value="20">8:00 PM</option>
                                <option value="21">9:00 PM</option>
                                <option value="22">10:00 PM</option>
                            </select>
                        }
                    />
                    <SettingRow
                        icon={<Timer className="w-4 h-4 text-teal-400" />}
                        label="Session Length"
                        description="Default duration for mirror sessions"
                        action={
                            <select className="bg-white/[0.03] border border-white/[0.04] text-white text-xs rounded-lg px-2 py-1.5 focus:outline-none">
                                <option value="5">5 min</option>
                                <option value="10">10 min</option>
                                <option value="15">15 min</option>
                                <option value="20">20 min</option>
                            </select>
                        }
                    />
                </>
            ),
        },
        {
            title: 'Keyboard Shortcuts',
            delay: 0.3,
            content: (
                <div className="space-y-3">
                    {[
                        { keys: '⌘ K', action: 'Open command palette' },
                        { keys: '⌘ J', action: 'Quick journal entry' },
                        { keys: '⌘ B', action: 'Start breathwork' },
                        { keys: 'ESC', action: 'Close overlays' },
                        { keys: '↑ ↓', action: 'Navigate results' },
                        { keys: '↵', action: 'Select result' },
                    ].map(shortcut => (
                        <div key={shortcut.keys} className="flex items-center justify-between">
                            <span className="text-xs text-white/30">{shortcut.action}</span>
                            <kbd className="text-[10px] text-white/20 bg-white/[0.03] border border-white/[0.04] rounded-md px-2 py-1 font-mono">{shortcut.keys}</kbd>
                        </div>
                    ))}
                </div>
            ),
        },
        {
            title: 'Account',
            delay: 0.35,
            content: (
                <>
                    <SettingRow
                        icon={<Download className="w-4 h-4 text-white/30" />}
                        label="Export My Data"
                        description="Download all reflections, insights, and journey data"
                        action={
                            <button className="text-xs text-white/30 hover:text-white flex items-center gap-1 transition-colors group">
                                Export <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                            </button>
                        }
                    />
                    <SettingRow
                        icon={<LogOut className="w-4 h-4 text-white/30" />}
                        label="Sign Out"
                        description="Log out of your mirror account"
                        action={
                            <button className="text-xs text-white/30 hover:text-white flex items-center gap-1 transition-colors group">
                                Sign Out <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                            </button>
                        }
                    />
                    <SettingRow
                        icon={<Trash2 className="w-4 h-4 text-rose-400" />}
                        label="Delete Account"
                        description="Permanently remove all data. This cannot be undone."
                        action={
                            <button className="text-xs text-rose-400 hover:text-rose-300 flex items-center gap-1 transition-colors group">
                                Delete <ChevronRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                            </button>
                        }
                    />
                </>
            ),
        },
    ];

    return (
        <div className="min-h-screen bg-[#020108] text-white font-sans relative overflow-x-hidden">
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute top-[-20%] right-[-15%] w-[45%] h-[45%] bg-indigo-950/10 rounded-full blur-[140px]" />
                <div className="absolute bottom-[-20%] left-[-10%] w-[40%] h-[40%] bg-purple-950/10 rounded-full blur-[140px]" />
            </div>

            <div className="relative z-10 max-w-2xl mx-auto px-6 md:px-12 py-8">
                {/* Header */}
                <header className="flex items-center gap-4 mb-10">
                    <motion.button
                        whileHover={{ scale: 1.1, x: -3 }}
                        onClick={() => navigate('/dashboard')}
                        className="p-2 rounded-xl bg-white/[0.03] border border-white/[0.04] hover:bg-white/[0.05] transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5 text-white/30" />
                    </motion.button>
                    <div>
                        <h1 className="text-2xl font-[200] text-white tracking-tight">Settings</h1>
                        <p className="text-xs text-white/20 mt-0.5">Customize your Mirror experience</p>
                    </div>
                </header>

                {sections.map((section) => (
                    <motion.div
                        key={section.title}
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: section.delay }}
                        className="rounded-2xl border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-6 mb-5"
                    >
                        <h2 className="text-xs font-bold text-white/20 uppercase tracking-[0.2em] mb-4">{section.title}</h2>
                        {section.content}
                    </motion.div>
                ))}

                {/* App Info */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="text-center py-8"
                >
                    <p className="text-white/15 text-xs">Mirror v3.0 • Premium Build</p>
                    <p className="text-white/10 text-[10px] mt-1 tracking-wider">The Ultimate Human Experience</p>
                    <div className="flex items-center justify-center gap-4 mt-3">
                        <button onClick={() => navigate('/privacy')} className="text-[10px] text-white/15 hover:text-white transition-colors">Privacy Policy</button>
                        <span className="text-white/5">-</span>
                        <button onClick={() => navigate('/help')} className="text-[10px] text-white/15 hover:text-white transition-colors">Help Center</button>
                        <span className="text-white/5">-</span>
                        <button className="text-[10px] text-white/15 hover:text-white transition-colors">Terms</button>
                    </div>
                </motion.div>
            </div>
        </div>
    );
}

import { useLocation, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Compass, Users, Globe2, User, Settings as SettingsIcon, LayoutGrid, Bell, Flame, Shield, LogOut } from 'lucide-react';
import { useUser } from '../../contexts/UserContext';

const NAV_ITEMS = [
    { path: '/dashboard', label: 'Home', icon: Home },
    { path: '/explore', label: 'Explore', icon: LayoutGrid },
    { path: '/daily-sync', label: 'Oracle', icon: Compass },
    { path: '/matches', label: 'Matches', icon: Users },
    { path: '/network', label: 'Network', icon: Globe2 },
    { path: '/profile', label: 'Profile', icon: User },
];

export function Navbar() {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, isAdmin, logout, isAuthenticated } = useUser();

    const hiddenPaths = ['/', '/login', '/logout', '/onboarding', '/welcome'];
    if (hiddenPaths.includes(location.pathname)) return null;
    if (!isAuthenticated) return null;

    const streak = user.stats.streak;
    const tier = user.stats.tier;
    const daysOnMirror = user.stats.daysOnMirror;

    const tierColors: Record<string, string> = {
        DIAMOND: 'rgba(34,211,238,0.5)',
        PLATINUM: 'rgba(167,139,250,0.5)',
        GOLD: 'rgba(251,191,36,0.5)',
        SILVER: 'rgba(148,163,184,0.4)',
        BRONZE: 'rgba(251,146,60,0.4)',
    };
    const tierColor = tierColors[tier] || tierColors.BRONZE;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <>
            {/* ─── Desktop: Floating top bar ─── */}
            <nav className="fixed top-0 left-0 right-0 z-50 hidden md:block">
                <div className="max-w-6xl mx-auto px-6 lg:px-12">
                    <div className="flex items-center justify-between h-14">
                        {/* Logo */}
                        <button
                            onClick={() => navigate('/dashboard')}
                            className="text-sm font-[200] text-white/70 tracking-tight hover:text-white transition-colors duration-500 flex items-center gap-2"
                        >
                            Mirror<span className="text-indigo-400/60">.</span>
                            <span
                                className="text-[7px] px-1.5 py-0.5 rounded-full border border-white/[0.04] font-bold uppercase tracking-wider"
                                style={{ color: tierColor }}
                            >
                                {tier}
                            </span>
                        </button>

                        {/* Center Nav — floating pill */}
                        <div className="flex items-center gap-0.5 px-1.5 py-1 rounded-2xl bg-white/[0.015] border border-white/[0.04]">
                            {NAV_ITEMS.map((item) => {
                                const active = location.pathname === item.path;
                                return (
                                    <button
                                        key={item.path}
                                        onClick={() => navigate(item.path)}
                                        className={`relative px-3.5 py-1.5 rounded-xl text-[10px] font-medium tracking-wider uppercase transition-all duration-500 flex items-center gap-1.5 ${
                                            active ? 'text-white/80' : 'text-white/20 hover:text-white/40'
                                        }`}
                                    >
                                        {active && (
                                            <motion.div
                                                layoutId="navbar-active"
                                                className="absolute inset-0 bg-white/[0.05] rounded-xl border border-white/[0.04]"
                                                transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                                            />
                                        )}
                                        <item.icon className="w-3 h-3 relative z-10" />
                                        <span className="relative z-10">{item.label}</span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Right section */}
                        <div className="flex items-center gap-1.5">
                            {/* Streak */}
                            <div className="flex items-center gap-1 px-2 py-1 rounded-lg" style={{ background: 'rgba(251,191,36,0.04)' }}>
                                <Flame className="w-3 h-3 text-amber-400/50" />
                                <span className="text-[10px] text-amber-300/50 font-bold">{streak}</span>
                            </div>

                            {/* Notifications */}
                            <button
                                onClick={() => navigate('/notifications')}
                                className="p-1.5 rounded-lg text-white/15 hover:text-white/30 hover:bg-white/[0.03] transition-all duration-500"
                            >
                                <Bell className="w-3.5 h-3.5" />
                            </button>

                            {/* Settings */}
                            <button
                                onClick={() => navigate('/settings')}
                                className="p-1.5 rounded-lg text-white/15 hover:text-white/30 hover:bg-white/[0.03] transition-all duration-500"
                            >
                                <SettingsIcon className="w-3.5 h-3.5" />
                            </button>

                            {/* Admin */}
                            {isAdmin && (
                                <button
                                    onClick={() => navigate('/admin')}
                                    className="p-1.5 rounded-lg text-indigo-400/30 hover:text-indigo-400/60 hover:bg-indigo-500/[0.05] transition-all duration-500"
                                    title="Admin"
                                >
                                    <Shield className="w-3.5 h-3.5" />
                                </button>
                            )}

                            {/* Logout */}
                            <button
                                onClick={handleLogout}
                                className="p-1.5 rounded-lg text-white/10 hover:text-rose-400/50 hover:bg-rose-500/[0.05] transition-all duration-500"
                                title="Logout"
                            >
                                <LogOut className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* ─── Mobile: Bottom tab bar ─── */}
            <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
                <div className="bg-[#020108]/95 backdrop-blur-2xl border-t border-white/[0.03]">
                    {/* Top accent */}
                    <div className="flex items-center justify-between px-4 py-1 border-b border-white/[0.02]">
                        <div className="flex items-center gap-1.5">
                            <Flame className="w-2.5 h-2.5 text-amber-400/40" />
                            <span className="text-[8px] text-amber-300/30 font-bold">{streak}d</span>
                        </div>
                        <span className="text-[8px] text-white/10">Day {daysOnMirror || 1}</span>
                    </div>
                    <div className="px-2 py-1.5 flex items-center justify-around">
                        {NAV_ITEMS.map((item) => {
                            const active = location.pathname === item.path;
                            return (
                                <button
                                    key={item.path}
                                    onClick={() => navigate(item.path)}
                                    className={`relative flex flex-col items-center gap-0.5 py-1.5 px-3 rounded-xl transition-all duration-500 ${
                                        active ? 'text-indigo-400/70' : 'text-white/15'
                                    }`}
                                >
                                    {active && (
                                        <motion.div
                                            layoutId="mobile-navbar-active"
                                            className="absolute -top-1.5 w-6 h-0.5 rounded-full bg-indigo-400/50"
                                            transition={{ type: 'spring', stiffness: 400, damping: 35 }}
                                        />
                                    )}
                                    <item.icon className="w-4.5 h-4.5" />
                                    <span className="text-[8px] tracking-wider uppercase">{item.label}</span>
                                </button>
                            );
                        })}
                    </div>
                </div>
            </nav>

            {/* Spacers */}
            <div className="hidden md:block h-14" />
            <div className="md:hidden h-20" />
        </>
    );
}

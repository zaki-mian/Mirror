import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Home, Compass, PenLine, BarChart3, User } from 'lucide-react';

const TABS = [
    { path: '/dashboard', icon: Home, label: 'Home' },
    { path: '/explore', icon: Compass, label: 'Explore' },
    { path: '/truth-journal', icon: PenLine, label: 'Journal' },
    { path: '/insights', icon: BarChart3, label: 'Insights' },
    { path: '/profile', icon: User, label: 'Profile' },
];

const HIDDEN_PATHS = ['/', '/login', '/onboarding', '/welcome'];

export function MobileNav() {
    const navigate = useNavigate();
    const location = useLocation();

    // Hide on auth/landing pages
    if (HIDDEN_PATHS.includes(location.pathname)) return null;

    return (
        <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#060d1b]/95 backdrop-blur-xl border-t border-white/[0.04] px-2 pb-[env(safe-area-inset-bottom)]">
            <div className="flex items-center justify-around py-2">
                {TABS.map(tab => {
                    const active = location.pathname === tab.path;
                    const Icon = tab.icon;
                    return (
                        <motion.button
                            key={tab.path}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => navigate(tab.path)}
                            className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-xl transition-colors"
                        >
                            <Icon className={`w-5 h-5 transition-colors ${active ? 'text-indigo-400' : 'text-white/15'}`} />
                            <span className={`text-[9px] font-medium tracking-wide transition-colors ${active ? 'text-indigo-400' : 'text-white/10'}`}>
                                {tab.label}
                            </span>
                            {active && (
                                <motion.div
                                    layoutId="mobileTabIndicator"
                                    className="absolute top-0 left-1/2 -translate-x-1/2 w-8 h-0.5 rounded-full bg-indigo-400"
                                />
                            )}
                        </motion.button>
                    );
                })}
            </div>
        </nav>
    );
}

export default MobileNav;

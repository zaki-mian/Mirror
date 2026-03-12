import { useLocation, useNavigate } from 'react-router-dom';

export function Footer() {
    const location = useLocation();
    const navigate = useNavigate();

    // Hide on landing, login, onboarding, daily-sync
    const hiddenPaths = ['/', '/login', '/onboarding', '/daily-sync'];
    if (hiddenPaths.includes(location.pathname)) return null;

    return (
        <footer className="relative z-10 border-t border-white/[0.03] py-8 px-6 bg-[#020108]">
            <div className="max-w-5xl mx-auto">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-8">
                    {/* Brand */}
                    <div>
                        <button onClick={() => navigate('/dashboard')} className="text-lg font-light text-white tracking-tight mb-2 block hover:opacity-80 transition-opacity">
                            Mirror<span className="text-indigo-400">.</span>
                        </button>
                        <p className="text-[10px] text-white/15 leading-relaxed">The world's first behavioral trust network. Radical self-awareness, verified connections.</p>
                    </div>

                    {/* Discover */}
                    <div>
                        <h4 className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] mb-3">Discover</h4>
                        <div className="space-y-2">
                            {[
                                { label: 'Explore Tools', path: '/explore' },
                                { label: 'Daily Ritual', path: '/daily-ritual' },
                                { label: 'Psychology Lab', path: '/psychology-lab' },
                                { label: 'Soul Matches', path: '/matches' },
                            ].map(link => (
                                <button key={link.path} onClick={() => navigate(link.path)}
                                    className="block text-xs text-white/15 hover:text-white/40 transition-colors">{link.label}</button>
                            ))}
                        </div>
                    </div>

                    {/* Practice */}
                    <div>
                        <h4 className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] mb-3">Practice</h4>
                        <div className="space-y-2">
                            {[
                                { label: 'Oracle Sync', path: '/daily-sync' },
                                { label: 'Breathwork', path: '/breathwork' },
                                { label: 'Shadow Work', path: '/shadow-work' },
                                { label: 'Gratitude Vault', path: '/gratitude' },
                            ].map(link => (
                                <button key={link.path} onClick={() => navigate(link.path)}
                                    className="block text-xs text-white/15 hover:text-white/40 transition-colors">{link.label}</button>
                            ))}
                        </div>
                    </div>

                    {/* Account */}
                    <div>
                        <h4 className="text-[10px] font-bold text-white/20 uppercase tracking-[0.2em] mb-3">Account</h4>
                        <div className="space-y-2">
                            {[
                                { label: 'Profile', path: '/profile' },
                                { label: 'Settings', path: '/settings' },
                                { label: 'Achievements', path: '/achievements' },
                                { label: 'Leaderboard', path: '/leaderboard' },
                            ].map(link => (
                                <button key={link.path} onClick={() => navigate(link.path)}
                                    className="block text-xs text-white/15 hover:text-white/40 transition-colors">{link.label}</button>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="flex flex-col sm:flex-row items-center justify-between pt-6 border-t border-white/[0.03] gap-2">
                    <span className="text-[10px] text-white/10">© {new Date().getFullYear()} Mirror. All human rights reserved.</span>
                    <div className="flex items-center gap-1">
                        <span className="text-[10px] text-white/10">⌘K to search</span>
                        <span className="text-[10px] text-white/5">•</span>
                        <span className="text-[10px] text-white/10">60+ tools</span>
                        <span className="text-[10px] text-white/5">•</span>
                        <span className="text-[10px] text-white/10">Built for radical self-awareness</span>
                    </div>
                </div>
            </div>
        </footer>
    );
}

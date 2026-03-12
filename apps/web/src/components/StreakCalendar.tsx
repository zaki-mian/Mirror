import { motion } from 'framer-motion';

interface StreakCalendarProps {
    className?: string;
}

export function StreakCalendar({ className = '' }: StreakCalendarProps) {
    // Generate 12 weeks (84 days) of streak data
    const today = new Date();
    const weeks = 12;
    const totalDays = weeks * 7;

    // Simulated activity data (in production, from API)
    const generateActivity = (): number[] => {
        const data: number[] = [];
        for (let i = totalDays - 1; i >= 0; i--) {
            const dayOfWeek = new Date(today.getTime() - i * 86400000).getDay();
            // Higher activity on weekdays, occasional zeros
            const baseChance = dayOfWeek === 0 || dayOfWeek === 6 ? 0.5 : 0.75;
            const isActive = Math.random() < baseChance;
            if (!isActive) {
                data.push(0);
            } else {
                // 1-4 intensity levels
                data.push(Math.ceil(Math.random() * 4));
            }
        }
        // Last 5 days always active (current streak)
        for (let i = data.length - 5; i < data.length; i++) {
            data[i] = Math.max(data[i], Math.ceil(Math.random() * 3) + 1);
        }
        return data;
    };

    const activity = generateActivity();

    const getColor = (level: number): string => {
        switch (level) {
            case 0: return 'bg-white/[0.03]';
            case 1: return 'bg-indigo-500/20';
            case 2: return 'bg-indigo-500/40';
            case 3: return 'bg-indigo-500/60';
            case 4: return 'bg-indigo-400/80';
            default: return 'bg-white/[0.03]';
        }
    };

    // Build weeks grid (columns = weeks, rows = days)
    const grid: number[][] = [];
    for (let w = 0; w < weeks; w++) {
        const week: number[] = [];
        for (let d = 0; d < 7; d++) {
            const idx = w * 7 + d;
            week.push(idx < activity.length ? activity[idx] : 0);
        }
        grid.push(week);
    }

    // Calculate stats
    const currentStreak = (() => {
        let streak = 0;
        for (let i = activity.length - 1; i >= 0; i--) {
            if (activity[i] > 0) streak++;
            else break;
        }
        return streak;
    })();

    const totalActive = activity.filter(a => a > 0).length;

    const dayLabels = ['', 'M', '', 'W', '', 'F', ''];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className={`rounded-[2rem] border border-white/[0.04] bg-white/[0.015] backdrop-blur-xl p-7 ${className}`}
        >
            <div className="flex items-center justify-between mb-5">
                <div>
                    <h3 className="text-base font-light text-white tracking-tight">Awareness Streak</h3>
                    <p className="text-[10px] text-white/15 mt-0.5">{totalActive} active days in the last 12 weeks</p>
                </div>
                <div className="flex items-center gap-3">
                    <div className="text-right">
                        <span className="text-2xl font-light text-white">{currentStreak}</span>
                        <span className="text-[10px] text-white/20 ml-1">day streak</span>
                    </div>
                    <span className="text-lg">🔥</span>
                </div>
            </div>

            {/* Heatmap Grid */}
            <div className="flex gap-[3px]">
                {/* Day labels */}
                <div className="flex flex-col gap-[3px] mr-1">
                    {dayLabels.map((label, i) => (
                        <span key={i} className="text-[8px] text-white/10 w-3 h-[11px] flex items-center">{label}</span>
                    ))}
                </div>

                {/* Weeks */}
                {grid.map((week, wi) => (
                    <div key={wi} className="flex flex-col gap-[3px]">
                        {week.map((level, di) => (
                            <motion.div
                                key={`${wi}-${di}`}
                                initial={{ opacity: 0, scale: 0 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: 0.01 * (wi * 7 + di), duration: 0.15 }}
                                className={`w-[11px] h-[11px] rounded-[2px] ${getColor(level)} transition-colors`}
                                title={`${level > 0 ? `${level} activities` : 'No activity'}`}
                            />
                        ))}
                    </div>
                ))}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-end gap-1.5 mt-3">
                <span className="text-[8px] text-white/10">Less</span>
                {[0, 1, 2, 3, 4].map(level => (
                    <div key={level} className={`w-[9px] h-[9px] rounded-[2px] ${getColor(level)}`} />
                ))}
                <span className="text-[8px] text-white/10">More</span>
            </div>
        </motion.div>
    );
}

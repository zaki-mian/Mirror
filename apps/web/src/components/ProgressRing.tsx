import { motion } from 'framer-motion';

interface ProgressRingProps {
    value: number;     // 0-100
    size?: number;     // px
    strokeWidth?: number;
    color?: string;
    trackColor?: string;
    label?: string;
    sublabel?: string;
}

export function ProgressRing({
    value,
    size = 120,
    strokeWidth = 6,
    color = '#818cf8',
    trackColor = 'rgba(255,255,255,0.04)',
    label,
    sublabel,
}: ProgressRingProps) {
    const radius = (size - strokeWidth) / 2;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (value / 100) * circumference;

    return (
        <div className="relative inline-flex items-center justify-center" style={{ width: size, height: size }}>
            <svg width={size} height={size} className="transform -rotate-90">
                {/* Track */}
                <circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={trackColor}
                    strokeWidth={strokeWidth}
                />
                {/* Progress */}
                <motion.circle
                    cx={size / 2}
                    cy={size / 2}
                    r={radius}
                    fill="none"
                    stroke={color}
                    strokeWidth={strokeWidth}
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    initial={{ strokeDashoffset: circumference }}
                    animate={{ strokeDashoffset: offset }}
                    transition={{ duration: 1.5, ease: 'easeOut' }}
                />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                {label && <span className="text-lg font-light text-white">{label}</span>}
                {sublabel && <span className="text-[9px] text-white/20 uppercase tracking-wider">{sublabel}</span>}
            </div>
        </div>
    );
}

export default ProgressRing;
